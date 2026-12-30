**Español** | [English](README.en.md)

# appium-qa-automator

Convierte casos de prueba manuales escritos en Markdown en tests Appium automatizados para
Android e iOS, siguiendo el patrón Screen Object Model. Su diferencial frente a simplemente
"generar código a partir de la prosa del test case" es que **navega de verdad la aplicación
a través de Appium MCP para verificar cada locator antes de escribirlo en el test** — prioriza
accessibility ID, luego resource-id / iOS predicate, y XPath solo como último recurso.

Resuelve su configuración (package/bundle ID, dispositivo, URL del servidor Appium) buscando
`agent_config.json` o la convención equivalente que ya tenga el proyecto; si no existe
ninguna, pregunta los valores faltantes y ofrece crear uno — nunca asume ese nombre de
archivo como única fuente posible.

## Cómo usarlo con Claude Code

1. Copia la carpeta completa (`.md` + `skills/`) a `.claude/agents/` del proyecto o a
   `~/.claude/agents/`.
2. Invocalo con la carpeta del proyecto y el archivo `.md` de casos de prueba a automatizar.

**Requiere MCP externo — esto no es opcional para este agente.** A diferencia de otros
agentes del catálogo donde el MCP es un complemento, acá es el mecanismo central: sin un
servidor `appium-mcp` configurado (`claude mcp add ...`) exponiendo las herramientas
`mcp__appium-mcp__*`, el agente no puede verificar los locators contra la aplicación real y
queda reducido a generar código sin la garantía que lo distingue.

**El MCP conectado no alcanza por sí solo.** Además del servidor `appium-mcp`, necesitás un
**servidor Appium real corriendo** (`appium` en su propio proceso) con un emulador/simulador
o dispositivo físico ya levantado y con la app instalada — el MCP es el canal de control, no
reemplaza esa infraestructura. Si el servidor Appium no está arriba o no hay dispositivo
disponible, el agente lo va a reportar explícitamente en vez de generar tests sin locators
verificados.
