[Español](README.md) | **English**

# flaky-test-detector

Identifies which tests are flaky (they pass/fail without the code having changed) from
CI history or repeated runs, classifies the root-cause pattern behind each one
(race condition, order dependency, shared resource, time dependency, non-deterministic
data, unstable external dependency, resource saturation) and recommends a
concrete fix, never "add a retry" as the first option, because that hides real intermittent bugs
behind retry logic.

The goal is to stop the erosion of trust a flaky suite causes: a test that always fails
gets fixed because it is annoying; a flaky test gets ignored, and with it, eventually, so do
the real failures ("it's probably flaky").

## How to use it with Claude Code

Copy `flaky-test-detector.md` to the project's `.claude/agents/`, or to `~/.claude/agents/` to
have it available in all your sessions. Invoke it with the `Agent`/`Task` tool,
`subagent_type: "flaky-test-detector"`.

**Example:**
```
Agent({
  subagent_type: "flaky-test-detector",
  prompt: "Here is the history of the last 30 CI runs (export pasted). Identify the flaky tests and tell me why each one is flaky."
})
```

Or asking it to generate the history by running the suite N times:
```
Agent({
  subagent_type: "flaky-test-detector",
  prompt: "Run the project's test suite in C:/dev/myapp 15 times and tell me which tests are flaky and why."
})
```

## Dependencies

None external: it uses the project's existing test command (detected or given) and,
if there is no structured history, it works from raw CI logs.
