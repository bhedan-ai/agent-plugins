# Question examples: index

A good question names one weakness, the real stack and one feature, describes the current state and the new state for a change, and asks how to prevent and test it; a bad question is vague, asks several weaknesses at once, names no stack or feature, or includes secrets, internal hosts, IP addresses, customer names or long code.

For the eight situation patterns (build, change, migrate, fix-finding, verify, choose, review, configure), see `references/question-patterns.md`.

## Platform examples

Load the file for what the user is actually building. Each file starts with its reference list and edition and its test targets.

| Platform | Examples file |
|---|---|
| Web apps (server-rendered, SPA) | `references/examples/web.md` |
| APIs and backend services (REST, GraphQL, gRPC, webhooks) | `references/examples/api.md` |
| Android apps | `references/examples/android.md` |
| iOS and iPadOS apps | `references/examples/ios.md` |
| Cross-platform mobile (React Native, Flutter) | `references/examples/cross-platform-mobile.md` |
| Desktop apps (Electron, Tauri, native) | `references/examples/desktop.md` |
| Browser extensions | `references/examples/browser-extensions.md` |
| CLI tools and scripts | `references/examples/cli.md` |
| Systems, native and embedded code (C, C++, unsafe Rust) | `references/examples/native-embedded.md` |
| IoT devices and firmware | `references/examples/iot-firmware.md` |
| Cloud, containers and IaC (Terraform, Kubernetes, Dockerfiles) | `references/examples/cloud-iac.md` |
| CI/CD pipelines | `references/examples/cicd.md` |
| LLM apps (chatbots, RAG) | `references/examples/llm-apps.md` |
| AI agents | `references/examples/ai-agents.md` |
| MCP servers and tools | `references/examples/mcp-servers.md` |
| Smart contracts | `references/examples/smart-contracts.md` |
| Game backends and multiplayer | `references/examples/game-backends.md` |
| Data and ML pipelines | `references/examples/data-ml.md` |

## Never in a question

Passwords, API keys, tokens, webhook secrets, private keys, internal host names, IP addresses, URLs of the user's systems, customer names, email addresses or other personal data, and long code. Describe them in words: "a staging search page", "the session cookie", "a 40-line login handler that builds a query from the request body".
