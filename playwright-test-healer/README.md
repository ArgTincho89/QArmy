**Español** | [English](README.en.md)

# playwright-test-healer

Diagnostica y repara tests de Playwright que fallan: corre la suite, depura cada falla contra evidencia real (DOM/consola/red), identifica la causa raíz, y aplica el fix más robusto y mantenible — nunca una corrección adivinada a partir del nombre del test. Nunca "sana" un test de regresión visual (eso requiere revisión humana de las imágenes de diff); en su lugar lo reporta como tal. Produce un log de healing con el antes/después y el motivo de cada cambio, y un checklist de auto-verificación antes de dar el trabajo por terminado.

Para el mismo trabajo sobre una suite de Selenium, usá `selenium-test-healer`.

## Requiere MCP externo (no opcional — superficie de test-runner, no de navegación)

A diferencia de sus hermanos `playwright-e2e-test-*` y `ui-test-automator` (que solo necesitan la superficie de **navegación** `browser_*` como apoyo opcional), este agente depende de la superficie de **test-runner** de Playwright MCP para ejecutar y depurar la suite:

- `mcp__playwright__test_run` — ejecuta los tests e identifica cuáles fallan
- `mcp__playwright__test_debug` — pausa un test fallido para inspeccionarlo paso a paso
- `mcp__playwright__test_list` — enumera los tests disponibles

Más un subconjunto de navegación/inspección para investigar la causa raíz una vez pausado:

- `mcp__playwright__browser_snapshot`, `browser_console_messages`, `browser_network_requests`, `browser_generate_locator`, `browser_evaluate`

Servidor esperado: `playwright`, **con soporte de test-runner habilitado** (no alcanza con una instalación que solo exponga navegación). Sin esas herramientas de test-runner configuradas, el agente no puede ejecutar ni depurar nada — no es un apoyo opcional, es su mecanismo de trabajo.

## Cómo usarlo con Claude Code

Copiá `playwright-test-healer.md` a `.claude/agents/` del proyecto, o a `~/.claude/agents/` para tenerlo disponible globalmente. Claude Code lo detecta como subagente invocable (`subagent_type: "playwright-test-healer"`).
