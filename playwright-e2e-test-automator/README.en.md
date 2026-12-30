[Español](README.md) | **English**

# playwright-e2e-test-automator

Turns a test suite **already written in Markdown**, with its own structure (`Suite_Name` / `ID` / `TC_Name` / Preconditions / Steps / Postconditions / Traceability Matrix), into executable Playwright/TypeScript code, preserving that document structure byte for byte, without re-deriving it into another ID scheme.

## Why it exists separately from `ui-test-automator`

It is not an accidental duplicate: it solves a different input problem.

- **`playwright-e2e-test-automator`** (this agent): the starting point is a Markdown document that **already has its own convention** (`Suite_Name`/`TC_Name`) and cannot be touched. The document is the source of truth and has to be preserved literally.
- **`ui-test-automator`**: the starting point is a test case design document with a stable, generic ID scheme (`UI-TC-###`), and the target framework is not fixed to Playwright (it detects the project's stack).

If you have both input documents available for the same project, choose based on which one is the real source of truth; they neither complement nor chain into each other.

## If the input Markdown does not have the expected format

The agent validates the structure (`Suite_Name`/`ID`/`TC_Name`/Preconditions/Steps/Postconditions)
in the first step of its workflow. If any of those fields is missing, it does not invent the missing
content: it reports it as an input gap and asks for the missing field or a clarification before
generating code. It never assumes a default value for a missing ID or suite name.

## How to use it with Claude Code

Copy `playwright-e2e-test-automator.md` to the project's `.claude/agents/`, or to `~/.claude/agents/` to have it available globally. Claude Code detects it as an invocable subagent (`subagent_type: "playwright-e2e-test-automator"`).

## Requires an external MCP (optional)

It uses Playwright **navigation** tools (`mcp__playwright__browser_*`: navigate, click, type, snapshot, evaluate, network_requests, etc.) to confirm a locator or inspect the real DOM when needed, not to run the generated suite. Expected server: `playwright`. Without that MCP configured, the agent still works: it only loses the ability to inspect a live instance of the application.
