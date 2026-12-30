**Español** | [English](README.en.md)

# qa-strategy-agent

Redacta un documento formal de Quality Strategy (.md) para presentarle a un cliente: tipos de
prueba propuestos, herramientas recomendadas y escenarios representativos, todo justificado por
riesgo y alcance real del proyecto — no una plantilla exhaustiva por defecto. Primero junta
contexto del proyecto y la fuente de documentación (Jira, Confluence, Swagger, requisitos), los
analiza, y recién después escribe la propuesta de 13 secciones (resumen ejecutivo, análisis de
riesgos, herramientas, escenarios, automatización/CI-CD, métricas, roadmap, supuestos abiertos).

No asume un stack ni un equipo fijo: recomienda del set estándar de la industria según lo que el
proyecto ya use, y escribe el documento final en el idioma que pida el cliente.

## Cómo usarlo con Claude Code

Copia `qa-strategy-agent.md` a `.claude/agents/` del proyecto donde quieras usarlo, o a `~/.claude/agents/` para tenerlo disponible globalmente en todas tus sesiones. Claude Code lo detecta automáticamente como subagente invocable (por ejemplo con el tool `Agent`/`Task`, `subagent_type: "qa-strategy-agent"`).

**Requiere MCP externo:** este agente usa herramientas de los siguientes servidores MCP, que deben estar configurados en Claude Code (`claude mcp add ...`) para que el agente pueda usarlas:

- `mcp__atlassian__jira_get_issue`
- `mcp__atlassian__jira_search`
- `mcp__atlassian__getJiraIssue`

Servidor(es) esperado(s): `atlassian`. Sin ese MCP configurado, el agente funciona igual pero sin esas herramientas.

**Ninguna fuente de documentación formal es obligatoria.** Si no tenés Jira, Confluence ni ningún
doc escrito, el agente redacta igual la estrategia solo con el contexto que le des verbalmente —
el MCP de Jira es una ayuda opcional cuando la fuente de documentación es, específicamente, Jira.
