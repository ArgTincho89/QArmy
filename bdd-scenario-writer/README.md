**Español** | [English](README.en.md)

# bdd-scenario-writer

Convierte un requisito, user story o criterios de aceptación en escenarios Gherkin
(Given/When/Then) bien formados, para usar con Cucumber, SpecFlow, Behave o cualquier tool
basada en Gherkin — y revisa archivos `.feature` existentes contra los anti-patrones típicos
que hacen que una suite BDD termine siendo lenta, frágil o inútil como documentación viva
(steps imperativos atados a la UI, escenarios que prueban dos cosas a la vez, `Then` débiles que
no verifican nada de negocio, escenarios duplicados que deberían ser un `Scenario Outline`, etc).

El criterio central: un escenario técnicamente válido pero ilegible para alguien no técnico ya
falló el propósito real de BDD.

## Cómo usarlo con Claude Code

Copia `bdd-scenario-writer.md` a `.claude/agents/` del proyecto, o a `~/.claude/agents/` para
tenerlo disponible en todas tus sesiones. Se invoca con el tool `Agent`/`Task`,
`subagent_type: "bdd-scenario-writer"`.

**Ejemplo — escribir escenarios:**
```
Agent({
  subagent_type: "bdd-scenario-writer",
  prompt: "Escribí los escenarios Gherkin para este criterio de aceptación: 'Como cliente quiero aplicar un cupón de descuento en el checkout, que no sea válido si está vencido o ya fue usado.'"
})
```

**Ejemplo — revisar un .feature existente:**
```
Agent({
  subagent_type: "bdd-scenario-writer",
  prompt: "Revisá features/checkout.feature en C:/dev/myapp contra anti-patrones de Gherkin y corregilo directamente."
})
```

## Dependencias

Ninguna externa.
