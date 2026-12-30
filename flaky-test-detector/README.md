**Español** | [English](README.en.md)

# flaky-test-detector

Identifica qué tests son flaky (pasan/fallan sin que haya cambiado el código) a partir del
historial de CI o de corridas repetidas, clasifica el patrón de causa raíz detrás de cada uno
(race condition, dependencia de orden, recurso compartido, dependencia de tiempo, dato no
determinístico, dependencia externa inestable, saturación de recursos) y recomienda una
corrección concreta — nunca "agregale un retry" como primera opción, porque esconde bugs
intermitentes reales detrás de la lógica de reintento.

El objetivo es frenar la erosión de confianza que genera una suite flaky: un test que falla
siempre se arregla porque molesta; un test flaky se ignora, y con él, eventualmente, también
los fallos reales ("seguro es flaky").

## Cómo usarlo con Claude Code

Copia `flaky-test-detector.md` a `.claude/agents/` del proyecto, o a `~/.claude/agents/` para
tenerlo disponible en todas tus sesiones. Se invoca con el tool `Agent`/`Task`,
`subagent_type: "flaky-test-detector"`.

**Ejemplo:**
```
Agent({
  subagent_type: "flaky-test-detector",
  prompt: "Acá está el historial de los últimos 30 runs de CI (pego el export). Identificá los tests flaky y decime por qué cada uno."
})
```

O pidiéndole que genere el historial corriendo la suite N veces:
```
Agent({
  subagent_type: "flaky-test-detector",
  prompt: "Corré la suite de tests del proyecto en C:/dev/myapp 15 veces y decime cuáles son flaky y por qué."
})
```

## Dependencias

Ninguna externa — usa el comando de test ya existente en el proyecto (detectado o indicado) y,
si no hay historial estructurado, trabaja a partir de logs crudos de CI.
