[Español](README.md) | **English**

# ui-test-designer

A standalone agent, ready to be used in isolation with Claude Code or plugged into any QA framework.

## What it does

See `description` in `ui-test-designer.md` (first paragraph of the frontmatter) for the full details.

## How to use it with Claude Code

Copy `ui-test-designer.md` to the `.claude/agents/` of the project where you want to use it, or to `~/.claude/agents/` to have it available globally in all your sessions. Claude Code detects it automatically as an invocable subagent (for example with the `Agent`/`Task` tool, `subagent_type: "ui-test-designer"`).

This agent depends on the `e2e-test-design` skill, included in `skills/e2e-test-design/`. Claude loads it automatically when the agent invokes the `Skill` tool.

Both design patterns the skill offers (Pattern 1 "Code-Traced" and Pattern 2 "User-Story-Driven") require an `ID` and a `Regression pack` on every generated case: they are the traceability contract `ui-test-automator` needs to automate and tag correctly, so any test case designed with either pattern can be automated without additional manual steps.
