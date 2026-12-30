[Español](README.md) | **English**

# functional-requirements-miner

Turns raw requirements documentation (project notes, FRDs, meeting minutes) into a
structured, testable functional specification: each requirement becomes atomic, with a
stable ID (`FR-<MODULE>-###`), an assigned module, Given/When/Then acceptance criteria and
exact traceability to the source document/section. It explicitly separates the non-functional
requirements and flags ambiguities in the source material instead of resolving them by
guesswork.

It supports an incremental update mode (adds/deprecates IDs without renumbering everything) and runs a
self-verification checklist (evidence, atomicity, ID integrity, traceability) before
delivering the document.

**Known limitation:** it prioritizes Markdown, plain text, YAML/YML and JSON sources. If the
source material includes PDF or DOCX and the environment has no reader available for those
formats, the agent skips them, but it documents this explicitly in `## Summary` with the
file and the reason, never silently.

## How to use it with Claude Code

Copy `functional-requirements-miner.md` to the `.claude/agents/` of the project where you want to use it, or to `~/.claude/agents/` to have it available globally in all your sessions. Claude Code detects it automatically as an invocable subagent (for example with the `Agent`/`Task` tool, `subagent_type: "functional-requirements-miner"`).
