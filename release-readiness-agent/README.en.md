[Español](README.md) | **English**

# release-readiness-agent

Aggregates the QA signals that already exist for a release (test execution, security,
performance, accessibility, change impact, flaky tests) into a single GO / GO WITH
CONDITIONS / NO-GO verdict, with every blocking item traced to a specific report and finding. It does not
re-run anything or re-analyze code: its value is synthesis under pressure, so nobody has
to open and cross-reference five reports by hand in the last hour before a release.

A report that does not exist for a category is explicitly marked as `MISSING`, never as
an implicit pass: the absence of a security report is not evidence that there are no
vulnerabilities, it is evidence that nobody checked.

Designed to be chained after the other agents in this catalog
(`unit-test-executor`, `security-vulnerability-scanner` / `sast-security-agent`,
`performance-test-agent`, `accessibility-audit-agent`, `change-impact-qa-analyzer`,
`flaky-test-detector`), reading the reports they have already generated.

## How to use it with Claude Code

Copy `release-readiness-agent.md` to the project's `.claude/agents/`, or to `~/.claude/agents/`
to have it available in all your sessions. Invoke it with the `Agent`/`Task` tool,
`subagent_type: "release-readiness-agent"`.

**Example:**
```
Agent({
  subagent_type: "release-readiness-agent",
  prompt: "Give me the release verdict for v2.4.0 in C:/dev/myapp. Today's reports are in reports/2026-12-29/."
})
```

## Dependencies

None external: it reads the artifacts that the other QA agents (or the project's CI/CD pipeline)
have already left in the agreed reports folder.
