[Español](README.md) | **English**

# unit-test-executor

Runs an existing unit test suite (pytest, unittest, Jest, Mocha, Vitest, JUnit) and
generates the same four-artifact contract as the rest of the "executor" agents in the
catalog:

1. **Raw results** from the native runner (`raw/unit-results.json` or the equivalent XML).
2. **`results-normalized.json`**: results translated into a single shape (status, duration,
   per-test result) independent of the framework.
3. **Self-contained HTML report** (`01_unit_tests_execution_report.html`): opens without
   any external dependency.
4. **Markdown analysis document** (`01_unit_tests_execution_analysis.md`): classifies
   each failure (maintenance vs. real defect) and includes the traceability matrix.

What sets it apart: it cross-checks every executed test against `TEST_SUMMARY.md` (if it exists,
usually written by `unit-test-generator` alongside the tests it generates in this catalog)
to detect documented tests that were never run and tests that run but are not
documented. Traceability is the core deliverable of this layer, not an extra.

It includes a genuinely useful build tool pitfalls section (pinned JDK vs. the default
shell, a working directory that does not persist between process invocations, merging
XML reports from separate runs): knowledge from actually tripping over these, not theory.

## How to use it with Claude Code

1. Copy `unit-test-executor.md` to the project's `.claude/agents/` or to `~/.claude/agents/`.
2. Invoke it with the test folder to run (usually inside the system under test's own
   repository, not a separate QA project) and, if applicable, the regression pack to
   filter.

No external MCP dependencies.
