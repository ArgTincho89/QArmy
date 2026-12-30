**Español** | [English](README.en.md)

# api-test-case-designer

Diseña el catálogo de casos de prueba para una API REST a partir del código fuente (no de
una spec abstracta): analiza endpoints, schemas y lógica de negocio recién creados o
modificados, cubre sistemáticamente escenarios positivos, negativos y de borde (incluyendo
seguridad e idempotencia), y anota cada caso con su trazabilidad real a commit/archivo/línea.

La pieza clave de este agente es el contrato `Regression pack` (`LOW/MEDIUM/HIGH/BLOCKED`):
cada caso lo lleva de forma obligatoria, y es lo que `api-test-automation-agent` (u otro agente de
automatización) transcribe literalmente al tag de la suite generada — así la decisión de qué
entra en cada paquete de regresión la toma quien diseña el caso, no quien lo automatiza por
inferencia.

Toda la metodología de diseño (familias de cobertura, formato de cada caso, plantilla de
salida, checklist de auto-verificación) vive en la skill bundleada
`skills/api-test-design/`, que viaja junto con el agente.

## Cómo usarlo con Claude Code

1. Copia la carpeta completa (`.md` + `skills/`) a `.claude/agents/` del proyecto o a
   `~/.claude/agents/` para uso global.
2. Invocalo con la carpeta del código fuente a analizar y el rango de commits o los archivos
   que cambiaron — sin eso no puede construir la trazabilidad.

Sin dependencias de MCP externo.
