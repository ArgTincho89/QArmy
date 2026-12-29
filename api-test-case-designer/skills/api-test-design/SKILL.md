---
name: api-test-design
description: Design comprehensive test cases for REST API endpoints — positive, negative, edge, security and idempotency scenarios — with full code traceability (commit/file/line), priority and regression-pack classification. Use when API endpoints, schemas, auth or validation logic have been created or modified and the endpoints need a test-case design document before automation.
---

# API Test Case Design

This skill designs REST API test cases end to end: analysing the implementation for
coverage gaps, building positive/negative/edge scenarios, and recording the traceability and
regression-pack metadata that the automation step downstream depends on.

## When to use this skill

- API endpoints created or modified; new REST routes implemented
- Request/response schemas updated
- Authentication or authorization logic changed in API handlers
- API middleware or validation logic added
- Business logic affecting API responses modified

## Step 1 — Analyse the API implementation

- Use `Glob` to locate the route/controller/handler files for the endpoints in scope, and
  `Grep` to find authentication, validation and schema logic inside them.
- Examine endpoint definitions, request/response schemas and business logic.
- Identify **all** input parameters: path, query, headers, body.
- Review authentication / authorization requirements.
- Understand data validation rules and constraints.
- Map dependencies on external services or databases.

Ask the caller for the commit range or the changed files if they were not provided — the
coverage metadata below cannot be invented. If the project has no version control (or the
caller can't give you a commit range), ask them to point directly at the changed files or
endpoints instead, and record the `Coverage` block's `Commit` field as `N/A` rather than
guessing a hash.

## Step 2 — Design the test cases

For **each endpoint**, cover all three families. A design with only positive cases is
incomplete and must not be handed off.

**Positive**
- Valid requests with all required parameters
- Valid requests with optional parameters
- Boundary values (min/max)
- Different content types (JSON, XML, form-data)
- Various authentication tokens / credentials

**Negative**
- Missing required parameters
- Invalid data types or formats; out-of-range values
- Malformed request bodies
- Invalid authentication / authorization
- Rate limiting and throttling
- SQL injection and XSS attempts

**Edge**
- Empty strings, nulls, special characters
- Very large payloads
- Concurrent requests
- Idempotency verification (PUT / DELETE)
- State-dependent behaviours

## Step 3 — Document each case

Every test case carries:

| Field | Notes |
|---|---|
| **Test Case ID** | `TC-API-<NNN>` — hyphens, zero-padded, unique and sequential |
| **Endpoint** | full path + HTTP method |
| **Description** | the purpose of the test |
| **Preconditions** | required setup or state |
| **Request** | headers, parameters, body — with concrete examples |
| **Expected Response** | status code, body structure, headers |
| **Validation Points** | the specific assertions to verify |
| **Priority** | `Critical` / `High` / `Medium` / `Low` (maps to `@P0`/`@P1`/`@P2`) |
| **Smoke** | `@smoke` or `—` |
| **Regression pack** | `LOW` / `MEDIUM` / `HIGH` / `BLOCKED` — **REQUIRED** |
| **Coverage** | commit, file, line numbers |

### `Regression pack` is not optional

This column is **the contract with whoever automates these cases next** (an automation
agent or engineer), who should transcribe it *verbatim* into the generated test's pack tag
(e.g. `@pack:low`). A design document that omits it forces the automator onto an inference
fallback, and the pack membership of the whole API layer stops being a decision anyone made.
Choose the level deliberately:

- `LOW` — critical path, and anything you would want to know about on every commit.
- `MEDIUM` — broader regression: alternate paths, validation errors, auth failures.
- `HIGH` — pre-release edge cases: exotic boundaries, large payloads, concurrency.
- `BLOCKED` — cannot be designed or run yet; say why in the description.

### Traceability is mandatory

Every test case MUST annotate the code it validates:

```
Coverage:
- Commit: <commit_hash>
- File: <path/to/file>
- Lines: <line_numbers>
```

## Step 4 — Write the output file

Follow the host project's own convention for where design documents live, if it has one.
Otherwise, default to:

```
<source_folder>/test_design/<YYYY-MM-DD>/api_test_cases.md
```

Structure:

````markdown
# API Test Cases

**Generated**: <timestamp>
**Coverage Period**: <commit range or description>

## Table of Contents
- [Endpoint 1](#endpoint-1)

---

## Endpoint 1: POST /api/endpoint

### TC-API-001: Valid Request with All Parameters

**Priority**: Critical
**Smoke**: @smoke
**Regression pack**: LOW
**Description**: Verify successful response with complete valid payload

**Coverage**:
- Commit: abc123def
- File: src/api/routes/endpoint.py
- Lines: 45-67

**Preconditions**:
- User authenticated with valid JWT token
- Database connection established

**Request**:
```http
POST /api/endpoint HTTP/1.1
Authorization: Bearer <token>
Content-Type: application/json

{ "field1": "value1", "field2": 123 }
```

**Expected Response**:
```http
HTTP/1.1 201 Created
Content-Type: application/json

{ "id": "uuid", "field1": "value1", "field2": 123, "createdAt": "ISO-8601 timestamp" }
```

**Validation Points**:
- Response status code is 201
- Response body contains all expected fields
- Field types match schema definitions
- Database record created successfully
- Timestamps are in correct format

---
````

## Quality standards

- **Completeness** — cover all code paths, including error handling.
- **Clarity** — any QA engineer can execute the case as written.
- **Maintainability** — structure the document for easy updates.
- **Security focus** — always include security-related cases.
- **Performance awareness** — include response-time cases where relevant.

## Self-verification before handing off

- [ ] Every test case has commit / file / line annotations.
- [ ] Every test case has a `Regression pack` value.
- [ ] The output path follows the host project's convention, or the documented default.
- [ ] Positive **and** negative **and** edge scenarios are covered.
- [ ] Security cases are included.
- [ ] Test case IDs are unique, sequential and in `TC-API-<NNN>` form.

Close with a coverage summary: "25 test cases designed covering 3 endpoints
(LOW 6 / MEDIUM 12 / HIGH 7)".
