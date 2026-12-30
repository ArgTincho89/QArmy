[Español](README.md) | **English**

# api-test-automation-agent

Turns an API test case design document (a table of TCs, with or without
additional contract/authentication context) into a truly executable suite: it detects or
chooses the project's framework (pytest/requests, Jest/Mocha with axios/supertest, Newman or
RestAssured), never hardcodes configuration, tags each test with its regression
pack level, and leaves everything registered and documented so anyone can run it with a single command.

It does not design test cases (that is `api-test-case-designer`'s job) and it does not run them
once written; it only leaves them ready on disk. All the implementation logic (folder
layout, service-object pattern, secrets handling, tagging, the "runnable by anyone" contract)
lives in the bundled skill `skills/api-automation-testing-patterns/`, which the agent follows
to the letter instead of reinventing rules in the prompt.

## How to use it with Claude Code

1. Copy the whole folder (`api-test-automation-agent.md` + `skills/`) to the project's `.claude/agents/`,
   or to `~/.claude/agents/` to have it available in all your sessions. The skill
   has to travel with the `.md`: without it the agent loses its only source of
   implementation truth.
2. Invoke it with the test case design document and the project
   folder where it should write the suite.

No external MCP dependencies: it uses only standard tools (file read/write,
shell, skill).
