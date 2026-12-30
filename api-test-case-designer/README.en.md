[Español](README.md) | **English**

# api-test-case-designer

Designs the test case catalog for a REST API from the source code (not from
an abstract spec): it analyzes newly created or modified endpoints, schemas and business logic,
systematically covers positive, negative and edge scenarios (including
security and idempotency), and annotates each case with its real traceability to commit/file/line.

The key piece of this agent is the `Regression pack` contract (`LOW/MEDIUM/HIGH/BLOCKED`):
every case must carry it, and it is what `api-test-automation-agent` (or another
automation agent) transcribes literally into the tag of the generated suite. That way, the decision of what
goes into each regression pack is made by whoever designs the case, not inferred by whoever automates it.

The whole design methodology (coverage families, the format of each case, output
template, self-verification checklist) lives in the bundled skill
`skills/api-test-design/`, which travels with the agent.

## How to use it with Claude Code

1. Copy the whole folder (`.md` + `skills/`) to the project's `.claude/agents/` or to
   `~/.claude/agents/` for global use.
2. Invoke it with the source code folder to analyze and the commit range or the files
   that changed: without that it cannot build the traceability.

No external MCP dependencies.
