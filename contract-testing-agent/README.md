**Español** | [English](README.en.md)

# contract-testing-agent

Diseña y revisa contract tests entre servicios (consumer-driven, estilo Pact / Spring Cloud
Contract / JSON Schema), y juzga si un cambio de API es "breaking" o no para los consumidores
reales — la pregunta que un test de integración responde lento (hay que levantar ambos
servicios) y que un test unitario no responde nunca (nunca cruza el límite entre servicios).

No reemplaza los tests E2E para los flujos críticos, pero sí reemplaza la parte de "¿rompí a
alguien con este cambio de API?" que hoy muchos equipos resuelven desplegando y viendo qué
rompe.

## Cómo usarlo con Claude Code

Copia `contract-testing-agent.md` a `.claude/agents/` del proyecto, o a `~/.claude/agents/`
para tenerlo disponible en todas tus sesiones. Se invoca con el tool `Agent`/`Task`,
`subagent_type: "contract-testing-agent"`.

**Ejemplo — análisis de breaking change:**
```
Agent({
  subagent_type: "contract-testing-agent",
  prompt: "El equipo de Orders va a cambiar el campo status de string a enum numérico en GET /orders/{id}. ¿Esto rompe a los consumidores? Billing y Shipping lo consumen."
})
```

**Ejemplo — diseño de contrato:**
```
Agent({
  subagent_type: "contract-testing-agent",
  prompt: "Diseñá el contrato consumer-driven entre el servicio Billing (consumer) y Orders (provider) para el endpoint GET /orders/{id}, basado en cómo Billing usa esa respuesta."
})
```

## Dependencias

Ninguna externa. Si el proyecto ya usa una herramienta de contract testing (Pact, Spring Cloud
Contract, etc.), el agente sigue esa convención; si no hay ninguna, recomienda una según el
stack y el tamaño del equipo, dejándolo explícito.
