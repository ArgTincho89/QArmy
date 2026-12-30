**Español** | [English](README.en.md)

# unit-test-generator

Escribe unit tests para código recién escrito o modificado, resolviendo **él mismo** en qué
repositorio deben vivir: cuando lo invocás desde un proyecto de testing que apunta a un SUT
externo, nunca escribe ahí dentro — resuelve el `local_path` real del componente declarado por
el proyecto (con condiciones de corte explícitas si no puede determinarlo) y escribe los tests
en el repositorio del propio código fuente, nunca en el repositorio de QA. Esa regla
("nunca escribir unit tests en el proyecto de testing") está remarcada en tres capas distintas
— el agente, la skill y el checklist de verificación — a propósito, porque es el error más fácil
de cometer si no se resuelve el path con cuidado.

Tras escribir los archivos, corre un gate de verificación mecánica (confirma en disco que
existen, que no están vacíos, y que los IDs de `TEST_SUMMARY.md` coinciden con los tests
realmente escritos) antes de reportar la tarea como terminada.

## Cómo usarlo con Claude Code

Copia `unit-test-generator.md` a `.claude/agents/` del proyecto donde quieras usarlo, o a `~/.claude/agents/` para tenerlo disponible globalmente en todas tus sesiones. Claude Code lo detecta automáticamente como subagente invocable (por ejemplo con el tool `Agent`/`Task`, `subagent_type: "unit-test-generator"`).

Este agente depende de la skill `unit-test-patterns`, incluida en `skills/unit-test-patterns/`. Claude la carga automáticamente cuando el agente invoca la herramienta `Skill`.

## Relación con otros agentes del catálogo

Si el proyecto tiene un agente de ejecución de unit tests dedicado (`unit-test-executor` en
este mismo catálogo), es quien después lee el `TEST_SUMMARY.md` que este agente escribe para
correr la suite y mantener trazabilidad — no hace falta decírselo explícitamente, lo detecta
por convención de archivo.
