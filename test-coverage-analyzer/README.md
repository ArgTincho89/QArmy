**Español** | [English](README.en.md)

# test-coverage-analyzer

Interpreta un reporte de cobertura de código (lcov, Cobertura, JaCoCo, Istanbul/nyc,
coverage.py) en términos de riesgo, no de un único porcentaje a superar. Un proyecto con 85% de
cobertura puede tener su función más crítica en 0%, y uno con 60% puede tener cada camino
crítico completamente cubierto — el agregado no distingue entre esos dos casos.

Detecta dos fallas típicas que el número agregado esconde: **concentración de cobertura**
(mucho código de bajo riesgo bien testeado tapa poco código de alto riesgo sin testear) y
**código ejecutado pero no verificado** (un test que llama a una función sin aserciones
significativas marca cada línea como "cubierta" sin validar nada). Para esto último, lee los
tests reales en vez de confiar solo en lo que reporta la herramienta de cobertura.

## Cómo usarlo con Claude Code

Copia `test-coverage-analyzer.md` a `.claude/agents/` del proyecto, o a `~/.claude/agents/`
para tenerlo disponible en todas tus sesiones. Se invoca con el tool `Agent`/`Task`,
`subagent_type: "test-coverage-analyzer"`.

**Ejemplo:**
```
Agent({
  subagent_type: "test-coverage-analyzer",
  prompt: "El proyecto en C:/dev/myapp está al 82% de cobertura global pero seguimos teniendo bugs en producción en el módulo de pricing. Analizá el reporte de cobertura y decime dónde está el riesgo real."
})
```

## Dependencias

Ninguna obligatoria. Usa la herramienta de cobertura ya configurada en el proyecto si existe
(corriéndola vía `Bash` si hace falta generar el reporte); si no hay ninguna, lo deja explícito
y puede limitarse a un análisis estático de riesgo sobre el código fuente. Para confirmar si una
cobertura alta es "real", puede recomendar seguir con `mutation-testing-agent`.
