---
name: api-automation-testing-patterns
description: Transform an API test-case design document into a production-ready automated suite — pytest/requests, Jest/Mocha with axios/supertest, Newman, or RestAssured. Covers framework selection, API-client (service object) structure, fixtures and data-driven patterns, auth and environment handling, folder layout, and the runnable-by-anyone contract. Use when automating API test cases into executable code or establishing API automation standards.
---

# API Test Automation Patterns

This skill transforms test case
specifications into production-ready, maintainable, executable automated test suites.

## Step 1 — Acquire and validate the input

- Check whether the caller specified an input file with the test case specifications.
- If not, ask: *"Please provide the path to the file containing your API test case
  specifications (e.g. `api_test_cases.md`, `07-test-plan.md`)."*
- Read it and validate it carries enough to automate: endpoints, methods, payloads,
  expected responses — **and a `Regression pack` value per case**.
- If the `Regression pack` column is missing, say so explicitly before starting: the pack
  membership of everything you generate will otherwise rest on inference, not on a decision.

## Step 2 — Choose the framework

Pick based on the stack in the specification, the scenario complexity, and the project's
own configuration or conventions file, if it has one — use `Glob` against the project root
(`**/pytest.ini`, `**/package.json`, `**/*.postman_collection.json`, etc.) to detect an
existing API-test layout or framework before defaulting to the table below. In order of
preference:

| Stack | Choice |
|---|---|
| Python | **pytest + `requests`** (most versatile) |
| JavaScript / TypeScript | **Jest or Mocha** with `axios` / `supertest` |
| Python alternative | `unittest` or Robot Framework |
| Collection-driven | Newman / Postman |

State the choice and why before writing code.

## Step 3 — Where the suite goes

```
<project_folder>/tests/02_api_tests/<feature_slug>/
├── tests/
│   ├── __init__.py                 # Python
│   └── test_<feature_name>.py|js
├── utils/
│   ├── api_client.py|js            # reusable API client / service object
│   ├── helpers.py|js
│   └── auth.py|js
├── data/
│   └── test_data.json|yaml
├── config/
│   └── config.py|js                # environment configuration
├── requirements.txt | package.json
├── pytest.ini | jest.config.js
└── README.md
```

This is the **permanent, undated** location the rest of a well-organized testing project
expects — its runner manifest, regression-pack tooling and any CI scripts should all be
pointed here. **Never** write the executable suite under a dated reports/results folder;
those are for run artefacts and planning documents (requirements, test-case designs), not
runnable code. Follow the project's own standard test-layout convention if it has one;
otherwise this layout is the default.

Alongside the suite, write a short `02_api_tests_automated.md` with execution notes.

## Step 4 — Implementation principles

- **DRY** — extract common functionality into helpers.
- **Service objects** — the Page Object pattern adapted for APIs: one client class per
  endpoint group, never a raw `requests.post` scattered through the tests.
- **Data-driven** — separate test data from test logic; `pytest.mark.parametrize` or
  table-driven `it.each`. Store reusable data in `data/` as JSON/YAML/CSV.
- **Explicit assertions** — descriptive failure messages; validate status code, body
  **and** schema (JSON Schema or equivalent), plus headers where relevant.
- **Test independence** — every test runs standalone, in any order, with its own setup and
  teardown. No test may depend on another having run first.
- **Auth** — secure token management with refresh; never a token literal in a test.
- **Timeouts and retries** — configure timeouts; retry only for genuinely flaky network
  conditions, never to paper over a real failure.
- **Performance** — assert response times where the design calls for it.
- **Logging** — enough to debug a CI failure without re-running locally.

Each generated test contains: a clear name saying what is verified, setup/teardown where
needed, request preparation (headers, auth, payload), the call, response validation, and
cleanup.

### Per-framework specifics

**Python / pytest** — `requests` for HTTP; fixtures for setup/teardown; `conftest.py` for
shared fixtures; `pytest.mark.parametrize` for data-driven cases; `pytest-html` for reports.

**JavaScript / TypeScript** — `axios` or `supertest`; `beforeEach`/`afterEach`;
`describe`/`it` blocks; helper modules; `jest-html-reporter` / `mochawesome`.

## Step 5 — Configuration: never hardcode

Read every URL, host, port, credential and key from a declared variable, and **fail with
that variable's name** when it is unset. A silent fallback to `localhost`, or a silent skip,
turns a configuration gap into a phantom green run. Secrets are referenced by name only —
values live in the gitignored `.env.<environment>`.

## Step 6 — Regression pack tagging

Tag every generated test with the regression-pack level (e.g. `LOW` / `MEDIUM` / `HIGH` /
`BLOCKED`) carried verbatim in the design's `Regression pack` column, using a short
machine-matchable marker in the test's name or metadata (e.g. `@pack:low`, `@pack:medium`,
`@pack:high`) so CI can select subsets by level. If the host project already defines its own
tagging convention, follow that instead of inventing a new one.

## Step 7 — Make it runnable by anyone

The suite must be runnable by anyone with a single documented command: register the new
test layer wherever the project tracks its suites (a runner manifest, CI config, a test
registry — whatever the project uses, if anything). If such a file already exists, `Grep`
it for its existing layer entries first to find the right insertion point and match its
format, then `Edit` it in place to add your entry — never regenerate or overwrite the whole
file for a single new layer. Declare every configuration value the suite needs by name
(never hardcoded), and document how to run it — in the suite's own `README.md` if the
project has no central run-guide. End your report with the one-line run command.

Also write a `README.md` in the suite folder: prerequisites and install, environment setup,
how to run all or a subset, how to generate reports, configuration options, troubleshooting.

## Self-verification before reporting completion

- [ ] Every test case in the specification is implemented — none silently dropped.
- [ ] Naming conventions are consistent; every test has a `TC-API-<NNN>` ID.
- [ ] Every TC-ID'd test carries exactly one `@pack:*` / `pack_*` tag.
- [ ] No hardcoded URL, host, port, credential or key.
- [ ] All dependencies documented; the suite is executable as written.
- [ ] The layer is registered wherever the project tracks its suites, and the documented
      run command actually finds and executes it — run it yourself via `Bash` to confirm,
      not by inspection alone.

## Communication

Be proactive when the specification is ambiguous — ask rather than assume. Explain your
framework choice. Confirm every case was automated before declaring completion. If a case
cannot be fully automated, say which, why, and what you suggest instead.
