[Español](README.md) | **English**

# change-impact-qa-analyzer

Takes a release's commit range (or the last 20 if no release tag/branch can be
detected), traces each change to its real blast radius and proposes concrete test cases,
organized by TYPE (Unit, Integration UI/API, Regression UI/API, Accessibility, Security,
Performance) instead of by commit, so a QA team can split the work by
specialty straight from the report. Every test case carries full traceability: commit
hash, Change ID and exact file:line.

Useful at the end of a sprint or before a release, to decide what to test first based on the
real risk of each change (critical > high > medium > low), not by commit order.

## How to use it with Claude Code

Copy `change-impact-qa-analyzer.md` to the `.claude/agents/` of the project where you want to use it, or to
`~/.claude/agents/` to have it available in all your sessions. Invoke it with the
`Agent`/`Task` tool, `subagent_type: "change-impact-qa-analyzer"`, giving it the repository and
optionally the release tag/range to analyze.

**Invocation example:**
```
Agent({
  subagent_type: "change-impact-qa-analyzer",
  prompt: "Analyze the QA impact of release v2.4.0 in C:/dev/myapp (repo at that path, tag v2.4.0 already created on main). If there is no tag, analyze the last 20 commits on main."
})
```
Without an explicit repository or range, the agent analyzes the last 20 commits of the current branch
of the repo you point it to.

## Dependencies

None external: only `git` available in the environment where Claude Code runs.
