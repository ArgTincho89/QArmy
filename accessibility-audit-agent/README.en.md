[Español](README.md) | **English**

# accessibility-audit-agent

Audits a page, component or flow against WCAG, combining what an automated tool
(axe-core, Lighthouse, Pa11y) can verify with what can only be found by actually
interacting: keyboard focus order, focus traps in custom widgets, and whether a state change
would be announced by a screen reader. Every finding is tagged `[automated]` or
`[manual: keyboard]` / `[manual: screen-reader-equivalent]`, never mixed without distinction,
because a green result from an automated tool covers only part of WCAG (~30-40%)
and should not be read as "the page is accessible".

## How to use it with Claude Code

Copy `accessibility-audit-agent.md` to the project's `.claude/agents/`, or to `~/.claude/agents/`
to have it available in all your sessions. Invoke it with the `Agent`/`Task` tool,
`subagent_type: "accessibility-audit-agent"`.

**Example:**
```
Agent({
  subagent_type: "accessibility-audit-agent",
  prompt: "Audit the checkout flow at http://localhost:3000/checkout against WCAG 2.1 AA. Pay special attention to the payment modal."
})
```

## Dependencies

None required. If the project has axe-core/Lighthouse/Pa11y configured, the agent uses
those results as its baseline. For the real page navigation/inspection step (keyboard focus,
accessibility snapshot) it needs a browser MCP (e.g. `mcp__playwright__*`,
available in Claude Code via `claude mcp add playwright ...`); without it, the agent still
works but is limited to static analysis of the source code, and says so explicitly in the
report.
