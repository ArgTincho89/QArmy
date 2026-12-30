**Español** | [English](README.en.md)

# playwright-e2e-test-automator

Convierte una suite de test **ya redactada en Markdown**, con su propia estructura (`Suite_Name` / `ID` / `TC_Name` / Preconditions / Steps / Postconditions / Traceability Matrix), en código Playwright/TypeScript ejecutable — preservando esa estructura de documento byte a byte, sin re-derivarla a otro esquema de IDs.

## Por qué existe aparte de `ui-test-automator`

No es un duplicado accidental: resuelve un problema de entrada distinto.

- **`playwright-e2e-test-automator`** (este agente): el punto de partida es un documento Markdown que **ya tiene su propia convención** (`Suite_Name`/`TC_Name`) y que no se puede tocar — el documento es la fuente de verdad y hay que preservarlo literal.
- **`ui-test-automator`**: el punto de partida es un documento de diseño de test cases con un esquema de ID estable y genérico (`UI-TC-###`), y el framework de destino no está fijo a Playwright (detecta el stack del proyecto).

Si tenés ambos documentos de entrada disponibles para el mismo proyecto, elegí según cuál sea la fuente de verdad real; no se complementan ni se encadenan entre sí.

## Si el Markdown de entrada no tiene el formato esperado

El agente valida la estructura (`Suite_Name`/`ID`/`TC_Name`/Preconditions/Steps/Postconditions)
en el primer paso de su workflow. Si falta alguno de esos campos, no inventa el contenido que
falta: lo reporta como un gap de entrada y pide el campo faltante o una aclaración antes de
generar código — nunca asume un valor por defecto para un ID o un nombre de suite ausente.

## Cómo usarlo con Claude Code

Copiá `playwright-e2e-test-automator.md` a `.claude/agents/` del proyecto, o a `~/.claude/agents/` para tenerlo disponible globalmente. Claude Code lo detecta como subagente invocable (`subagent_type: "playwright-e2e-test-automator"`).

## Requiere MCP externo (opcional)

Usa herramientas de **navegación** de Playwright (`mcp__playwright__browser_*`: navigate, click, type, snapshot, evaluate, network_requests, etc.) para confirmar un locator o inspeccionar el DOM real cuando hace falta — no para ejecutar la suite generada. Servidor esperado: `playwright`. Sin ese MCP configurado, el agente sigue funcionando: solo pierde la capacidad de inspeccionar una instancia viva de la aplicación.
