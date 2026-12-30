[Español](README.md) | **English**

# test-data-generator

Generates realistic synthetic test data for a schema, API payload or table,
including the edge cases (boundary, format, internationalization, referential) that a
naive "plausible values" generator never produces, or anonymizes real data so it
stops being a risk in a testing environment, preserving the structural/statistical shape
that makes it useful without the original value being recoverable.

It always makes explicit whether what it did was generation from scratch or anonymization of
existing data: they are not interchangeable, and treating real data as a "generation template" can
leak real values as-is into a lower environment.

## How to use it with Claude Code

Copy `test-data-generator.md` to the project's `.claude/agents/`, or to `~/.claude/agents/` to
have it available in all your sessions. Invoke it with the `Agent`/`Task` tool,
`subagent_type: "test-data-generator"`.

**Example: generation:**
```
Agent({
  subagent_type: "test-data-generator",
  prompt: "Generate 50 test records for this user schema (JSON Schema pasted), including format edge cases and at least 5 invalid ones to test validation."
})
```

**Example: anonymization:**
```
Agent({
  subagent_type: "test-data-generator",
  prompt: "This CSV is a real customer extract someone copied to /test-data/customers.csv. Anonymize it, preserving the format and the relationships between customer_id and its orders in orders.csv."
})
```

## Dependencies

None external.
