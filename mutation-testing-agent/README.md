**Español** | [English](README.en.md)

# mutation-testing-agent

Evalúa si una suite de tests realmente detecta bugs, no solo ejecuta código, corriendo o
interpretando mutation testing (Stryker, PIT/Pitest, mutmut, cosmic-ray): introduce fallas
deliberadas y pequeñas ("mutantes") en el código y verifica si los tests existentes fallan. Un
mutante que sobrevive (ningún test falla) con código igualmente "cubierto" es la evidencia más
directa de una aserción débil o ausente — no es una hipótesis, es la reproducción exacta del
tipo de bug que hoy se está escapando.

Pensado para encadenarse después de `test-coverage-analyzer`: ese agente sospecha qué código
está "cubierto pero no verificado"; este lo confirma mutando ese código puntual y viendo si
algún test lo nota. Si no hay herramienta de mutation testing disponible en el stack, hace el
mismo razonamiento a mano sobre una muestra acotada, dejando claro que es una aproximación
manual y no un score exhaustivo.

## Cómo usarlo con Claude Code

Copia `mutation-testing-agent.md` a `.claude/agents/` del proyecto, o a `~/.claude/agents/`
para tenerlo disponible en todas tus sesiones. Se invoca con el tool `Agent`/`Task`,
`subagent_type: "mutation-testing-agent"`.

**Ejemplo:**
```
Agent({
  subagent_type: "mutation-testing-agent",
  prompt: "test-coverage-analyzer marcó src/billing/pricing.py como cubierto pero sospechoso. Corré mutation testing sobre ese archivo en C:/dev/myapp y decime qué mutantes sobreviven y por qué."
})
```

## Dependencias

Ninguna obligatoria. Usa la herramienta de mutation testing del ecosistema si está disponible
(Stryker, PIT/Pitest, mutmut, cosmic-ray, etc.) corriéndola vía `Bash`; si no hay ninguna
instalable en el entorno, recurre al razonamiento manual sobre una muestra acotada de funciones.
