[Español](README.md) | **English**

# mutation-testing-agent

Assesses whether a test suite actually catches bugs, not just executes code, by running or
interpreting mutation testing (Stryker, PIT/Pitest, mutmut, cosmic-ray): it introduces small,
deliberate faults ("mutants") into the code and checks whether the existing tests fail. A
mutant that survives (no test fails) on code that is equally "covered" is the most
direct evidence of a weak or missing assertion. It is not a hypothesis; it is the exact reproduction of the
kind of bug that is slipping through today.

Designed to be chained after `test-coverage-analyzer`: that agent suspects which code
is "covered but not verified"; this one confirms it by mutating that specific code and seeing whether
any test notices. If no mutation testing tool is available in the stack, it does the
same reasoning by hand on a bounded sample, making clear that it is a manual
approximation and not an exhaustive score.

## How to use it with Claude Code

Copy `mutation-testing-agent.md` to the project's `.claude/agents/`, or to `~/.claude/agents/`
to have it available in all your sessions. Invoke it with the `Agent`/`Task` tool,
`subagent_type: "mutation-testing-agent"`.

**Example:**
```
Agent({
  subagent_type: "mutation-testing-agent",
  prompt: "test-coverage-analyzer flagged src/billing/pricing.py as covered but suspicious. Run mutation testing on that file in C:/dev/myapp and tell me which mutants survive and why."
})
```

## Dependencies

None required. It uses the ecosystem's mutation testing tool if available
(Stryker, PIT/Pitest, mutmut, cosmic-ray, etc.), running it via `Bash`; if none can be
installed in the environment, it falls back to manual reasoning on a bounded sample of functions.
