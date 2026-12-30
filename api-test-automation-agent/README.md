**Español** | [English](README.en.md)

# api-test-automation-agent

Convierte un documento de diseño de casos de prueba de API (una tabla de TCs, con o sin
contexto adicional de contrato/autenticación) en una suite ejecutable de verdad: detecta o
elige el framework del proyecto (pytest/requests, Jest/Mocha con axios/supertest, Newman o
RestAssured), nunca hardcodea configuración, etiqueta cada test con su nivel de regression
pack, y deja todo registrado y documentado para que cualquiera lo corra con un solo comando.

No diseña casos de prueba — eso es trabajo de `api-test-case-designer` — y no los ejecuta
una vez escritos, solo los deja listos en disco. Toda la lógica de implementación (layout de
carpetas, patrón service-object, manejo de secretos, tagging, contrato "runnable by anyone")
vive en la skill bundleada `skills/api-automation-testing-patterns/`, que el agente sigue al
pie de la letra en vez de reinventar reglas en el prompt.

## Cómo usarlo con Claude Code

1. Copia la carpeta completa (`api-test-automation-agent.md` + `skills/`) a `.claude/agents/` del
   proyecto, o a `~/.claude/agents/` para tenerlo disponible en todas tus sesiones. La skill
   tiene que viajar junto con el `.md` — sin ella el agente queda sin su única fuente de
   verdad de implementación.
2. Invocalo pasándole el documento de diseño de los casos de prueba y la carpeta del
   proyecto donde debe escribir la suite.

Sin dependencias de MCP externo — usa únicamente herramientas estándar (lectura/escritura de
archivos, shell, skill).
