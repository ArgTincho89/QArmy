**Español** | [English](README.en.md)

# accessibility-audit-agent

Audita una página, componente o flujo contra WCAG combinando lo que una herramienta automática
(axe-core, Lighthouse, Pa11y) puede verificar con lo que solo se detecta interactuando de
verdad: orden de foco por teclado, trampas de foco en widgets custom, y si un cambio de estado
sería anunciado por un lector de pantalla. Cada hallazgo queda etiquetado como `[automated]` o
`[manual: keyboard]` / `[manual: screen-reader-equivalent]` — nunca mezclados sin distinción,
porque un resultado verde de una herramienta automática cubre solo una parte de WCAG (~30-40%)
y no debería leerse como "la página es accesible".

## Cómo usarlo con Claude Code

Copia `accessibility-audit-agent.md` a `.claude/agents/` del proyecto, o a `~/.claude/agents/`
para tenerlo disponible en todas tus sesiones. Se invoca con el tool `Agent`/`Task`,
`subagent_type: "accessibility-audit-agent"`.

**Ejemplo:**
```
Agent({
  subagent_type: "accessibility-audit-agent",
  prompt: "Auditá el flujo de checkout en http://localhost:3000/checkout contra WCAG 2.1 AA. Prestá especial atención al modal de pago."
})
```

## Dependencias

Ninguna obligatoria. Si el proyecto tiene axe-core/Lighthouse/Pa11y configurado, el agente usa
esos resultados como base. Para el paso de navegación/inspección real de la página (foco por
teclado, snapshot de accesibilidad) necesita un MCP de browser (p. ej. `mcp__playwright__*`,
disponible en Claude Code vía `claude mcp add playwright ...`); sin él, el agente sigue
funcionando pero limitado al análisis estático del código fuente, y lo deja explícito en el
reporte.
