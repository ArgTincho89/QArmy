[Español](README.md) | **English**

# sca-dependency-scanner

Performs Software Composition Analysis: it looks for known vulnerabilities, outdated versions
with an available fix, and license risk in the project's third-party dependencies
(`package.json`, `requirements.txt`/`pyproject.toml`, `pom.xml`/`build.gradle`, `go.mod`,
`Gemfile`, `.csproj`, etc.). It is a different gate from SAST: `sast-security-agent` and
`security-vulnerability-scanner` analyze your own code; this agent only analyzes code you did
not write, the dependency tree.

It prioritizes each ecosystem's own audit tool when one exists (`npm audit`,
`pip-audit`, `cargo audit`, OWASP Dependency-Check, `govulncheck`, `bundler-audit`, etc.) because
they resolve the real installed/locked versions, not just the ranges declared in the manifest. Each
finding distinguishes a direct dependency from a transitive one, because the path to a fix is different
in each case.

## How to use it with Claude Code

Copy `sca-dependency-scanner.md` to the project's `.claude/agents/`, or to `~/.claude/agents/`
to have it available in all your sessions. Invoke it with the `Agent`/`Task` tool,
`subagent_type: "sca-dependency-scanner"`.

**Example:**
```
Agent({
  subagent_type: "sca-dependency-scanner",
  prompt: "Scan the dependencies of the project in C:/dev/myapp (it has a Node frontend and a Python backend) and tell me which vulnerabilities exist and which are direct vs. transitive."
})
```

## Dependencies

None required to work, but it relies on the ecosystem's native audit tool if available in the
environment (`npm`, `pip-audit`, `cargo`, Maven/Gradle with the
OWASP Dependency-Check plugin, `go`, `bundler`, `dotnet`). `WebFetch` is used only to
confirm the details of a specific vulnerability against OSV/GitHub Advisories/NVD when needed.
