**Español** | [English](README.en.md)

# Agentes de QA para Claude Code

Catálogo de agentes de QA, uno por carpeta, cada uno aislado y autocontenido (definición + skill propia cuando aplica), listos para copiarse a `.claude/agents/` y usarse como subagentes de Claude Code. Son agnósticos de empresa, cliente, proyecto y framework: no asumen ningún workspace, orquestador ni convención de archivos particular — cada uno sigue la convención del proyecto anfitrión si existe, o aplica un valor por defecto razonable si no.

## Catálogo (30)

| Agente | Modelo | Skill bundleada | MCP externo | Descripción |
|---|---|---|---|---|
| `accessibility-audit-agent` | sonnet | — | sí | Use this agent when you need to audit a web page, component or flow for accessibility against WCAG, combining automated tooling (axe-core... |
| `ai-output-qa-agent` | sonnet | — | — | Use this agent when you need to QA a feature built on an LLM/GenAI component — designing groundedness/hallucination test cases, a golden ... |
| `api-test-automation-agent` | sonnet | `api-automation-testing-patterns` | — | Agent wrapper for API test automation. Delegates to the api-automation-testing-patterns skill for implementation details. Supports pytest... |
| `api-test-case-designer` | sonnet | `api-test-design` | — | Agent wrapper for REST API test case design. Delegates to the api-test-design skill for implementation details. Use after API endpoints, ... |
| `api-test-executor` | sonnet | — | — | Use this agent when you need to execute API tests, analyze test results, and generate comprehensive reports. Framework-agnostic: detects ... |
| `appium-qa-automator` | sonnet | `appium-mobile-testing-patterns` | sí | Use this agent when you need to automate mobile test cases using Appium. This agent is ideal when you have test cases designed in a Markd... |
| `bdd-scenario-writer` | sonnet | — | — | Use this agent when you need to turn a requirement or user story into well-formed Gherkin (Given/When/Then) scenarios, or review an exist... |
| `bug-report-agent` | sonnet | — | — | Use this agent when you have a rough bug observation and need it turned into a well-formed report with minimal reliable repro steps, sev... |
| `change-impact-qa-analyzer` | sonnet | — | — | Use this agent when you need to perform QA impact analysis on git commits. Specifically:\n\n\n\n<example>\nContext: After a sprint, the t... |
| `contract-testing-agent` | sonnet | — | — | Use this agent when you need to design or review consumer-driven contract tests between services (Pact, Spring Cloud Contract, JSON Schem... |
| `flaky-test-detector` | sonnet | — | — | Use this agent when you need to identify which automated tests are flaky from CI run history or repeated-run output, classify why each on... |
| `functional-requirements-miner` | sonnet | — | — | Use this agent when you need to process and normalize functional requirements documents into a structured, testable specification. Exampl... |
| `mutation-testing-agent` | sonnet | — | — | Use this agent when you need to know whether a test suite actually catches bugs, not just executes code, via mutation testing (Stryker, P... |
| `performance-test-agent` | sonnet | — | — | Use this agent when you need to design a performance/load test plan or analyze results from k6, JMeter, Gatling or Locust against explici... |
| `playwright-e2e-test-automator` | sonnet | — | sí | Use this agent when you need to convert existing Markdown test suites into executable Playwright E2E automation code while preserving the... |
| `playwright-e2e-test-designer` | sonnet | — | sí | Use this agent when you need to create comprehensive end-to-end test suites from Functional Requirements Documents (FRDs) and live websit... |
| `playwright-test-healer` | sonnet | — | sí | Use this agent when you need to debug and fix failing Playwright tests |
| `qa-strategy-agent` | sonnet | — | sí | Use this agent when you need to produce a formal, client-facing Quality Strategy document (.md) for a project. The agent gathers project ... |
| `release-readiness-agent` | sonnet | — | — | Use this agent when you need a single go/no-go verdict for a release, aggregating existing QA signals (test execution, security, perform... |
| `sast-security-agent` | sonnet | `semgrep` | — | SAST agent wrapper built on Semgrep static analysis scanning. Delegates to the semgrep skill for implementation details. |
| `sca-dependency-scanner` | sonnet | — | — | Use this agent when you need Software Composition Analysis — known-vulnerable third-party dependencies, outdated packages and license ri... |
| `security-vulnerability-scanner` | opus | — | — | Use this agent when you need to perform static security analysis on code changes, particularly after commits are made or when reviewing p... |
| `test-coverage-analyzer` | sonnet | — | — | Use this agent when you need to interpret a code-coverage report in terms of actual risk rather than a single percentage — finding untest... |
| `test-data-generator` | sonnet | — | — | Use this agent when you need realistic synthetic test data for a schema, API payload or database table — including edge-case and boundar... |
| `traceability-matrix-agent` | sonnet | — | — | Use this agent when you need a requirements-to-test-case traceability matrix, surfacing both requirements with no test coverage and test... |
| `ui-test-automator` | sonnet | `e2e-automation-testing-patterns` | sí | Agent wrapper for UI test automation. Delegates to the e2e-automation-testing-patterns skill for implementation details. Supports any fra... |
| `ui-test-designer` | sonnet | `e2e-test-design` | — | Agent wrapper for UI test case design. Delegates to the e2e-test-design skill for implementation details. |
| `ui-test-executor-analyst` | sonnet | — | — | Use this agent when you need to execute UI automated tests, analyze test results, and generate comprehensive reports. This agent should b... |
| `unit-test-executor` | sonnet | — | — | Run unit tests in a given folder, generate the full report set (HTML, results-normalized.json, markdown failure analysis) and maintain tr... |
| `unit-test-generator` | sonnet | `unit-test-patterns` | — | Agent wrapper for unit test generation. Delegates to the unit-test-patterns skill for implementation details. Writes tests into the SUT's... |

## Cómo usar cualquiera de estos agentes

1. Copia la carpeta del agente (o al menos su `<nombre>.md` y, si existe, su `skills/`) a donde la necesites: `.claude/agents/` del proyecto (solo el `.md`) para uso local, o `~/.claude/agents/` para tenerlo disponible en todas tus sesiones de Claude Code.
2. Si la carpeta tiene `skills/<nombre>/`, cópiala también junto al agente — es la skill de la que depende; sin ella el agente queda incompleto.
3. Si el agente requiere MCP externo (ver columna o su propio `README.md`), configura ese servidor MCP en Claude Code antes de invocarlo (`claude mcp add ...`); si no lo configuras, el agente sigue funcionando pero sin esas herramientas concretas (navegación de browser, Jira, Appium).

## Cómo armar un equipo (flujos sugeridos)
Ningún agente de este catálogo depende en su definición de que otro haya corrido antes —
cada uno funciona de forma aislada — pero varios están diseñados para encadenarse por
convención de archivos (todos escriben y leen reportes bajo `<project>/reports/<date>/<área>/`
salvo que el proyecto anfitrión imponga otra convención). Estos son los equipos típicos; armá
el subconjunto que corresponda a la tarea, no hace falta invocarlos todos:

- **Feature nueva, de punta a punta**:
  `functional-requirements-miner` → (`api-test-case-designer` | `ui-test-designer` |
  `bdd-scenario-writer`) → `traceability-matrix-agent` → (`api-test-automation-agent` |
  `ui-test-automator` | `playwright-e2e-test-automator` | `appium-qa-automator`) →
  (`api-test-executor` | `ui-test-executor-analyst` | `unit-test-executor`) →
  `release-readiness-agent`.
- **Gate de release / regresión**:
  `change-impact-qa-analyzer` → `unit-test-executor` + `api-test-executor` +
  `ui-test-executor-analyst` → (`sast-security-agent` | `security-vulnerability-scanner`) +
  `sca-dependency-scanner` → `performance-test-agent` → `accessibility-audit-agent` →
  `flaky-test-detector` → `release-readiness-agent` (este último agrega todos los reportes
  anteriores en un único veredicto go/no-go).
- **Salud de una suite de tests ya existente** (sin feature nueva de por medio):
  `test-coverage-analyzer` → `mutation-testing-agent`, en paralelo con `flaky-test-detector`.
- **Tests Playwright que empiezan a fallar**: `playwright-test-healer`, y si la causa es un
  cambio de diseño intencional en vez de un bug, retomar con `playwright-e2e-test-designer`.
- **Cambio de API entre microservicios**: `contract-testing-agent` para el veredicto
  breaking/non-breaking, antes de tocar `change-impact-qa-analyzer`.
- **Feature con IA/LLM (RAG, agente, clasificador)**: `functional-requirements-miner` →
  `ai-output-qa-agent` → `release-readiness-agent`. No reemplaza a los agentes de
  diseño/ejecución de tests deterministas para el resto de la aplicación que rodea al modelo.
- **Cualquier etapa, si hace falta data de prueba**: `test-data-generator` alimenta a
  cualquiera de los agentes de diseño o ejecución de arriba.
- **Cualquier etapa, si se encuentra un bug**: `bug-report-agent`.
- **Al inicio de un proyecto**: `qa-strategy-agent` para dejar por escrito, antes de invocar
  nada más, qué combinación de estos agentes aplica al proyecto y por qué.

## Notas de conversión
- `tools:` se tradujo de su nomenclatura original a nombres de herramienta de Claude Code (`Read, Write, Edit, Grep, Glob, Bash, TodoWrite, Skill, AskUserQuestion, Task, WebFetch, WebSearch, mcp__playwright__*, mcp__atlassian__*, mcp__appium-mcp__*`).
- `model:` se normalizó a los alias de Claude Code: `sonnet` / `opus`.
- Solo se bundleó una skill cuando el cuerpo del agente la invoca explícitamente como su único mecanismo de trabajo (p. ej. "Delegates to the X skill"). `playwright-test-healer` cita `visual-regression-testing` solo para decir que **nunca** debe tocar esos tests (regla de exclusión, no dependencia); `ui-test-automator` sí la invoca de verdad (condicionalmente, vía la herramienta `Skill`) y por eso la lleva bundleada.
- Varios agentes fueron renombrados respecto a su nombre de origen para dar más identidad propia al catálogo: `api-test-automator` → `api-test-automation-agent`, `functional-requirements-extractor` → `functional-requirements-miner`, `git-impact-qa-analyzer` → `change-impact-qa-analyzer`, `qa-strategy-author` → `qa-strategy-agent`, `semgrep-security-scan-agent` → `sast-security-agent`.
- `spec-test-strategy` (y, antes, el resto de su kit de agentes de especificación) fue retirado del catálogo: dependía de artefactos (`01`/`03`/`04`/`06`) que ningún agente de este repo produce de forma aislada, por lo que no era usable fuera de ese kit completo.
- `sharepoint-documentation-creator` (renombrado primero a `wiki-owner-agent`) también fue retirado: era un agente meta demasiado nicho para un catálogo público — solo tenía sentido para documentar un workspace ya organizado como agentes+skills de QA (como este mismo repo), no para un usuario que se lo descargue buscando un agente de testing general.

## Ampliaciones posteriores al catálogo original
A partir de los 17 agentes iniciales (convertidos de un workspace propio), se fueron sumando
agentes nuevos escritos directamente para este repositorio, cubriendo áreas que el catálogo
original no tenía: performance, contract testing, accesibilidad, datos de prueba, detección de
flaky tests, gate de release, QA de funcionalidades con IA/LLM, análisis de dependencias (SCA),
análisis de cobertura por riesgo, escritura/revisión de Gherkin/BDD, mutation testing, reportes
de bugs y matrices de trazabilidad. Quedan listados en la tabla de arriba junto con el resto,
sin distinción — la única diferencia es que no vienen de una conversión, así que no tienen
notas de renombrado u origen en la sección anterior.

Un agente de **visual regression testing** quedó deliberadamente fuera de este catálogo: ya
existe, funciona y se mantiene en un repositorio propio separado.

## Pase de limpieza de agnosticismo
Cada agente (y su skill bundleada, si la tiene) fue revisado para quitar todo acoplamiento a una empresa, cliente, proyecto o framework de origen particular: nombres de cliente y dominios internos, un framework de automatización propietario de un cliente (detectado por un paquete Maven y helpers específicos), comandos de un orquestador concreto, y rutas/archivos que solo existían en el workspace de origen (config de proyecto, scripts de soporte, memoria persistente, tagging de regresión). En su lugar, cada agente sigue la convención del proyecto anfitrión si existe, o un valor por defecto razonable y explícito si no — de forma que funcionan igual de bien integrados en otro framework o invocados de forma aislada. El conocimiento técnico real (frameworks de testing genéricos, patrones de automatización, contratos de entregable, checklists de auto-verificación) se preservó intacto.
