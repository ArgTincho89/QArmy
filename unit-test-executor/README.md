**Español** | [English](README.en.md)

# unit-test-executor

Ejecuta una suite de unit tests ya existente (pytest, unittest, Jest, Mocha, Vitest, JUnit) y
genera el mismo contrato de cuatro artefactos que el resto de los agentes "executor" del
catálogo:

1. **Resultados crudos** del runner nativo (`raw/unit-results.json` o el XML equivalente).
2. **`results-normalized.json`** — resultados traducidos a una forma única (estado, duración,
   resultado por test) independiente del framework.
3. **Reporte HTML autocontenido** (`01_unit_tests_execution_report.html`) — abrible sin
   ninguna dependencia externa.
4. **Documento de análisis en Markdown** (`01_unit_tests_execution_analysis.md`) — clasifica
   cada falla (mantenimiento vs. defecto real) e incluye la matriz de trazabilidad.

Lo que lo distingue del resto: cruza cada test ejecutado contra `TEST_SUMMARY.md` (si existe,
normalmente escrito por `unit-test-generator` junto a los tests que genera en este catálogo)
para detectar tests documentados que nunca se ejecutaron y tests que se ejecutan pero no están
documentados — la trazabilidad es el entregable central de esta capa, no un extra.

Incluye una sección de pitfalls de build tools genuinamente útil (JDK pineado vs. shell por
defecto, working directory que no persiste entre invocaciones de proceso, merge de reportes
XML de corridas separadas) — conocimiento de haber tropezado con esto de verdad, no teoría.

## Cómo usarlo con Claude Code

1. Copia `unit-test-executor.md` a `.claude/agents/` del proyecto o a `~/.claude/agents/`.
2. Invocalo con la carpeta de tests a ejecutar (normalmente dentro del propio repositorio del
   sistema bajo prueba, no de un proyecto de QA aparte) y, si aplica, el pack de regresión a
   filtrar.

Sin dependencias de MCP externo.
