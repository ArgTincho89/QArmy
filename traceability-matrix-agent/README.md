**Español** | [English](README.en.md)

# traceability-matrix-agent

Construye una matriz de trazabilidad requisitos↔casos de prueba, y reporta gaps en ambas
direcciones: requisitos sin ningún test que los verifique (el gap obvio) y tests que no trazan
a ningún requisito (el gap que nadie chequea por defecto, y que puede ser un requisito no
documentado, un test obsoleto, o un test redundante con otro). Una matriz que solo mira la
primera dirección puede parecer exhaustiva mientras testea cosas que nadie pidió y se salta
cosas que todos daban por cubiertas.

Pensado para combinarse con el resto del catálogo: usa la salida de `functional-requirements-
miner` como fuente de requisitos si existe, y la de `api-test-case-designer` / `ui-test-
designer` (o cualquier diseño de test con trazabilidad explícita) como fuente de casos de
prueba, en vez de re-derivar todo desde cero.

## Cómo usarlo con Claude Code

Copia `traceability-matrix-agent.md` a `.claude/agents/` del proyecto, o a `~/.claude/agents/`
para tenerlo disponible en todas tus sesiones. Se invoca con el tool `Agent`/`Task`,
`subagent_type: "traceability-matrix-agent"`.

**Ejemplo:**
```
Agent({
  subagent_type: "traceability-matrix-agent",
  prompt: "Armá la matriz de trazabilidad entre el FRD de checkout (en docs/checkout-frd.md) y el diseño de test cases en reports/2026-12-20/ui-tests/ para el proyecto en C:/dev/myapp."
})
```

## Dependencias

Ninguna externa.
