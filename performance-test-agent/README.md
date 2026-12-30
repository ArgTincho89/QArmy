**Español** | [English](README.en.md)

# performance-test-agent

Diseña planes de pruebas de performance (carga, estrés, spike, soak, escalabilidad) con
objetivos numéricos explícitos por percentil, o analiza resultados ya generados por una
herramienta de carga (k6, JMeter, Gatling, Locust) y emite un veredicto PASS / PASS WITH
DEGRADATION / FAIL contra esos objetivos. No ejecuta la herramienta de carga por sí mismo:
diseña el plan y/o interpreta resultados que ya existen.

El principio central es que no hay veredicto sin objetivo: nunca reporta solo un promedio ni
emite PASS/FAIL sin el número contra el que se mide, y siempre distingue p50/p95/p99 en vez de
una única cifra de latencia.

## Cómo usarlo con Claude Code

Copia `performance-test-agent.md` a `.claude/agents/` del proyecto, o a `~/.claude/agents/`
para tenerlo disponible en todas tus sesiones. Se invoca con el tool `Agent`/`Task`,
`subagent_type: "performance-test-agent"`.

**Ejemplo — diseño de plan:**
```
Agent({
  subagent_type: "performance-test-agent",
  prompt: "Diseñá un plan de carga para el endpoint POST /checkout. Es un flujo de pago, tráfico esperado 200 req/s en pico."
})
```

**Ejemplo — análisis de resultados:**
```
Agent({
  subagent_type: "performance-test-agent",
  prompt: "Acá está el resumen de k6 de la corrida de anoche contra /checkout (pego el output). Objetivo: p95 < 800ms, error rate < 0.5%. Decime si pasa."
})
```

## Dependencias

Ninguna externa. Si el proyecto ya usa una herramienta de carga concreta (scripts `.js` de k6,
planes `.jmx` de JMeter, simulaciones `.scala` de Gatling, `locustfile.py`), el agente detecta
y sigue esa convención; si no hay ninguna, propone k6 por defecto y lo deja explícito.
