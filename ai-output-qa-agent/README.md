**Español** | [English](README.en.md)

# ai-output-qa-agent

Hace QA de features construidas sobre un LLM/GenAI (RAG, agentes, resumidores, clasificadores
basados en prompt): diseña casos de groundedness/alucinación, un golden dataset, prompts
adversariales/red-team, y evalúa outputs reales contra propiedades esperadas — no contra un
string exacto. Es QA para salida probabilística y no determinística: deja explícito que esto
requiere métodos distintos a los del diseño de tests determinísticos, y no reemplaza a
`api-test-case-designer` ni `ui-test-designer` para el resto de la aplicación que rodea al
modelo.

Cubre groundedness, fidelidad a instrucciones, consistencia ante paráfrasis, robustez ante
inyección de prompt/jailbreak, límites de seguridad/política (en ambas direcciones: que
rechace lo que debe y no sobre-rechace lo benigno), y diseño de monitoreo de drift para
producción.

## Cómo usarlo con Claude Code

Copia `ai-output-qa-agent.md` a `.claude/agents/` del proyecto, o a `~/.claude/agents/` para
tenerlo disponible en todas tus sesiones. Se invoca con el tool `Agent`/`Task`,
`subagent_type: "ai-output-qa-agent"`.

**Ejemplo:**
```
Agent({
  subagent_type: "ai-output-qa-agent",
  prompt: "Tenemos un chatbot de soporte con RAG sobre nuestra documentación. Diseñame un golden dataset de groundedness y un set de prompts adversariales para detectar prompt injection desde documentos recuperados."
})
```

## Dependencias

Ninguna externa. `WebFetch` se usa solo si hace falta consultar documentación pública (p. ej.
un benchmark o taxonomía de ataques conocida) para enriquecer el diseño de casos.
