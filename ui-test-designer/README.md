**Español** | [English](README.en.md)

# ui-test-designer

Agente independiente, listo para usarse aislado con Claude Code o incorporarse a cualquier framework de QA.

## Qué hace

Ver `description` en `ui-test-designer.md` (primer párrafo del frontmatter) para el detalle completo.

## Cómo usarlo con Claude Code

Copia `ui-test-designer.md` a `.claude/agents/` del proyecto donde quieras usarlo, o a `~/.claude/agents/` para tenerlo disponible globalmente en todas tus sesiones. Claude Code lo detecta automáticamente como subagente invocable (por ejemplo con el tool `Agent`/`Task`, `subagent_type: "ui-test-designer"`).

Este agente depende de la skill `e2e-test-design`, incluida en `skills/e2e-test-design/`. Claude la carga automáticamente cuando el agente invoca la herramienta `Skill`.

Ambos patrones de diseño que ofrece la skill (Pattern 1 "Code-Traced" y Pattern 2 "User-Story-Driven") exigen `ID` y `Regression pack` en cada caso generado — son el contrato de trazabilidad que `ui-test-automator` necesita para automatizar y taggear correctamente, así que cualquier test case diseñado con cualquiera de los dos patrones es automatizable sin pasos manuales adicionales.
