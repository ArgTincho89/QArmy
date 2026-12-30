[Español](README.md) | **English**

# ui-test-executor-analyst

Runs an already-written UI test suite (Playwright, Cypress or Selenium/JUnit: it detects the framework from evidence, never by default), and produces the full evidence package for the run: the runner's raw results, a normalized (framework-agnostic) JSON, a self-contained HTML report with a fixed, verifiable skeleton, and a Markdown failure analysis document with classification (test maintenance / application bug / infrastructure) and a context package for self-healing.

It neither designs nor automates tests; it assumes they already exist. To generate them, use `ui-test-automator` (framework-agnostic) or `playwright-e2e-test-automator` (Playwright-specific).

## Why the HTML report is reliable

The agent does not "invent" a different HTML every time: it always starts from the same fixed skeleton (included in `ui-test-executor-analyst.md`, Phase 3) with explicit `__TOKEN__` placeholders, and Phase 5 mechanically verifies that none of them were left unreplaced before reporting success. This is deliberate: a half-generated report is worse than no report, because at a glance it looks like a real one.

## How to use it with Claude Code

Copy `ui-test-executor-analyst.md` to the project's `.claude/agents/`, or to `~/.claude/agents/` to have it available globally. Claude Code detects it as an invocable subagent (`subagent_type: "ui-test-executor-analyst"`). It does not require any external MCP server: it runs the test framework from the command line (`Bash`) and writes the report artifacts directly.
