[Español](README.md) | **English**

# api-test-executor

Runs an existing API test suite (it detects on its own whether it is pytest, Playwright,
Newman/Postman, Vitest/Jest or JUnit/RestAssured) and turns the runner's raw output into
something a human can actually open and use: a self-contained HTML report, a normalized
results JSON, and (what really adds value over a script) an analysis document that
classifies each failure as test maintenance, a real application bug,
or a case that needs investigation, with the evidence for why.

It does not automate new tests (that is the job of `api-test-automation-agent`, which
produces the suite this agent then detects and runs); it only runs and analyzes what already
exists. It has an explicit verification gate before reporting success: if the HTML report
does not exist or is smaller than 5KB, it does not finish.

## How to use it with Claude Code

1. Copy `api-test-executor.md` to the project's `.claude/agents/` or to `~/.claude/agents/`.
2. Invoke it with the project folder, the environment to run against (`local`/`staging`/
   etc.) and the scope (feature/pack) if applicable. It never invents base URLs or credentials: if
   a variable is missing, it stops and names it instead of running the suite anyway.

No external MCP dependencies.
