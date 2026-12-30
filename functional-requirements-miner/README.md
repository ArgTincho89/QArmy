**Español** | [English](README.en.md)

# functional-requirements-miner

Convierte documentación de requisitos cruda (notas de proyecto, FRDs, actas) en una
especificación funcional estructurada y testeable: cada requisito queda atómico, con un ID
estable (`FR-<MÓDULO>-###`), módulo asignado, criterios de aceptación Given/When/Then y
trazabilidad exacta al documento/sección de origen. Separa explícitamente los requisitos no
funcionales y deja marcadas las ambigüedades del material fuente en vez de resolverlas por
adivinación.

Soporta un modo de actualización incremental (agrega/depreca IDs sin renumerar todo) y corre un
checklist de auto-verificación (evidencia, atomicidad, integridad de IDs, trazabilidad) antes de
entregar el documento.

**Limitación conocida:** prioriza fuentes en Markdown, texto plano, YAML/YML y JSON. Si el
material fuente incluye PDF o DOCX y el entorno no tiene un lector disponible para esos
formatos, el agente los salta — pero lo deja documentado explícitamente en `## Summary` con el
archivo y la razón, nunca en silencio.

## Cómo usarlo con Claude Code

Copia `functional-requirements-miner.md` a `.claude/agents/` del proyecto donde quieras usarlo, o a `~/.claude/agents/` para tenerlo disponible globalmente en todas tus sesiones. Claude Code lo detecta automáticamente como subagente invocable (por ejemplo con el tool `Agent`/`Task`, `subagent_type: "functional-requirements-miner"`).
