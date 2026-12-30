[Español](README.md) | **English**

# sast-security-agent

A thin orchestrator over Semgrep: it detects the project's languages, builds the ruleset plan
(a security baseline + rules specific to each detected language/framework, plus Semgrep Pro
if available for cross-file taint tracking), **presents that plan and waits for
explicit approval before scanning anything**, runs the scans in parallel and triages each
finding to keep only the true positives.

Almost all the real knowledge lives in the bundled skill `skills/semgrep/` (ruleset
selection algorithm, triage methodology, sub-task templates for the scanner and
triage, a SARIF merge script). The agent is deliberately a thin wrapper that does not
reinvent that logic.

By default it writes its report to `<source_folder>/reports/<date>/security/semgrep/`
(or the host project's convention if it already has one): a folder of its own, separate from
any other security agent's, so two security tools run
on the same project never overwrite each other's report.

## How to use it with Claude Code

1. Copy the whole folder (`.md` + `skills/`) to the project's `.claude/agents/` or to
   `~/.claude/agents/`.
2. Invoke it with the code folder to scan. It will show you the full ruleset plan
   before running anything: reply to approve it or ask for changes.

Requires the `semgrep` CLI installed in the environment (it is not an MCP, it is a
command-line dependency). Semgrep Pro is optional.

It also requires `uv` (https://docs.astral.sh/uv/) installed: the bundled SARIF merge script
(`skills/semgrep/scripts/merge_triaged_sarif.py`) uses it to resolve its inline
dependency block and run (`uv run ...`). `@microsoft/sarif-multitool` (via `npx`) is
optional: the script uses it when available and falls back to a pure Python implementation
otherwise.
