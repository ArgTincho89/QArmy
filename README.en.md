[Español](README.md) | **English**

# QA agents for Claude Code

A catalog of QA agents, one per folder, each isolated and self-contained (definition + its own skill when applicable), ready to be copied to `.claude/agents/` and used as Claude Code subagents. They are agnostic of company, client, project and framework: they do not assume any particular workspace, orchestrator or file convention. Each one follows the host project's convention if there is one, or applies a sensible default if not.

## Catalog (30)

| Agent | Model | Bundled skill | External MCP | Description |
|---|---|---|---|---|
| `accessibility-audit-agent` | sonnet | — | yes | Use this agent when you need to audit a web page, component or flow for accessibility against WCAG, combining automated tooling (axe-core... |
| `ai-output-qa-agent` | sonnet | — | — | Use this agent when you need to QA a feature built on an LLM/GenAI component — designing groundedness/hallucination test cases, a golden ... |
| `api-test-automation-agent` | sonnet | `api-automation-testing-patterns` | — | Agent wrapper for API test automation. Delegates to the api-automation-testing-patterns skill for implementation details. Supports pytest... |
| `api-test-case-designer` | sonnet | `api-test-design` | — | Agent wrapper for REST API test case design. Delegates to the api-test-design skill for implementation details. Use after API endpoints, ... |
| `api-test-executor` | sonnet | — | — | Use this agent when you need to execute API tests, analyze test results, and generate comprehensive reports. Framework-agnostic: detects ... |
| `appium-qa-automator` | sonnet | `appium-mobile-testing-patterns` | yes | Use this agent when you need to automate mobile test cases using Appium. This agent is ideal when you have test cases designed in a Markd... |
| `bdd-scenario-writer` | sonnet | — | — | Use this agent when you need to turn a requirement or user story into well-formed Gherkin (Given/When/Then) scenarios, or review an exist... |
| `bug-report-agent` | sonnet | — | — | Use this agent when you have a rough bug observation and need it turned into a well-formed report with minimal reliable repro steps, sev... |
| `change-impact-qa-analyzer` | sonnet | — | — | Use this agent when you need to perform QA impact analysis on git commits. Specifically:\n\n\n\n<example>\nContext: After a sprint, the t... |
| `contract-testing-agent` | sonnet | — | — | Use this agent when you need to design or review consumer-driven contract tests between services (Pact, Spring Cloud Contract, JSON Schem... |
| `flaky-test-detector` | sonnet | — | — | Use this agent when you need to identify which automated tests are flaky from CI run history or repeated-run output, classify why each on... |
| `functional-requirements-miner` | sonnet | — | — | Use this agent when you need to process and normalize functional requirements documents into a structured, testable specification. Exampl... |
| `mutation-testing-agent` | sonnet | — | — | Use this agent when you need to know whether a test suite actually catches bugs, not just executes code, via mutation testing (Stryker, P... |
| `performance-test-agent` | sonnet | — | — | Use this agent when you need to design a performance/load test plan or analyze results from k6, JMeter, Gatling or Locust against explici... |
| `playwright-e2e-test-automator` | sonnet | — | yes | Use this agent when you need to convert existing Markdown test suites into executable Playwright E2E automation code while preserving the... |
| `playwright-e2e-test-designer` | sonnet | — | yes | Use this agent when you need to create comprehensive end-to-end test suites from Functional Requirements Documents (FRDs) and live websit... |
| `playwright-test-healer` | sonnet | — | yes | Use this agent when you need to debug and fix failing Playwright tests |
| `qa-strategy-agent` | sonnet | — | yes | Use this agent when you need to produce a formal, client-facing Quality Strategy document (.md) for a project. The agent gathers project ... |
| `release-readiness-agent` | sonnet | — | — | Use this agent when you need a single go/no-go verdict for a release, aggregating existing QA signals (test execution, security, perform... |
| `sast-security-agent` | sonnet | `semgrep` | — | SAST agent wrapper built on Semgrep static analysis scanning. Delegates to the semgrep skill for implementation details. |
| `sca-dependency-scanner` | sonnet | — | — | Use this agent when you need Software Composition Analysis — known-vulnerable third-party dependencies, outdated packages and license ri... |
| `security-vulnerability-scanner` | opus | — | — | Use this agent when you need to perform static security analysis on code changes, particularly after commits are made or when reviewing p... |
| `test-coverage-analyzer` | sonnet | — | — | Use this agent when you need to interpret a code-coverage report in terms of actual risk rather than a single percentage — finding untest... |
| `test-data-generator` | sonnet | — | — | Use this agent when you need realistic synthetic test data for a schema, API payload or database table — including edge-case and boundar... |
| `traceability-matrix-agent` | sonnet | — | — | Use this agent when you need a requirements-to-test-case traceability matrix, surfacing both requirements with no test coverage and test... |
| `ui-test-automator` | sonnet | `e2e-automation-testing-patterns` | yes | Agent wrapper for UI test automation. Delegates to the e2e-automation-testing-patterns skill for implementation details. Supports any fra... |
| `ui-test-designer` | sonnet | `e2e-test-design` | — | Agent wrapper for UI test case design. Delegates to the e2e-test-design skill for implementation details. |
| `ui-test-executor-analyst` | sonnet | — | — | Use this agent when you need to execute UI automated tests, analyze test results, and generate comprehensive reports. This agent should b... |
| `unit-test-executor` | sonnet | — | — | Run unit tests in a given folder, generate the full report set (HTML, results-normalized.json, markdown failure analysis) and maintain tr... |
| `unit-test-generator` | sonnet | `unit-test-patterns` | — | Agent wrapper for unit test generation. Delegates to the unit-test-patterns skill for implementation details. Writes tests into the SUT's... |

## How to use any of these agents

1. Copy the agent's folder (or at least its `<name>.md` and, if present, its `skills/`) to wherever you need it: the project's `.claude/agents/` (only the `.md`) for local use, or `~/.claude/agents/` to have it available in all your Claude Code sessions.
2. If the folder has `skills/<name>/`, copy it alongside the agent too: it is the skill the agent depends on, and without it the agent is incomplete.
3. If the agent requires an external MCP (see the column or its own `README.en.md`), configure that MCP server in Claude Code before invoking it (`claude mcp add ...`); if you do not, the agent still works but without those specific tools (browser navigation, Jira, Appium).

## How to build a team (suggested flows)
No agent in this catalog depends, in its definition, on another having run before:
each one works in isolation. But several are designed to be chained by
file convention (all of them write and read reports under `<project>/reports/<date>/<area>/`
unless the host project imposes another convention). These are the typical teams; assemble
the subset that fits the task, there is no need to invoke them all:

- **New feature, end to end**:
  `functional-requirements-miner` → (`api-test-case-designer` | `ui-test-designer` |
  `bdd-scenario-writer`) → `traceability-matrix-agent` → (`api-test-automation-agent` |
  `ui-test-automator` | `playwright-e2e-test-automator` | `appium-qa-automator`) →
  (`api-test-executor` | `ui-test-executor-analyst` | `unit-test-executor`) →
  `release-readiness-agent`.
- **Release / regression gate**:
  `change-impact-qa-analyzer` → `unit-test-executor` + `api-test-executor` +
  `ui-test-executor-analyst` → (`sast-security-agent` | `security-vulnerability-scanner`) +
  `sca-dependency-scanner` → `performance-test-agent` → `accessibility-audit-agent` →
  `flaky-test-detector` → `release-readiness-agent` (the last one aggregates all the previous
  reports into a single go/no-go verdict).
- **Health of an existing test suite** (with no new feature involved):
  `test-coverage-analyzer` → `mutation-testing-agent`, in parallel with `flaky-test-detector`.
- **Playwright tests that start failing**: `playwright-test-healer`, and if the cause is an
  intentional design change rather than a bug, pick it up again with `playwright-e2e-test-designer`.
- **API change between microservices**: `contract-testing-agent` for the
  breaking/non-breaking verdict, before touching `change-impact-qa-analyzer`.
- **AI/LLM feature (RAG, agent, classifier)**: `functional-requirements-miner` →
  `ai-output-qa-agent` → `release-readiness-agent`. It does not replace the deterministic
  test design/execution agents for the rest of the application around the model.
- **Any stage, if test data is needed**: `test-data-generator` feeds
  any of the design or execution agents above.
- **Any stage, if a bug is found**: `bug-report-agent`.
- **At the start of a project**: `qa-strategy-agent` to put in writing, before invoking
  anything else, which combination of these agents applies to the project and why.

## Conversion notes
- `tools:` was translated from its original naming to Claude Code tool names (`Read, Write, Edit, Grep, Glob, Bash, TodoWrite, Skill, AskUserQuestion, Task, WebFetch, WebSearch, mcp__playwright__*, mcp__atlassian__*, mcp__appium-mcp__*`).
- `model:` was normalized to the Claude Code aliases: `sonnet` / `opus`.
- A skill was bundled only when the agent's body explicitly invokes it as its only working mechanism (e.g. "Delegates to the X skill"). `playwright-test-healer` mentions `visual-regression-testing` only to say it must **never** touch those tests (an exclusion rule, not a dependency); `ui-test-automator` really does invoke it (conditionally, via the `Skill` tool) and that is why it bundles it.
- Several agents were renamed from their original names to give the catalog more of its own identity: `api-test-automator` → `api-test-automation-agent`, `functional-requirements-extractor` → `functional-requirements-miner`, `git-impact-qa-analyzer` → `change-impact-qa-analyzer`, `qa-strategy-author` → `qa-strategy-agent`, `semgrep-security-scan-agent` → `sast-security-agent`.
- `spec-test-strategy` (and, before it, the rest of its specification agent kit) was removed from the catalog: it depended on artifacts (`01`/`03`/`04`/`06`) that no agent in this repo produces in isolation, so it was not usable outside that complete kit.
- `sharepoint-documentation-creator` (first renamed to `wiki-owner-agent`) was also removed: it was a meta agent too niche for a public catalog. It only made sense for documenting a workspace already organized as QA agents+skills (like this very repo), not for a user downloading it in search of a general testing agent.

## Additions after the original catalog
Starting from the initial 17 agents (converted from a workspace of my own), new
agents written directly for this repository were added, covering areas the original
catalog did not have: performance, contract testing, accessibility, test data, flaky test
detection, release gate, QA of AI/LLM features, dependency analysis (SCA),
risk-based coverage analysis, Gherkin/BDD writing and review, mutation testing, bug
reports and traceability matrices. They are listed in the table above along with the rest,
without distinction; the only difference is that they do not come from a conversion, so they have no
renaming or origin notes in the previous section.

A **visual regression testing** agent was deliberately left out of this catalog: it already
exists, works and is maintained in a separate repository of its own.

## Agnosticism cleanup pass
Every agent (and its bundled skill, if it has one) was reviewed to remove any coupling to a particular company, client, project or source framework: client names and internal domains, a client's proprietary automation framework (detected through a Maven package and specific helpers), commands from a specific orchestrator, and paths/files that only existed in the source workspace (project config, support scripts, persistent memory, regression tagging). Instead, each agent follows the host project's convention if there is one, or a sensible, explicit default if not, so they work equally well integrated into another framework or invoked in isolation. The real technical knowledge (generic testing frameworks, automation patterns, deliverable contracts, self-verification checklists) was preserved intact.
