[Español](README.md) | **English**

# test-coverage-analyzer

Interprets a code coverage report (lcov, Cobertura, JaCoCo, Istanbul/nyc,
coverage.py) in terms of risk, not a single percentage to beat. A project with 85%
coverage can have its most critical function at 0%, and one with 60% can have every critical
path fully covered: the aggregate does not distinguish between those two cases.

It detects two typical failures that the aggregate number hides: **coverage concentration**
(lots of well-tested low-risk code masking a little untested high-risk code) and
**code that is executed but not verified** (a test that calls a function without meaningful
assertions marks every line as "covered" without validating anything). For the latter, it reads the
real tests instead of relying only on what the coverage tool reports.

## How to use it with Claude Code

Copy `test-coverage-analyzer.md` to the project's `.claude/agents/`, or to `~/.claude/agents/`
to have it available in all your sessions. Invoke it with the `Agent`/`Task` tool,
`subagent_type: "test-coverage-analyzer"`.

**Example:**
```
Agent({
  subagent_type: "test-coverage-analyzer",
  prompt: "The project in C:/dev/myapp is at 82% overall coverage but we keep getting production bugs in the pricing module. Analyze the coverage report and tell me where the real risk is."
})
```

## Dependencies

None required. It uses the coverage tool already configured in the project if there is one
(running it via `Bash` if the report needs to be generated); if there is none, it says so explicitly
and can limit itself to a static risk analysis of the source code. To confirm whether a
high coverage figure is "real", it may recommend following up with `mutation-testing-agent`.
