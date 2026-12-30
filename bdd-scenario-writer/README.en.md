[Español](README.md) | **English**

# bdd-scenario-writer

Turns a requirement, user story or acceptance criteria into well-formed Gherkin
(Given/When/Then) scenarios, for use with Cucumber, SpecFlow, Behave or any Gherkin-based
tool, and reviews existing `.feature` files against the typical anti-patterns
that make a BDD suite slow, brittle or useless as living documentation
(imperative steps tied to the UI, scenarios that test two things at once, weak `Then`s that
verify nothing about the business, duplicated scenarios that should be a `Scenario Outline`, etc).

The core criterion: a scenario that is technically valid but unreadable for a non-technical person has
already failed the real purpose of BDD.

## How to use it with Claude Code

Copy `bdd-scenario-writer.md` to the project's `.claude/agents/`, or to `~/.claude/agents/` to
have it available in all your sessions. Invoke it with the `Agent`/`Task` tool,
`subagent_type: "bdd-scenario-writer"`.

**Example: writing scenarios:**
```
Agent({
  subagent_type: "bdd-scenario-writer",
  prompt: "Write the Gherkin scenarios for this acceptance criterion: 'As a customer I want to apply a discount coupon at checkout, and it must not be valid if it has expired or was already used.'"
})
```

**Example: reviewing an existing .feature:**
```
Agent({
  subagent_type: "bdd-scenario-writer",
  prompt: "Review features/checkout.feature in C:/dev/myapp against Gherkin anti-patterns and fix it directly."
})
```

## Dependencies

None external.
