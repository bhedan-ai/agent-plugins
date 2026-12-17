# Bhedan

Portable Agent Plugins package from Bhedan. It contains:

- the `bhedan-smriti-secure-code` skill (v9.3), and
- the Smriti MCP connector (`smriti`), a remote Streamable HTTP server at
  `https://mcp.bhedan.com/smriti/mcp`.

No API key, token or header is configured. On first use the client discovers
OAuth from the Smriti server and asks you to sign in with Bhedan.

## Install

- **Google Antigravity:** `agy plugin install https://github.com/bhedan-ai/agent-plugins`,
  or from a local checkout: `agy plugin install ./bhedan-smriti`.
  On Windows, close the Antigravity app before running `agy plugin install` (the install cannot replace files while the app is open).
  After installing, open the plugin's MCP tab and choose Sign in for smriti.
- **GitHub Copilot / VS Code:** add the published repository as a plugin
  marketplace/source per the VS Code agent plugins docs (`chat.plugins.marketplaces`
  for a marketplace source, or `chat.pluginLocations` / install from source for
  a local checkout), then install `bhedan-smriti`.
- **Cursor:** install from a marketplace that lists the repository once listed;
  for local testing the documented folder is `~/.cursor/plugins/local/bhedan-smriti`.
- **ChatGPT / Codex:** install from a marketplace that lists the repository once
  listed. For local testing, copy this folder to `~/.codex/plugins/bhedan-smriti`
  and add an entry to `~/.agents/plugins/marketplace.json` as documented for
  local marketplaces.

## First use

1. Enable the plugin in your client.
2. When Smriti is first called, your client opens the Bhedan sign-in flow
   (OAuth metadata is published by the server). Sign in with your Bhedan account.
3. Ask Smriti, or let the skill trigger on security-sensitive code.

Smriti answers can take up to 180 seconds. The Antigravity overlay sets
`timeoutSeconds` to 240 for the `smriti` server.

## Layout

```
plugin.json                              # Agent Plugins manifest
mcp.json                                 # Smriti remote MCP server (Agent Plugins)
mcp_config.json                          # Smriti remote MCP server (Antigravity native)
skills/bhedan-smriti-secure-code/        # Skill v9.3 (verbatim)
com.google.antigravity/mcp_config.json   # Antigravity timeout overlay
scripts/validate.mjs                     # Local JSON/layout validator
```

## Licence

The MIT licence covers the files in this repository; using the Smriti service needs a Bhedan account and is paid per question.
