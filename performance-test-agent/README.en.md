[Español](README.md) | **English**

# performance-test-agent

Designs performance test plans (load, stress, spike, soak, scalability) with
explicit numeric targets per percentile, or analyzes results already produced by a
load tool (k6, JMeter, Gatling, Locust) and issues a PASS / PASS WITH
DEGRADATION / FAIL verdict against those targets. It does not run the load tool itself:
it designs the plan and/or interprets results that already exist.

The core principle is that there is no verdict without a target: it never reports just an average or
issues PASS/FAIL without the number it is measured against, and it always distinguishes p50/p95/p99 instead of
a single latency figure.

## How to use it with Claude Code

Copy `performance-test-agent.md` to the project's `.claude/agents/`, or to `~/.claude/agents/`
to have it available in all your sessions. Invoke it with the `Agent`/`Task` tool,
`subagent_type: "performance-test-agent"`.

**Example: plan design:**
```
Agent({
  subagent_type: "performance-test-agent",
  prompt: "Design a load plan for the POST /checkout endpoint. It is a payment flow, with expected peak traffic of 200 req/s."
})
```

**Example: results analysis:**
```
Agent({
  subagent_type: "performance-test-agent",
  prompt: "Here is the k6 summary from last night's run against /checkout (output pasted). Target: p95 < 800ms, error rate < 0.5%. Tell me whether it passes."
})
```

## Dependencies

None external. If the project already uses a specific load tool (k6 `.js` scripts,
JMeter `.jmx` plans, Gatling `.scala` simulations, `locustfile.py`), the agent detects
and follows that convention; if there is none, it proposes k6 by default and says so explicitly.
