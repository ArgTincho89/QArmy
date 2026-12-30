[Español](README.md) | **English**

# contract-testing-agent

Designs and reviews contract tests between services (consumer-driven, Pact / Spring Cloud
Contract / JSON Schema style), and judges whether an API change is "breaking" or not for the real
consumers: the question an integration test answers slowly (both services have to be brought up)
and a unit test never answers (it never crosses the boundary between services).

It does not replace E2E tests for critical flows, but it does replace the "did I break
anyone with this API change?" part that many teams today answer by deploying and seeing what
breaks.

## How to use it with Claude Code

Copy `contract-testing-agent.md` to the project's `.claude/agents/`, or to `~/.claude/agents/`
to have it available in all your sessions. Invoke it with the `Agent`/`Task` tool,
`subagent_type: "contract-testing-agent"`.

**Example: breaking change analysis:**
```
Agent({
  subagent_type: "contract-testing-agent",
  prompt: "The Orders team is going to change the status field from string to a numeric enum in GET /orders/{id}. Does this break the consumers? Billing and Shipping consume it."
})
```

**Example: contract design:**
```
Agent({
  subagent_type: "contract-testing-agent",
  prompt: "Design the consumer-driven contract between the Billing service (consumer) and Orders (provider) for the GET /orders/{id} endpoint, based on how Billing uses that response."
})
```

## Dependencies

None external. If the project already uses a contract testing tool (Pact, Spring Cloud
Contract, etc.), the agent follows that convention; if there is none, it recommends one based on the
stack and team size, and says so explicitly.
