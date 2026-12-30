**Español** | [English](README.en.md)

# release-readiness-agent

Agrega las señales de QA que ya existen para una release (ejecución de tests, seguridad,
performance, accesibilidad, impacto de cambios, flaky tests) en un único veredicto GO / GO WITH
CONDITIONS / NO-GO, con cada ítem bloqueante trazado a un reporte y hallazgo concreto. No vuelve
a correr nada ni re-analiza código: su valor es la síntesis bajo presión, para que nadie tenga
que abrir y cruzar cinco reportes a mano en la última hora antes de un release.

Un reporte que no existe para una categoría se marca explícitamente como `MISSING`, nunca como
un pase implícito — la ausencia de un reporte de seguridad no es evidencia de que no hay
vulnerabilidades, es evidencia de que nadie lo chequeó.

Pensado para encadenarse después de los demás agentes de este catálogo
(`unit-test-executor`, `security-vulnerability-scanner` / `sast-security-agent`,
`performance-test-agent`, `accessibility-audit-agent`, `change-impact-qa-analyzer`,
`flaky-test-detector`), leyendo sus reportes ya generados.

## Cómo usarlo con Claude Code

Copia `release-readiness-agent.md` a `.claude/agents/` del proyecto, o a `~/.claude/agents/`
para tenerlo disponible en todas tus sesiones. Se invoca con el tool `Agent`/`Task`,
`subagent_type: "release-readiness-agent"`.

**Ejemplo:**
```
Agent({
  subagent_type: "release-readiness-agent",
  prompt: "Dame el veredicto de release para v2.4.0 en C:/dev/myapp. Los reportes de hoy están en reports/2026-12-29/."
})
```

## Dependencias

Ninguna externa — lee los artefactos que los demás agentes de QA (o el pipeline de CI/CD del
proyecto) ya hayan dejado en la carpeta de reportes convenida.
