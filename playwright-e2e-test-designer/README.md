**Español** | [English](README.en.md)

# playwright-e2e-test-designer

Diseña una suite E2E nueva combinando un documento de requerimientos funcionales (FRD) con **exploración en vivo del sitio real** — navega la aplicación, mapea páginas/flujos/roles, y funda cada test case en selectores y comportamiento reales observados, no adivinados. Produce su propio formato Markdown (`Suite_Name`/`ID`/`TC_Name`/Traceability Matrix).

## Por qué existe aparte de `ui-test-designer`

- **`playwright-e2e-test-designer`** (este agente): el valor central es la exploración en vivo — necesita un FRD **y** una instancia alcanzable de la aplicación. Sin sitio real que navegar, no puede cumplir su propósito (no sustituye la exploración por selectores inventados).
- **`ui-test-designer`**: diseña casos de prueba a partir de un documento de requerimientos/criterios de aceptación, sin necesitar una instancia viva de la aplicación.

## Cómo usarlo con Claude Code

Copiá `playwright-e2e-test-designer.md` a `.claude/agents/` del proyecto, o a `~/.claude/agents/` para tenerlo disponible globalmente. Claude Code lo detecta como subagente invocable (`subagent_type: "playwright-e2e-test-designer"`).

## Requiere MCP externo (no opcional para este agente)

A diferencia de otros agentes de este catálogo donde Playwright MCP es un apoyo secundario, acá es **imprescindible**: sin `mcp__playwright__browser_navigate`, `browser_snapshot`, `browser_click`, `browser_type`, `browser_hover`, `browser_wait_for`, `browser_take_screenshot`, `browser_console_messages`, `browser_network_requests`, `browser_find` y `browser_close` configurados (servidor `playwright`), el agente no puede explorar el sitio y por lo tanto no puede hacer su trabajo — como mucho podría diseñar casos a ciegas a partir del FRD, que es exactamente lo que este agente existe para evitar.
