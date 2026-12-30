[Español](README.md) | **English**

# bug-report-agent

Turns a raw bug observation (from exploratory testing, a failing test, a
user report, a stack trace) into an actionable bug report: a minimal, verified repro,
separate severity and priority (each with its justification), exact textual evidence, and
a duplicate check against the project's tracker if one is accessible. It does not replace the
work of reproducing the bug: it takes over as the last step, requiring the repro to already be reduced
to its minimal reliable form before writing the report.

It explicitly distinguishes severity (how serious the impact is) from priority (how urgent
the fix is): they are different axes, and confusing them is one of the most common mistakes when
classifying bugs.

## How to use it with Claude Code

Copy `bug-report-agent.md` to the project's `.claude/agents/`, or to `~/.claude/agents/` to
have it available in all your sessions. Invoke it with the `Agent`/`Task` tool,
`subagent_type: "bug-report-agent"`.

**Example:**
```
Agent({
  subagent_type: "bug-report-agent",
  prompt: "I found that checkout throws a 500 if the coupon has trailing spaces. Here is the stack trace (pasted). Write the bug report with a minimal repro, severity and priority."
})
```

## Dependencies

None required. For the duplicate check it uses whatever tracker MCP is configured
in the environment (e.g. `mcp__atlassian__*` for Jira, or the GitHub Issues API via `Bash`/`gh`);
with none configured, the agent still writes the report and saves it as a file.
