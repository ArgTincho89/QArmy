**Español** | [English](README.en.md)

# sca-dependency-scanner

Hace Software Composition Analysis: busca vulnerabilidades conocidas, versiones desactualizadas
con fix disponible, y riesgo de licencia en las dependencias de terceros del proyecto
(`package.json`, `requirements.txt`/`pyproject.toml`, `pom.xml`/`build.gradle`, `go.mod`,
`Gemfile`, `.csproj`, etc.). Es un gate distinto al de SAST: `sast-security-agent` y
`security-vulnerability-scanner` analizan código propio; este agente solo analiza código que no
escribiste vos — el árbol de dependencias.

Prioriza la herramienta de auditoría propia de cada ecosistema cuando existe (`npm audit`,
`pip-audit`, `cargo audit`, OWASP Dependency-Check, `govulncheck`, `bundler-audit`, etc.) por
resolver versiones reales instaladas/lockeadas, no solo rangos declarados en el manifest. Cada
hallazgo distingue dependencia directa de transitiva, porque el camino de solución es distinto
en cada caso.

## Cómo usarlo con Claude Code

Copia `sca-dependency-scanner.md` a `.claude/agents/` del proyecto, o a `~/.claude/agents/`
para tenerlo disponible en todas tus sesiones. Se invoca con el tool `Agent`/`Task`,
`subagent_type: "sca-dependency-scanner"`.

**Ejemplo:**
```
Agent({
  subagent_type: "sca-dependency-scanner",
  prompt: "Escaneá las dependencias del proyecto en C:/dev/myapp (tiene frontend Node y backend Python) y decime qué vulnerabilidades hay y cuáles son directas vs. transitivas."
})
```

## Dependencias

Ninguna obligatoria para funcionar, pero se apoya en la herramienta de auditoría nativa del
ecosistema si está disponible en el entorno (`npm`, `pip-audit`, `cargo`, Maven/Gradle con el
plugin de OWASP Dependency-Check, `go`, `bundler`, `dotnet`). `WebFetch` se usa solo para
confirmar datos de una vulnerabilidad puntual contra OSV/GitHub Advisories/NVD cuando hace falta.
