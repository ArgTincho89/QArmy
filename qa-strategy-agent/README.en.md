[Español](README.md) | **English**

# qa-strategy-agent

Writes a formal Quality Strategy document (.md) to present to a client: proposed test
types, recommended tools and representative scenarios, all justified by the project's
real risk and scope, not an exhaustive default template. It first gathers
project context and the documentation source (Jira, Confluence, Swagger, requirements),
analyzes them, and only then writes the 13-section proposal (executive summary, risk
analysis, tools, scenarios, automation/CI-CD, metrics, roadmap, open assumptions).

It does not assume a fixed stack or team: it recommends from the industry-standard set based on what the
project already uses, and writes the final document in the language the client asks for.

## How to use it with Claude Code

Copy `qa-strategy-agent.md` to the `.claude/agents/` of the project where you want to use it, or to `~/.claude/agents/` to have it available globally in all your sessions. Claude Code detects it automatically as an invocable subagent (for example with the `Agent`/`Task` tool, `subagent_type: "qa-strategy-agent"`).

**Requires an external MCP:** this agent uses tools from the following MCP servers, which must be configured in Claude Code (`claude mcp add ...`) for the agent to use them:

- `mcp__atlassian__jira_get_issue`
- `mcp__atlassian__jira_search`
- `mcp__atlassian__getJiraIssue`

Expected server(s): `atlassian`. Without that MCP configured, the agent still works, just without those tools.

**No formal documentation source is required.** If you have no Jira, Confluence or any
written doc, the agent still writes the strategy using only the context you give it verbally.
The Jira MCP is an optional aid when the documentation source is, specifically, Jira.
