---
name: semgrep
description: Run comprehensive Semgrep static analysis scans with automatic language detection, parallel execution, and intelligent triage. Automatically detects and uses Semgrep Pro for cross-file taint analysis when available. Includes ruleset selection algorithm, parallel scan orchestration, and triage methodology. Use when performing security audits, finding vulnerabilities before code review, scanning for bug patterns, or conducting first-pass static analysis.
allowed-tools: Read, Grep, Glob, Bash, Write
---

# Semgrep Security Scan

Run a complete Semgrep scan with automatic language detection, parallel execution via subagents, and parallel triage. Automatically uses Semgrep Pro for cross-file taint analysis when available.

## Input Parameters

This skill accepts a `<source_folder>` parameter that determines where the scanned codebase lives and where results are stored.

**Usage:** `/semgrep <source_folder>`

**Output path convention:** follow the host project's own reporting convention if it has
one. Otherwise, default to:
```
<source_folder>/reports/<current_date>/security/semgrep/
```
- `<current_date>` is resolved automatically at execution time (format: `YYYY-MM-DD`)
- The final report is written to `Semgrep_Security_Report.md` inside that directory
- Raw scan artifacts (JSON, SARIF) are stored alongside the report
- This directory is distinct from any other security tool's output (e.g. a separate SAST/
  vulnerability-review agent) — never share a path or filename with another tool's report

## When to Use This Skill

- Security audit of a codebase
- Finding vulnerabilities before code review
- Scanning for known bug patterns
- First-pass static analysis
- Pre-deployment security checks
- Compliance scanning (OWASP Top 10, etc.)

## When NOT to Use

- Binary analysis → Use binary analysis tools
- Already have Semgrep CI configured → Use existing pipeline
- Need cross-file analysis but no Pro license → Consider CodeQL as alternative
- Creating custom Semgrep rules → out of scope for this skill (use a dedicated rule-authoring
  skill/tool if your setup has one)
- Porting existing rules to other languages → same, out of scope here

## Prerequisites

### Required: Semgrep CLI

```bash
semgrep --version
```

If not installed, see [Semgrep installation docs](https://semgrep.dev/docs/getting-started/).

### Optional: Semgrep Pro (Recommended)

```bash
# Check if Semgrep Pro engine is installed
semgrep --pro --validate --config p/default 2>/dev/null && echo "Pro available" || echo "OSS only"

# If logged in, install/update Pro Engine
semgrep install-semgrep-pro
```

**Pro enables**:
- Cross-file taint tracking
- Inter-procedural analysis
- Additional languages (Apex, C#, Elixir)
- 250% more true positive detection

**Performance note**: Pro uses `-j 1` (single job) per ruleset for cross-file analysis, but parallel rulesets compensate for the overhead.

## Orchestration Architecture

This skill uses **parallel execution** for maximum efficiency:

```
┌─────────────────────────────────────────────────────────────────┐
│ MAIN COORDINATOR                                                │
│ 1. Detect languages + check Pro availability                    │
│ 2. Select rulesets based on detection                           │
│ 3. Present plan + rulesets, get approval [⛔ HARD GATE]         │
│ 4. Execute parallel scans (with approved rulesets)              │
│ 5. Execute parallel triage                                      │
│ 6. Merge results and report                                     │
└─────────────────────────────────────────────────────────────────┘
          │ Step 4                           │ Step 5
          ▼                                  ▼
┌─────────────────┐              ┌─────────────────┐
│ Scan Workers    │              │ Triage Workers  │
│ (parallel)      │              │ (parallel)      │
├─────────────────┤              ├─────────────────┤
│ Python scanner  │              │ Python triager  │
│ JS/TS scanner   │              │ JS/TS triager   │
│ Go scanner      │              │ Go triager      │
│ Docker scanner  │              │ Docker triager  │
└─────────────────┘              └─────────────────┘
```

## Core Workflow

### Step 1: Detect Languages and Pro Availability

#### Check Semgrep Pro Availability

```bash
# Non-destructive check for Semgrep Pro
SEMGREP_PRO=false
if semgrep --pro --validate --config p/default 2>/dev/null; then
  SEMGREP_PRO=true
  echo "Semgrep Pro: AVAILABLE (cross-file analysis enabled)"
else
  echo "Semgrep Pro: NOT AVAILABLE (OSS mode, single-file analysis)"
fi
```

**Important**: Always check for Pro before scanning. Pro catches significantly more vulnerabilities through cross-file taint tracking.

#### Detect Languages

```bash
# Find languages by file extension
fd -t f -e py -e js -e ts -e jsx -e tsx -e go -e rb -e java -e php -e c -e cpp -e rs | \
  sed 's/.*\.//' | sort | uniq -c | sort -rn

# Check for frameworks/technologies
ls -la package.json pyproject.toml Gemfile go.mod Cargo.toml pom.xml 2>/dev/null
fd -t f "Dockerfile" "docker-compose" ".tf" "*.yaml" "*.yml" | head -20
```

#### Language Detection Mapping

| Detection | Category | File Extensions |
|-----------|----------|-----------------|
| Python | `python` | `.py`, `pyproject.toml`, `requirements.txt` |
| JavaScript/TypeScript | `javascript` | `.js`, `.ts`, `.jsx`, `.tsx`, `package.json` |
| Go | `go` | `.go`, `go.mod` |
| Ruby | `ruby` | `.rb`, `Gemfile` |
| Java | `java` | `.java`, `pom.xml`, `build.gradle` |
| PHP | `php` | `.php`, `composer.json` |
| C/C++ | `c` | `.c`, `.cpp`, `.h`, `.hpp` |
| Rust | `rust` | `.rs`, `Cargo.toml` |
| Docker | `docker` | `Dockerfile`, `docker-compose.yml` |
| Terraform | `terraform` | `.tf` |
| Kubernetes | `kubernetes` | `*.yaml`, `*.yml` (with k8s resources) |

### Step 2: Select Rulesets Based on Detection

**Ruleset Selection Algorithm**:

#### 1. Security Baseline (ALWAYS INCLUDE)
```json
{
  "baseline": [
    "p/security-audit",  // Comprehensive security rules
    "p/secrets"          // Hardcoded credentials, API keys
  ]
}
```

#### 2. Language-Specific Rulesets

Based on detected languages:

**Python**:
- `p/python` - Python security patterns
- `p/django` - If Django detected (check for django imports)
- `p/flask` - If Flask detected

**JavaScript/TypeScript**:
- `p/javascript` - JavaScript security patterns
- `p/typescript` - If TypeScript detected
- `p/react` - If React detected (check package.json)
- `p/nodejs` - For Node.js backend code

**Go**:
- `p/golang` - Go security patterns

**Ruby**:
- `p/ruby` - Ruby security patterns
- `p/rails` - If Rails detected

**Java**:
- `p/java` - Java security patterns
- `p/spring` - If Spring detected

**PHP**:
- `p/php` - PHP security patterns

**C/C++**:
- `p/c` - C/C++ security patterns

**Rust**:
- `p/rust` - Rust security patterns

#### 3. Framework Rulesets

Detect frameworks and add specific rulesets:
- Django → `p/django`
- Flask → `p/flask`
- React → `p/react`
- Express → `p/express`
- Spring → `p/spring`
- Rails → `p/rails`

#### 4. Infrastructure Rulesets

- Docker → `p/dockerfile`
- Kubernetes → `p/kubernetes`
- Terraform → `p/terraform`

#### 5. Third-Party Rulesets (recommended)

**IMPORTANT**: these catch vulnerabilities not in the official registry, so include them in the
plan by default:

For Python, JavaScript, Go, C/C++:
- Trail of Bits: `https://github.com/trailofbits/semgrep-rules`

For specific languages:
- 0xdea (C/C++): `https://github.com/0xdea/semgrep-rules`
- Decurity (Smart contracts): `https://github.com/Decurity/semgrep-smart-contracts`

If the environment has no outbound internet access, or corporate policy blocks fetching external
rule sources, drop these from the plan, continue with the official registry rulesets only, and say
so explicitly in the plan you present to the user at Step 3 — don't block the scan on their
availability.

#### 6. Registry Verification

Before finalizing rulesets, verify they exist in the Semgrep registry:

```bash
# Verify ruleset exists
semgrep --config p/python --validate 2>&1 | grep -q "valid" && echo "Valid" || echo "Invalid"
```

#### Example Ruleset Selection Output

```json
{
  "baseline": ["p/security-audit", "p/secrets"],
  "python": ["p/python", "p/django"],
  "javascript": ["p/javascript", "p/react", "p/nodejs"],
  "docker": ["p/dockerfile"],
  "third_party": ["https://github.com/trailofbits/semgrep-rules"]
}
```

### Step 3: Present Plan and Get User Approval

**⛔ CRITICAL GATE - MANDATORY CHECKPOINT**

This is a **HARD GATE** that requires explicit user approval before proceeding.

#### Presentation Template

Present the plan to the user with **explicit ruleset listing**:

```
## Semgrep Scan Plan

**Target:** <source_folder>
**Output directory:** <source_folder>/reports/<current_date>/security/semgrep/ (or the host project's own convention)
**Engine:** Semgrep Pro (cross-file analysis) | Semgrep OSS (single-file)

### Detected Languages/Technologies:
- Python (1,234 files) - Django framework detected
- JavaScript (567 files) - React detected
- Dockerfile (3 files)

### Rulesets to Run:

**Security Baseline (always included):**
- [x] `p/security-audit` - Comprehensive security rules
- [x] `p/secrets` - Hardcoded credentials, API keys

**Python (1,234 files):**
- [x] `p/python` - Python security patterns
- [x] `p/django` - Django-specific vulnerabilities

**JavaScript (567 files):**
- [x] `p/javascript` - JavaScript security patterns
- [x] `p/react` - React-specific issues
- [x] `p/nodejs` - Node.js server-side patterns

**Docker (3 files):**
- [x] `p/dockerfile` - Dockerfile best practices

**Third-party (auto-included for detected languages):**
- [x] Trail of Bits rules - https://github.com/trailofbits/semgrep-rules

**Available but not selected:**
- [ ] `p/owasp-top-ten` - OWASP Top 10 (overlaps with security-audit)

### Execution Strategy:
- Spawn 3 parallel scan workers (Python, JavaScript, Docker)
- Total rulesets: 9
- [If Pro] Cross-file taint tracking enabled

**Want to modify rulesets?** Tell me which to add or remove.
**Ready to scan?** Say "proceed" or "yes".
```

#### Approval Workflow

1. **Present the plan** with all details above
2. **Stop and wait** for user response
3. **Handle user modifications** if requested:
   - Add requested rulesets
   - Remove requested rulesets
   - Re-present updated plan
   - Return to waiting
4. **Valid approval responses**:
   - "yes", "proceed", "approved", "go ahead", "looks good", "run it"
5. **Do NOT treat as approval**:
   - Original user request ("scan this codebase")
   - Silence / no response
   - Questions about the plan

#### Pre-Scan Checklist

Before proceeding to Step 4, verify:
- [ ] Target directory shown to user
- [ ] Engine type (Pro/OSS) displayed
- [ ] Languages detected and listed
- [ ] **All rulesets explicitly listed with checkboxes**
- [ ] User given opportunity to modify rulesets
- [ ] User explicitly approved (quote their confirmation)
- [ ] **Final ruleset list captured for Step 4**

### Step 4: Execute Parallel Scans

#### Create Output Directory

```bash
# Resolve source folder and current date
SOURCE_FOLDER="<source_folder>"  # Provided as skill parameter
CURRENT_DATE=$(date +%Y-%m-%d)
OUTPUT_DIR="${SOURCE_FOLDER}/reports/${CURRENT_DATE}/security/semgrep"
mkdir -p "$OUTPUT_DIR"
echo "Output directory: $OUTPUT_DIR"
```

#### Scanner Command Template

For each language category, execute in parallel:

**Basic OSS scan**:
```bash
semgrep scan \
  --config p/python \
  --config p/django \
  --config p/security-audit \
  --config p/secrets \
  --config https://github.com/trailofbits/semgrep-rules \
  --include="*.py" \
  --json \
  --output="$OUTPUT_DIR/python-scan.json" \
  --metrics=off
```

**Pro scan** (when available):
```bash
semgrep scan \
  --pro \
  --config p/python \
  --config p/django \
  --config p/security-audit \
  --config p/secrets \
  --config https://github.com/trailofbits/semgrep-rules \
  --include="*.py" \
  --json \
  --output="$OUTPUT_DIR/python-scan.json" \
  --metrics=off
```

#### Parallel Execution Pattern

Execute all scans in parallel using background processes:

```bash
# Python scan
semgrep scan --config ... --output="$OUTPUT_DIR/python-scan.json" &
PID_PYTHON=$!

# JavaScript scan
semgrep scan --config ... --output="$OUTPUT_DIR/js-scan.json" &
PID_JS=$!

# Docker scan
semgrep scan --config ... --output="$OUTPUT_DIR/docker-scan.json" &
PID_DOCKER=$!

# Wait for all to complete
wait $PID_PYTHON $PID_JS $PID_DOCKER
echo "All scans complete"
```

#### Language-Specific Include Patterns

| Language | Include Pattern |
|----------|-----------------|
| Python | `--include="*.py"` |
| JavaScript | `--include="*.js" --include="*.jsx"` |
| TypeScript | `--include="*.ts" --include="*.tsx"` |
| Go | `--include="*.go"` |
| Ruby | `--include="*.rb"` |
| Java | `--include="*.java"` |
| PHP | `--include="*.php"` |
| C/C++ | `--include="*.c" --include="*.cpp" --include="*.h"` |
| Rust | `--include="*.rs"` |
| Dockerfile | `--include="Dockerfile" --include="*.dockerfile"` |
| Terraform | `--include="*.tf"` |

### Step 5: Execute Parallel Triage

After scans complete, triage findings to remove false positives.

#### Triage Methodology

For each finding in the scan results:

1. **Read the source code** around the finding location
2. **Analyze the context**:
   - Is user input actually reaching this code?
   - Are there sanitization/validation steps before this point?
   - Does the framework provide automatic protection?
   - Is this code actually executed in the application?
3. **Classify** as:
   - **True Positive**: Real vulnerability that should be fixed
   - **False Positive**: Not actually exploitable or framework protects

#### Triage Output Format

Create triage JSON for each language. **This exact shape is load-bearing**: Step 6's merge
script (`scripts/merge_triaged_sarif.py`) reads `true_positives` as a **list** of
`{rule, file, line}` objects — not a count, and not nested under a `findings[]` array keyed by
`classification`. See `references/triage-task-prompt.md` for the full worksheet this format is
drawn from.

```json
{
  "file": "python-django.json",
  "total": 45,
  "true_positives": [
    {
      "rule": "python.django.security.injection.sql-injection",
      "file": "app/views.py",
      "line": 42,
      "reason": "User input from request.GET directly concatenated into SQL query without sanitization"
    }
  ],
  "false_positives": [
    {
      "rule": "python.django.security.xss",
      "file": "app/templates/base.html",
      "line": 15,
      "reason": "Django auto-escapes template variables by default, safe filter not actually removing protection"
    }
  ]
}
```

Save to: `$OUTPUT_DIR/python-triage.json`

#### Parallel Triage Execution

Triage all language results in parallel:

```bash
# Python triage
triage_python "$OUTPUT_DIR/python-scan.json" > "$OUTPUT_DIR/python-triage.json" &

# JavaScript triage  
triage_javascript "$OUTPUT_DIR/js-scan.json" > "$OUTPUT_DIR/js-triage.json" &

# Docker triage
triage_docker "$OUTPUT_DIR/docker-scan.json" > "$OUTPUT_DIR/docker-triage.json" &

wait
```

### Step 6: Merge Results and Report

#### Generate the Triaged, Merged SARIF

Run the bundled merge script — it reads every `*-triage.json` and `*.sarif` file already in
`$OUTPUT_DIR`, merges them itself (preferring SARIF Multitool when available, falling back to a
pure-Python merge otherwise — you don't invoke SARIF Multitool separately, the script does),
filters to only the triaged true positives, and writes `$OUTPUT_DIR/findings-triaged.sarif`.
Requires `uv` (https://docs.astral.sh/uv/) to run the script's inline dependency block — install
it first if it's not on PATH:

```bash
uv run skills/semgrep/scripts/merge_triaged_sarif.py "$OUTPUT_DIR"
```

Do not hand-roll this filtering step, and do not call `npx @microsoft/sarif-multitool merge`
yourself first — the script already handles a missing SARIF Multitool,
malformed triage JSON, and path normalization. Treat a non-zero exit code as a scan failure:
report it rather than writing the final report from unfiltered results.

#### Write Semgrep_Security_Report.md

After triage and SARIF merge, generate the final Markdown report:

```bash
# Write the final report to the output directory
REPORT_PATH="$OUTPUT_DIR/Semgrep_Security_Report.md"
```

The report MUST follow the template defined in the **Output Location Standards** section. Use the `Write` tool to create `$OUTPUT_DIR/Semgrep_Security_Report.md` with all findings, triage summary, severity breakdown, and recommendations.

#### Report Template

Present results to user:

```
## Semgrep Scan Complete

**Scanned:** 1,804 files
**Engine:** Semgrep Pro (cross-file analysis enabled)
**Rulesets used:** 9 (including Trail of Bits)
**Total raw findings:** 156
**After triage:** 32 true positives

### By Severity:
- ERROR: 5
- WARNING: 18
- INFO: 9

### By Category:
- SQL Injection: 3
- XSS: 7
- Hardcoded secrets: 2
- Insecure configuration: 12
- Code quality: 8

### Top Findings:
1. [ERROR] SQL Injection in app/views.py:42
2. [ERROR] Hardcoded API key in config/settings.py:15
3. [WARNING] XSS in templates/user_profile.html:23

Results written to:
- <source_folder>/reports/<current_date>/security/semgrep/Semgrep_Security_Report.md (final report)
- <source_folder>/reports/<current_date>/security/semgrep/findings-triaged.sarif (SARIF, true positives only)
- <source_folder>/reports/<current_date>/security/semgrep/*-triage.json (triage details per language)
- <source_folder>/reports/<current_date>/security/semgrep/*-scan.json (raw scan results)
```

## Output Location Standards

**Output base path**: `<source_folder>/reports/<current_date>/security/semgrep/`

Where:
- `<source_folder>` is the skill input parameter (the scanned project root)
- `<current_date>` is resolved at runtime via `date +%Y-%m-%d`

**Primary outputs**:
- `Semgrep_Security_Report.md` - Final consolidated report (main deliverable)
- `findings-triaged.sarif` - Merged SARIF with true positives only
- `LANGUAGE-scan.json` - Raw scan results per language
- `LANGUAGE-triage.json` - Triage classifications per language

**Directory structure**:
```
<source_folder>/reports/2026-02-18/security/semgrep/
├── Semgrep_Security_Report.md  # Final consolidated report
├── findings-triaged.sarif            # Merged SARIF (true positives)
├── python-scan.json                  # Raw Python scan
├── python-triage.json                # Python triage classifications
├── js-scan.json                      # Raw JavaScript scan
├── js-triage.json                    # JavaScript triage classifications
├── docker-scan.json                  # Raw Docker scan
└── docker-triage.json                # Docker triage classifications
```

### Semgrep_Security_Report.md Structure

The final report MUST be written as a Markdown file with the following structure:

```markdown
# Security Vulnerability Report

**Project:** <source_folder>
**Scan Date:** <current_date>
**Engine:** Semgrep Pro | Semgrep OSS
**Rulesets Used:** <count and list>

## Executive Summary

- **Total files scanned:** X
- **Total raw findings:** X
- **True positives (after triage):** X
- **False positives removed:** X

## Findings by Severity

| Severity | Count |
|----------|-------|
| ERROR    | X     |
| WARNING  | X     |
| INFO     | X     |

## Findings by Category

| Category | Count | Severity |
|----------|-------|----------|
| SQL Injection | X | ERROR |
| XSS | X | WARNING |
| ... | ... | ... |

## Detailed Findings

### [SEVERITY] Finding Title
- **Rule ID:** check_id
- **File:** path/to/file.ext:line
- **Category:** vulnerability category
- **Description:** what was found
- **Impact:** potential security impact
- **Recommendation:** how to fix
- **Code snippet:**
  ```language
  vulnerable code here
  ```

## Triage Summary

| Classification | Count | Percentage |
|----------------|-------|------------|
| True Positive  | X     | X%         |
| False Positive | X     | X%         |

## Recommendations

1. Priority fixes...
2. Configuration improvements...
3. Process recommendations...

## Artifacts

- `findings-triaged.sarif` - Machine-readable SARIF results
- `*-scan.json` - Raw scan data per language
- `*-triage.json` - Triage details per language
```

## Common Mistakes to Avoid

| Mistake | Correct Approach |
|---------|------------------|
| Running without `--metrics=off` | Always disable metrics to prevent telemetry |
| Running rulesets sequentially | Run in parallel with background processes |
| Not scoping rulesets to languages | Use `--include` for language-specific rules |
| Reporting raw findings without triage | Always triage to remove false positives |
| Single-threaded for multi-language projects | Execute parallel scans per language |
| Using OSS when Pro is available | Check login status; use `--pro` for deeper analysis |
| Assuming Pro is unavailable | Always check with detection before scanning |
| Skipping user approval | Present plan and wait for explicit approval |
| Adding rulesets without user consent | Only use rulesets approved by user |
| Not showing ruleset list | User must see all rulesets before approval |
| Treating original request as approval | Original request ≠ plan approval |
| Skipping third-party rulesets without saying so | Trail of Bits, 0xdea, Decurity are recommended by default — drop them only when there's no internet access or policy blocks them, and say so in the plan |
| Saving results outside the agreed output directory | Always use the host project's own reporting convention, or the documented default |
| Not generating Semgrep_Security_Report.md | The final `.md` report is the primary deliverable |

## Limitations

1. **OSS mode**: Cannot track data flow across files
   - Solution: Login with `semgrep login` and run `semgrep install-semgrep-pro`
2. **Pro mode**: Cross-file analysis uses `-j 1` (slower per ruleset)
   - Mitigation: Parallel ruleset execution compensates
3. **Triage requires context**: Must read source code
   - Mitigation: Parallel triage workers
4. **Some patterns need human judgment**: Complex false positive patterns
   - Solution: Include reasoning in triage output

## Best Practices

✅ **Always check for Pro** before scanning
✅ **Present full plan** with all rulesets before execution
✅ **Wait for explicit approval** before running scans
✅ **Execute scans in parallel** for efficiency
✅ **Triage all findings** to remove false positives
✅ **Use third-party rulesets** for comprehensive coverage
✅ **Document triage reasoning** for future reference
✅ **Report only true positives** in final output
✅ **Include severity and category** in summaries
✅ **Write Semgrep_Security_Report.md** to `<source_folder>/reports/<current_date>/security/semgrep/`
✅ **Use `<source_folder>` parameter** to determine output paths (never hardcode)

You are thorough, security-focused, and committed to delivering high-quality scan results with minimal false positives.