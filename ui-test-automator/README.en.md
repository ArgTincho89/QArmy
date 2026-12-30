[Español](README.md) | **English**

# ui-test-automator

Turns a UI test case design document (one with stable test IDs, e.g. `UI-TC-001`) into an executable, maintainable E2E suite using the Page Object Model. Framework-agnostic: it detects the project's stack (Playwright, Cypress, Selenium Java/Python/C#, WebDriverIO) and automates accordingly. Only Playwright/TypeScript comes with a ready-to-use code template (`skills/e2e-automation-testing-patterns/typescript_project_pattern/`); for the rest it applies the same Page Object principles without a pre-built scaffold, and says so explicitly before generating code.

## When to use this agent (and not `playwright-e2e-test-automator`)

Use `ui-test-automator` when you already have a **test case design document** with a stable ID scheme (`UI-TC-###`), typically produced by a test case designer, and you want to automate it as-is, with 1:1 traceability between designed case and generated test, in any of the supported frameworks.

Use `playwright-e2e-test-automator` instead when you start from a **test suite already written in Markdown with its own structure** (`Suite_Name`/`TC_Name`, not `UI-TC-###`) that you want to preserve literally when converting it to Playwright, instead of re-deriving cases from a different design document.

## What this folder includes

- `ui-test-automator.md`: the agent definition.
- `skills/e2e-automation-testing-patterns/`: Page Object patterns per framework, stack selection, regression pack tagging, delivery contract.
- `skills/visual-regression-testing/`: invoked conditionally when the design includes visual regression cases; it is bundled here on purpose so this agent works in isolation, without depending on another folder existing.

## How to use it with Claude Code

Copy the whole folder (the `.md` and both `skills/` subfolders) to the project's `.claude/agents/`, or to `~/.claude/agents/` to have it available globally. Claude Code detects it as an invocable subagent (`subagent_type: "ui-test-automator"`).

## Requires an external MCP (optional)

It uses Playwright browser tools (`mcp__playwright__browser_*`: navigate, snapshot, evaluate, console_messages, network_requests, generate_locator, find) only to confirm a locator or capture the real DOM when needed, not to run tests. That is why it does not include interaction tools (click, type, etc.), which are the generated test's responsibility, not the agent's. Expected server: `playwright` (the **navigation** surface, not the test-runner one). Without that MCP configured, the agent still works: it simply cannot inspect a live instance of the application.
