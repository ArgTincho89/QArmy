**Español** | [English](README.en.md)

# test-data-generator

Genera datos de prueba sintéticos realistas para un schema, payload de API o tabla —
incluyendo los casos límite (boundary, formato, internacionalización, referenciales) que un
generador ingenuo de "valores plausibles" nunca produce — o anonimiza datos reales para que
dejen de ser un riesgo en un entorno de testing, preservando la forma estructural/estadística
que los hace útiles sin que el valor original sea recuperable.

Deja siempre explícito si lo que hizo fue generación desde cero o anonimización de datos
existentes: no son intercambiables, y tratar datos reales como "plantilla de generación" puede
filtrar valores reales tal cual a un entorno inferior.

## Cómo usarlo con Claude Code

Copia `test-data-generator.md` a `.claude/agents/` del proyecto, o a `~/.claude/agents/` para
tenerlo disponible en todas tus sesiones. Se invoca con el tool `Agent`/`Task`,
`subagent_type: "test-data-generator"`.

**Ejemplo — generación:**
```
Agent({
  subagent_type: "test-data-generator",
  prompt: "Generá 50 registros de prueba para este schema de usuario (pego el JSON Schema), incluyendo casos límite de formato y al menos 5 inválidos para testear validación."
})
```

**Ejemplo — anonimización:**
```
Agent({
  subagent_type: "test-data-generator",
  prompt: "Este CSV es un extracto real de clientes que alguien copió a /test-data/customers.csv. Anonimizalo preservando el formato y las relaciones entre customer_id y sus pedidos en orders.csv."
})
```

## Dependencias

Ninguna externa.
