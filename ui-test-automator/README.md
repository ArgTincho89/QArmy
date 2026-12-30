**Español** | [English](README.en.md)

# ui-test-automator

Convierte un documento de diseño de casos de prueba de UI (uno con IDs de test estables, p.ej. `UI-TC-001`) en una suite E2E ejecutable y mantenible, aplicando Page Object Model. Framework-agnóstico: detecta el stack del proyecto (Playwright, Cypress, Selenium Java/Python/C#, WebDriverIO) y automatiza en consecuencia. Solo Playwright/TypeScript trae una plantilla de código lista para usar (`skills/e2e-automation-testing-patterns/typescript_project_pattern/`); para el resto aplica los mismos principios de Page Object sin scaffold pre-armado, y lo dice explícitamente antes de generar código.

## Cuándo usar este agente (y no `playwright-e2e-test-automator`)

Usá `ui-test-automator` cuando ya tenés un **documento de diseño de test cases** con un esquema de ID estable (`UI-TC-###`) — típicamente producido por un diseñador de casos de prueba — y querés automatizarlo tal cual, con trazabilidad 1:1 entre caso diseñado y test generado, en cualquiera de los frameworks soportados.

Usá en cambio `playwright-e2e-test-automator` cuando partís de una **suite de test ya redactada en Markdown con su propia estructura** (`Suite_Name`/`TC_Name`, no `UI-TC-###`) que querés preservar literalmente al convertirla a Playwright, en vez de re-derivar casos desde un documento de diseño distinto.

## Qué incluye esta carpeta

- `ui-test-automator.md` — definición del agente.
- `skills/e2e-automation-testing-patterns/` — patrones de Page Object por framework, selección de stack, tagging de regression pack, contrato de entregable.
- `skills/visual-regression-testing/` — invocada condicionalmente cuando el diseño incluye casos de regresión visual; está empaquetada aquí dentro a propósito para que este agente funcione aislado, sin depender de que exista otra carpeta.

## Cómo usarlo con Claude Code

Copiá la carpeta completa (el `.md` y ambas subcarpetas de `skills/`) a `.claude/agents/` del proyecto, o a `~/.claude/agents/` para tenerlo disponible globalmente. Claude Code lo detecta como subagente invocable (`subagent_type: "ui-test-automator"`).

## Requiere MCP externo (opcional)

Usa herramientas de navegador de Playwright (`mcp__playwright__browser_*`: navigate, snapshot, evaluate, console_messages, network_requests, generate_locator, find) solo para confirmar un locator o capturar el DOM real cuando hace falta — no para ejecutar tests, por eso no incluye tools de interacción (click, type, etc.), que son responsabilidad del test generado, no del agente. Servidor esperado: `playwright` (superficie de **navegación**, no la de test-runner). Sin ese MCP configurado, el agente sigue funcionando: simplemente no puede inspeccionar una instancia viva de la aplicación.
