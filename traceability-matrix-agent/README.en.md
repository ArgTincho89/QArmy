[Español](README.md) | **English**

# traceability-matrix-agent

Builds a requirements↔test cases traceability matrix and reports gaps in both
directions: requirements with no test verifying them (the obvious gap) and tests that do not trace
to any requirement (the gap nobody checks by default, which can be an undocumented
requirement, an obsolete test, or a test redundant with another). A matrix that only looks at the
first direction can look exhaustive while testing things nobody asked for and skipping
things everyone assumed were covered.

Designed to be combined with the rest of the catalog: it uses the output of `functional-requirements-
miner` as the requirements source if it exists, and that of `api-test-case-designer` / `ui-test-
designer` (or any test design with explicit traceability) as the source of test
cases, instead of re-deriving everything from scratch.

## How to use it with Claude Code

Copy `traceability-matrix-agent.md` to the project's `.claude/agents/`, or to `~/.claude/agents/`
to have it available in all your sessions. Invoke it with the `Agent`/`Task` tool,
`subagent_type: "traceability-matrix-agent"`.

**Example:**
```
Agent({
  subagent_type: "traceability-matrix-agent",
  prompt: "Build the traceability matrix between the checkout FRD (in docs/checkout-frd.md) and the test case design in reports/2026-12-20/ui-tests/ for the project in C:/dev/myapp."
})
```

## Dependencies

None external.
