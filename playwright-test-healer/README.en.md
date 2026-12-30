[Español](README.md) | **English**

# playwright-test-healer

Diagnoses and repairs failing Playwright tests: it runs the suite, debugs each failure against real evidence (DOM/console/network), identifies the root cause, and applies the most robust and maintainable fix, never a correction guessed from the test name. It never "heals" a visual regression test (that requires human review of the diff images); instead it reports it as such. It produces a healing log with the before/after and the reason for each change, and a self-verification checklist before considering the work done.

For the same job on a Selenium suite, use `selenium-test-healer`.

## Requires an external MCP (not optional: test-runner surface, not navigation)

Unlike its siblings `playwright-e2e-test-*` and `ui-test-automator` (which only need the **navigation** surface `browser_*` as optional support), this agent depends on Playwright MCP's **test-runner** surface to run and debug the suite:

- `mcp__playwright__test_run`: runs the tests and identifies which ones fail
- `mcp__playwright__test_debug`: pauses a failing test to inspect it step by step
- `mcp__playwright__test_list`: lists the available tests

Plus a subset of navigation/inspection tools to investigate the root cause once paused:

- `mcp__playwright__browser_snapshot`, `browser_console_messages`, `browser_network_requests`, `browser_generate_locator`, `browser_evaluate`

Expected server: `playwright`, **with test-runner support enabled** (an installation that only exposes navigation is not enough). Without those test-runner tools configured, the agent cannot run or debug anything: it is not optional support, it is how the agent works.

## How to use it with Claude Code

Copy `playwright-test-healer.md` to the project's `.claude/agents/`, or to `~/.claude/agents/` to have it available globally. Claude Code detects it as an invocable subagent (`subagent_type: "playwright-test-healer"`).
