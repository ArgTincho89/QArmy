# Scanner Run Worksheet

Use this worksheet to fill in the exact Bash commands for Step 4 (Execute Parallel Scans) before running them with `&`/`wait`, as described in `SKILL.md`. It is not a Task-subagent prompt — Step 4 runs as plain background shell commands in the same agent, there is no separate scanner subagent.

## Template

```
## Scanning: [LANGUAGE_CATEGORY]

## Task
Run Semgrep scans for [LANGUAGE] files and save results to [OUTPUT_DIR].

## Pro Engine Status: [PRO_AVAILABLE: true/false]

## APPROVED RULESETS (from user-confirmed plan)
[LIST EXACT RULESETS USER APPROVED - DO NOT SUBSTITUTE]

Example:
- p/python
- p/django
- p/security-audit
- p/secrets
- https://github.com/trailofbits/semgrep-rules

## Commands to Run (in parallel)

### Generate commands for EACH approved ruleset:
```bash
semgrep [--pro if available] --metrics=off --config [RULESET] --json -o [OUTPUT_DIR]/[lang]-[ruleset].json --sarif-output=[OUTPUT_DIR]/[lang]-[ruleset].sarif [TARGET] &
```

Wait for all to complete:
```bash
wait
```

## Critical Rules
- Use ONLY the rulesets listed above - do not add or remove any
- Always use --metrics=off (prevents sending telemetry to Semgrep servers)
- Use --pro when Pro is available (enables cross-file taint tracking)
- Run all rulesets in parallel with & and wait
- For GitHub URLs, clone the repo first if not cached locally

## Output
Report:
- Number of findings per ruleset
- Any scan errors
- File paths of JSON results
- [If Pro] Note any cross-file findings detected
```

## Variable Substitutions

| Variable | Description | Example |
|----------|-------------|---------|
| `[LANGUAGE_CATEGORY]` | Language group being scanned | Python, JavaScript, Docker |
| `[LANGUAGE]` | Specific language | Python, TypeScript, Go |
| `[OUTPUT_DIR]` | Results directory with run number | reports/<date>/security/semgrep |
| `[PRO_AVAILABLE]` | Whether Pro engine is available | true, false |
| `[RULESET]` | Semgrep ruleset identifier | p/python, https://github.com/... |
| `[TARGET]` | Directory to scan | . (current dir) |

## Example: Python Scanner Task

```
## Scanning: Python

## Task
Run Semgrep scans for Python files and save results to reports/<date>/security/semgrep.

## Pro Engine Status: true

## APPROVED RULESETS (from user-confirmed plan)
- p/python
- p/django
- p/security-audit
- p/secrets
- https://github.com/trailofbits/semgrep-rules

## Commands to Run (in parallel)
```bash
semgrep --pro --metrics=off --config p/python --json -o reports/<date>/security/semgrep/python-python.json --sarif-output=reports/<date>/security/semgrep/python-python.sarif . &
semgrep --pro --metrics=off --config p/django --json -o reports/<date>/security/semgrep/python-django.json --sarif-output=reports/<date>/security/semgrep/python-django.sarif . &
semgrep --pro --metrics=off --config p/security-audit --json -o reports/<date>/security/semgrep/python-security-audit.json --sarif-output=reports/<date>/security/semgrep/python-security-audit.sarif . &
semgrep --pro --metrics=off --config p/secrets --json -o reports/<date>/security/semgrep/python-secrets.json --sarif-output=reports/<date>/security/semgrep/python-secrets.sarif . &
semgrep --pro --metrics=off --config https://github.com/trailofbits/semgrep-rules --json -o reports/<date>/security/semgrep/python-trailofbits.json --sarif-output=reports/<date>/security/semgrep/python-trailofbits.sarif . &
wait
```

## Critical Rules
- Use ONLY the rulesets listed above - do not add or remove any
- Always use --metrics=off
- Use --pro when Pro is available
- Run all rulesets in parallel with & and wait

## Output
Report:
- Number of findings per ruleset
- Any scan errors
- File paths of JSON results
- Note any cross-file findings detected
```
