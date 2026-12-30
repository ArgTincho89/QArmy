[Español](README.md) | **English**

# unit-test-generator

Writes unit tests for newly written or modified code, resolving **by itself** which
repository they should live in: when you invoke it from a testing project that points to an
external SUT, it never writes inside it. It resolves the real `local_path` of the component declared by
the project (with explicit stop conditions if it cannot determine it) and writes the tests
in the source code's own repository, never in the QA repository. That rule
("never write unit tests in the testing project") is stressed in three different layers
(the agent, the skill and the verification checklist) on purpose, because it is the easiest mistake
to make if the path is not resolved carefully.

After writing the files, it runs a mechanical verification gate (it confirms on disk that
they exist, that they are not empty, and that the IDs in `TEST_SUMMARY.md` match the tests
actually written) before reporting the task as done.

## How to use it with Claude Code

Copy `unit-test-generator.md` to the `.claude/agents/` of the project where you want to use it, or to `~/.claude/agents/` to have it available globally in all your sessions. Claude Code detects it automatically as an invocable subagent (for example with the `Agent`/`Task` tool, `subagent_type: "unit-test-generator"`).

This agent depends on the `unit-test-patterns` skill, included in `skills/unit-test-patterns/`. Claude loads it automatically when the agent invokes the `Skill` tool.

## Relationship with other agents in the catalog

If the project has a dedicated unit test execution agent (`unit-test-executor` in
this same catalog), that is the one that later reads the `TEST_SUMMARY.md` this agent writes, to
run the suite and maintain traceability. You do not need to tell it explicitly; it detects it
by file convention.
