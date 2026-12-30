**Español** | [English](README.en.md)

# api-test-executor

Ejecuta una suite de tests de API ya existente (detecta sola si es pytest, Playwright,
Newman/Postman, Vitest/Jest o JUnit/RestAssured) y convierte la salida cruda del runner en
algo que un humano realmente puede abrir y usar: un reporte HTML autocontenido, un JSON de
resultados normalizado, y — lo que de verdad aporta valor sobre un script — un documento de
análisis que clasifica cada fallo como defecto de mantenimiento del test, bug real de la
aplicación, o caso que necesita investigación, con la evidencia de por qué.

No automatiza tests nuevos — eso es trabajo de `api-test-automation-agent`, que es quien
produce la suite que este agente luego detecta y ejecuta — solo ejecuta y analiza lo que ya
existe. Tiene un gate de verificación explícito antes de reportar éxito: si el reporte HTML
no existe o pesa menos de 5KB, no termina.

## Cómo usarlo con Claude Code

1. Copia `api-test-executor.md` a `.claude/agents/` del proyecto o a `~/.claude/agents/`.
2. Invocalo con la carpeta del proyecto, el entorno contra el que correr (`local`/`staging`/
   etc.) y el alcance (feature/pack) si aplica. Nunca inventa URLs base ni credenciales — si
   falta una variable, se detiene y la nombra en vez de correr la suite igual.

Sin dependencias de MCP externo.
