**Español** | [English](README.en.md)

# bug-report-agent

Convierte una observación cruda de un bug (de testing exploratorio, un test que falla, un
reporte de usuario, un stack trace) en un reporte de bug accionable: repro mínimo y verificado,
severidad y prioridad separadas (con su justificación cada una), evidencia textual exacta, y
chequeo de duplicados contra el tracker del proyecto si hay uno accesible. No reemplaza el
trabajo de reproducir el bug — lo toma como último paso, exigiendo que el repro ya esté reducido
a su forma mínima confiable antes de escribir el reporte.

Distingue explícitamente severidad (qué tan grave es el impacto) de prioridad (qué tan urgente
es arreglarlo) — son ejes distintos y confundirlos es uno de los errores más comunes al
clasificar bugs.

## Cómo usarlo con Claude Code

Copia `bug-report-agent.md` a `.claude/agents/` del proyecto, o a `~/.claude/agents/` para
tenerlo disponible en todas tus sesiones. Se invoca con el tool `Agent`/`Task`,
`subagent_type: "bug-report-agent"`.

**Ejemplo:**
```
Agent({
  subagent_type: "bug-report-agent",
  prompt: "Encontré que el checkout tira 500 si el cupón tiene espacios al final. Acá está el stack trace (lo pego). Armame el reporte de bug con repro mínimo, severidad y prioridad."
})
```

## Dependencias

Ninguna obligatoria. Para el chequeo de duplicados usa el MCP de tracker que esté configurado
en el entorno (p. ej. `mcp__atlassian__*` para Jira, o la API de GitHub Issues vía `Bash`/`gh`);
sin ninguno configurado, el agente igual arma el reporte y lo deja como archivo.
