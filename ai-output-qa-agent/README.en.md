[Español](README.md) | **English**

# ai-output-qa-agent

QAs features built on an LLM/GenAI component (RAG, agents, summarizers, prompt-based
classifiers): designs groundedness/hallucination cases, a golden dataset, adversarial/red-team
prompts, and evaluates real outputs against expected properties, not against an
exact string. It is QA for probabilistic, non-deterministic output: it makes explicit that this
requires different methods from deterministic test design, and it does not replace
`api-test-case-designer` or `ui-test-designer` for the rest of the application around the
model.

It covers groundedness, instruction fidelity, consistency under paraphrasing, robustness to
prompt injection/jailbreaks, safety/policy boundaries (in both directions: refusing what it
should and not over-refusing benign requests), and drift monitoring design for
production.

## How to use it with Claude Code

Copy `ai-output-qa-agent.md` to the project's `.claude/agents/`, or to `~/.claude/agents/` to
have it available in all your sessions. Invoke it with the `Agent`/`Task` tool,
`subagent_type: "ai-output-qa-agent"`.

**Example:**
```
Agent({
  subagent_type: "ai-output-qa-agent",
  prompt: "We have a support chatbot with RAG over our documentation. Design a groundedness golden dataset and a set of adversarial prompts to detect prompt injection from retrieved documents."
})
```

## Dependencies

None external. `WebFetch` is used only when public documentation needs to be checked (e.g.
a benchmark or a known attack taxonomy) to enrich the case design.
