**Español** | [English](README.en.md)

# change-impact-qa-analyzer

Toma el rango de commits de una release (o los últimos 20 si no hay tag/rama de release
detectable), traza cada cambio a su radio de impacto real y propone casos de prueba concretos,
organizados por TIPO (Unit, Integration UI/API, Regression UI/API, Accessibility, Security,
Performance) en vez de por commit — así un equipo de QA puede repartir el trabajo por
especialidad directamente desde el reporte. Cada test case lleva trazabilidad completa: hash de
commit, Change ID y archivo:línea exactos.

Útil al cierre de un sprint o antes de una release, para decidir qué probar primero según el
riesgo real de cada cambio (crítico > alto > medio > bajo), no por orden de commit.

## Cómo usarlo con Claude Code

Copia `change-impact-qa-analyzer.md` a `.claude/agents/` del proyecto donde quieras usarlo, o a
`~/.claude/agents/` para tenerlo disponible en todas tus sesiones. Se invoca con el tool
`Agent`/`Task`, `subagent_type: "change-impact-qa-analyzer"`, indicando el repositorio y
opcionalmente el tag/rango de release a analizar.

**Ejemplo de invocación:**
```
Agent({
  subagent_type: "change-impact-qa-analyzer",
  prompt: "Analizá el impacto QA del release v2.4.0 en C:/dev/myapp — repo en esa ruta, tag v2.4.0 ya creado sobre main. Si no hay tag, analizá los últimos 20 commits de main."
})
```
Sin repositorio ni rango explícitos, el agente analiza los últimos 20 commits de la rama actual
del repo que le indiques.

## Dependencias

Ninguna externa — solo `git` disponible en el entorno donde corre Claude Code.
