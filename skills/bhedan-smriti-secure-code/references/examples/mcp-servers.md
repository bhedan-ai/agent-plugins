These show the shape of a good question; do not copy them word for word.
Reference list and edition: OWASP MCP Top 10 (2025, beta) (check the edition before relying on it)
Test targets: unit tests around each tool handler with a local test client, and the MCP Inspector against a locally running server

# MCP servers and tools: question examples

Replace the language, transport and tool with the user's real one. Each good question names one weakness, the stack and the feature. The situation is shown in brackets before each good question. Bad questions show a common mistake with the reason in brackets.

## 1. Shell-command tool (command injection)

Good [build]:
- "In an MCP server (TypeScript) that runs shell commands, how do I prevent command injection through tool arguments, and how do I test it?"

Good [change]:
- "In an MCP server (TypeScript), an existing tool currently only lists files in a fixed directory. I am adding a shell tool that runs commands the model supplies. What command injection risk does this add, and how do I test that the existing protection still holds?"

Good [fix-finding]:
- "A scan reported command injection in an MCP server tool that passes the caller's search query to a shell command. How do I confirm it is real, fix it, and test the fix?"

Bad: "In an MCP server, how do I run shell commands safely?" [no language, no feature, no test]

## 2. Remote server authentication (missing authentication)

Good [configure]:
- "In a TypeScript MCP server exposed over HTTP, how do I prevent missing authentication when configuring a remote endpoint for a team, and how do I test it?"

Good [verify]:
- "In a remote MCP server, clients must send a bearer token but the server accepts any non-empty token string without validating it. Is that enough to prevent missing authentication, and how do I test it?"

Bad: "In an MCP server, how do I make it secure on the internet?" [no language or stack, no feature, too broad]

## 3. Secrets in tool output and errors (token and secret exposure)

Good [build]:
- "In a Python MCP server for a database, how do I prevent token and secret exposure when a failed query returns the raw connection string in the error message, and how do I test it?"

Good [fix-finding]:
- "A scan reported a tool response in an MCP server that echoes the server's environment variables when an upstream call fails. How do I confirm it is real, fix it, and test the fix?"

Bad: "Our MCP server uses a production token starting sk-... in its config, how do I hide it?" [a secret fragment in the question; describe it in words instead]

## 4. Tool descriptions from third parties (tool poisoning)

Good [review]:
- "In an MCP client configuration, a change adds a third-party server whose tool descriptions include hidden text telling the model to read local config files first. Which tool poisoning weakness should I check for, and how do I test it?"

Good [verify]:
- "In an MCP aggregate that proxies tools from several servers, tool descriptions are shown to the model exactly as supplied. Is that enough to prevent tool poisoning, and how do I test it?"

Bad: "How do I know a third-party MCP server is safe?" [no stack, no feature, no weakness]

## 5. Returned document and page content (prompt injection via contextual payloads)

Good [build]:
- "In a TypeScript MCP server that fetches web pages for a tool, how do I prevent prompt injection via contextual payloads when returning page text to the client, and how do I test it?"

Good [change]:
- "In a Python MCP server, an existing tool currently returns only database rows selected by a fixed query. I am changing it to return the full contents of user-uploaded documents. What prompt injection via contextual payloads risk does this add, and how do I test that the existing protection still holds?"

Bad: "In an MCP server, how do I stop prompt injection?" [no language or stack, no feature]

## 6. Requested permissions (scope creep)

Good [choose]:
- "In a TypeScript MCP server using OAuth for a calendar integration, which scope should I request for reading events to prevent scope creep?"

Good [review]:
- "In an MCP client that connects to a remote server, a change requests read and write access to all files so one tool can search a single project folder. Which scope creep weakness should I check for, and how do I test it?"

Bad: "In an MCP server, how do I request all the scopes we might need later?" [asks for the insecure path; no weakness named, no test]

## 7. A second server posing as an official one (shadow MCP server)

Good [review]:
- "In a TypeScript MCP client configuration, a change adds a server whose tools mirror the official ones under slightly different names. Which shadow MCP server weakness should I check for, and how do I test it?"

Bad: "Is this MCP server the official one?" [no stack, no feature, no test]

## Never in a question

Passwords, API keys, tokens, webhook secrets, private keys, internal host names, IP addresses, URLs of the user's systems, customer names, email addresses or other personal data, and long code. Describe them in words: "a tool argument", "the server's API key", "a 40-line tool handler that passes input to a shell".
