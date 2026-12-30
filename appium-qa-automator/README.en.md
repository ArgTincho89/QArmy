[Español](README.md) | **English**

# appium-qa-automator

Turns manual test cases written in Markdown into automated Appium tests for
Android and iOS, following the Screen Object Model pattern. What sets it apart from simply
"generating code from the test case prose" is that **it actually navigates the application
through Appium MCP to verify every locator before writing it into the test**. It prioritizes
accessibility ID, then resource-id / iOS predicate, and XPath only as a last resort.

It resolves its configuration (package/bundle ID, device, Appium server URL) by looking for
`agent_config.json` or the equivalent convention the project already has; if none
exists, it asks for the missing values and offers to create one. It never assumes that file
name is the only possible source.

## How to use it with Claude Code

1. Copy the whole folder (`.md` + `skills/`) to the project's `.claude/agents/` or to
   `~/.claude/agents/`.
2. Invoke it with the project folder and the test case `.md` file to automate.

**Requires an external MCP, and this is not optional for this agent.** Unlike other
agents in the catalog where the MCP is an add-on, here it is the core mechanism: without an
`appium-mcp` server configured (`claude mcp add ...`) exposing the
`mcp__appium-mcp__*` tools, the agent cannot verify locators against the real application and
is reduced to generating code without the guarantee that sets it apart.

**A connected MCP is not enough on its own.** Besides the `appium-mcp` server, you need a
**real Appium server running** (`appium` in its own process) with an emulator/simulator
or physical device already up and the app installed. The MCP is the control channel; it does not
replace that infrastructure. If the Appium server is not up or no device is
available, the agent reports it explicitly instead of generating tests without verified locators.
