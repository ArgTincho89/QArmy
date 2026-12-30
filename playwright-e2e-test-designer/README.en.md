[Español](README.md) | **English**

# playwright-e2e-test-designer

Designs a new E2E suite by combining a functional requirements document (FRD) with **live exploration of the real site**: it navigates the application, maps pages/flows/roles, and grounds every test case in real, observed selectors and behavior, not guessed ones. It produces its own Markdown format (`Suite_Name`/`ID`/`TC_Name`/Traceability Matrix).

## Why it exists separately from `ui-test-designer`

- **`playwright-e2e-test-designer`** (this agent): the core value is live exploration, so it needs an FRD **and** a reachable instance of the application. Without a real site to navigate, it cannot fulfill its purpose (it does not replace exploration with invented selectors).
- **`ui-test-designer`**: designs test cases from a requirements/acceptance criteria document, without needing a live instance of the application.

## How to use it with Claude Code

Copy `playwright-e2e-test-designer.md` to the project's `.claude/agents/`, or to `~/.claude/agents/` to have it available globally. Claude Code detects it as an invocable subagent (`subagent_type: "playwright-e2e-test-designer"`).

## Requires an external MCP (not optional for this agent)

Unlike other agents in this catalog where Playwright MCP is a secondary aid, here it is **essential**: without `mcp__playwright__browser_navigate`, `browser_snapshot`, `browser_click`, `browser_type`, `browser_hover`, `browser_wait_for`, `browser_take_screenshot`, `browser_console_messages`, `browser_network_requests`, `browser_find` and `browser_close` configured (`playwright` server), the agent cannot explore the site and therefore cannot do its job. At most it could design cases blindly from the FRD, which is exactly what this agent exists to avoid.
