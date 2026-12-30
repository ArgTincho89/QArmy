**Español** | [English](README.en.md)

# ui-test-executor-analyst

Ejecuta una suite de tests de UI ya escrita (Playwright, Cypress o Selenium/JUnit — detecta el framework por evidencia, nunca por defecto), y produce el paquete completo de evidencia de la corrida: resultados crudos del runner, un JSON normalizado (framework-agnóstico), un reporte HTML autocontenido con un esqueleto fijo y verificable, y un documento markdown de análisis de fallas con clasificación (mantenimiento de test / bug de aplicación / infraestructura) y un paquete de contexto para self-healing.

No diseña ni automatiza tests — asume que ya existen. Para generarlos, usá `ui-test-automator` (framework-agnóstico) o `playwright-e2e-test-automator` (Playwright específico).

## Por qué el reporte HTML es confiable

El agente no "inventa" un HTML distinto cada vez: siempre parte del mismo esqueleto fijo (incluido en `ui-test-executor-analyst.md`, Fase 3) con placeholders `__TOKEN__` explícitos, y la Fase 5 verifica mecánicamente que ninguno haya quedado sin reemplazar antes de reportar éxito. Esto es deliberado: un reporte a medio generar es peor que no tener reporte, porque a simple vista parece uno real.

## Cómo usarlo con Claude Code

Copiá `ui-test-executor-analyst.md` a `.claude/agents/` del proyecto, o a `~/.claude/agents/` para tenerlo disponible globalmente. Claude Code lo detecta como subagente invocable (`subagent_type: "ui-test-executor-analyst"`). No requiere ningún servidor MCP externo — corre el framework de test por línea de comandos (`Bash`) y escribe los artefactos de reporte directamente.
