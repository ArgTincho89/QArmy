**Español** | [English](README.en.md)

# sast-security-agent

Orquestador fino sobre Semgrep: detecta los lenguajes del proyecto, arma el plan de rulesets
(baseline de seguridad + reglas específicas por lenguaje/framework detectado, más Semgrep Pro
si está disponible para taint tracking entre archivos), **presenta ese plan y espera
aprobación explícita antes de escanear nada**, corre los scans en paralelo y triagea cada
hallazgo para quedarse solo con los verdaderos positivos.

Casi todo el conocimiento real vive en la skill bundleada `skills/semgrep/` (algoritmo de
selección de rulesets, metodología de triage, plantillas de sub-tareas para scanner y
triage, script de merge de SARIF) — el agente es deliberadamente un wrapper fino que no
reinventa esa lógica.

Por defecto escribe su reporte en `<source_folder>/reports/<fecha>/security/semgrep/`
(o la convención del proyecto anfitrión si ya tiene una) — una carpeta propia, distinta de
la de cualquier otro agente de seguridad, para que dos herramientas de seguridad corridas
sobre el mismo proyecto nunca se pisen el reporte.

## Cómo usarlo con Claude Code

1. Copia la carpeta completa (`.md` + `skills/`) a `.claude/agents/` del proyecto o a
   `~/.claude/agents/`.
2. Invocalo con la carpeta del código a escanear. Te va a mostrar el plan completo de
   rulesets antes de correr nada — respondé para aprobarlo o pedir cambios.

Requiere el CLI de `semgrep` instalado en el entorno (no es un MCP, es una dependencia de
línea de comandos). Semgrep Pro es opcional.

También requiere `uv` (https://docs.astral.sh/uv/) instalado — el script de merge de SARIF
bundleado (`skills/semgrep/scripts/merge_triaged_sarif.py`) lo usa para resolver su bloque de
dependencias inline y ejecutarse (`uv run ...`). `@microsoft/sarif-multitool` (vía `npx`) es
opcional: el script lo usa cuando está disponible y cae a una implementación pura en Python si
no.
