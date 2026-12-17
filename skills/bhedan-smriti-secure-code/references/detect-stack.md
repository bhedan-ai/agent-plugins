# Detect the platform from project files

Smriti's reply depends on the platform: each has its own sinks and its own weakness list. This file maps the files you can see in the project to a platform and to the examples file to open.

Use the project's manifests and build files only. Do not open the user's agent settings or MCP configuration (`~/.claude.json`, `settings.json`, `config.toml`, `mcp_config.json` and the like) to work out the platform; those may hold the user's key. If the user names the platform, use that.

| Project file or signal | Platform | Open |
|---|---|---|
| `package.json` with `react`, `vue`, `svelte`, `angular`, `next`, `nuxt`, `astro`, `remix` or `@sveltejs/kit` | web app | `references/examples/web.md` |
| `package.json` with `express`, `fastify`, `koa`, `hono`, `@nestjs/core` and JSON routes | API / backend | `references/examples/api.md` |
| `package.json` with `express` or `fastify` and a template engine (`ejs`, `pug`, `handlebars`) | web app | `references/examples/web.md` |
| `requirements.txt` / `pyproject.toml` with `django` or `flask` and templates | web app | `references/examples/web.md` |
| `requirements.txt` / `pyproject.toml` with `fastapi`, `django-rest-framework` or `flask` serving JSON | API / backend | `references/examples/api.md` |
| `go.mod` with `gin-gonic/gin`, `labstack/echo`, `gofiber/fiber` or `net/http` JSON handlers | API / backend | `references/examples/api.md` |
| `pom.xml`, `build.gradle` or `build.gradle.kts` with `spring-boot-starter-web` | API / backend (or web if it serves templates) | `references/examples/api.md` |
| `Cargo.toml` with `axum`, `actix-web`, `rocket` or `warp` | API / backend | `references/examples/api.md` |
| `Package.swift` with `vapor` | API / backend | `references/examples/api.md` |
| `*.proto` with `buf.yaml`, `buf.gen.yaml`, or a GraphQL schema file | API / backend | `references/examples/api.md` |
| `build.gradle`, `build.gradle.kts` or `settings.gradle` (also `.kts`) in a project with the `com.android.application` or `com.android.library` plugin, or any `AndroidManifest.xml` | Android app | `references/examples/android.md` |
| `build.gradle`, `build.gradle.kts` or `settings.gradle` with no Android plugin (for example a Spring Boot, Ktor or other JVM service, or a JVM CLI app) | API / backend, or CLI tool | `references/examples/api.md` or `references/examples/cli.md` |
| `Podfile`, `Package.swift`, `*.xcodeproj`, `*.xcworkspace` or `Info.plist` with `*.swift` (UIKit/SwiftUI) | iOS app | `references/examples/ios.md` |
| `pubspec.yaml` (Flutter) | cross-platform mobile | `references/examples/cross-platform-mobile.md` |
| `package.json` with `react-native` or `expo`, or `app.json` / `metro.config.js` in a mobile project | cross-platform mobile | `references/examples/cross-platform-mobile.md` |
| `package.json` with `electron`, `electron-builder.yml` or `forge.config.*` | desktop app (Electron) | `references/examples/desktop.md` |
| `tauri.conf.json` or `src-tauri/Cargo.toml` | desktop app (Tauri) | `references/examples/desktop.md` |
| `CMakeLists.txt` / `.pro` with Qt, or a `*.csproj` with WPF/WinUI/WinForms | desktop app | `references/examples/desktop.md` |
| `manifest.json` with `manifest_version` (or a `content_scripts` / `service_worker` entry) | browser extension | `references/examples/browser-extensions.md` |
| `package.json` with a `bin` field, or `pyproject.toml` / `setup.py` with console scripts | CLI tool | `references/examples/cli.md` |
| `Cargo.toml` with `[[bin]]` or `clap`; `go.mod` with `cobra` or `urfave/cli` | CLI tool | `references/examples/cli.md` |
| `*.sh` scripts that take arguments or read files | CLI tool / script | `references/examples/cli.md` |
| `*.c`, `*.cpp`, `*.h` with `CMakeLists.txt` or `Makefile` (system code, no device SDK) | native / systems code | `references/examples/native-embedded.md` |
| `Cargo.toml` with `unsafe` code, `no_std` or `cortex-m` (no firmware SDK) | native / systems code | `references/examples/native-embedded.md` |
| `platformio.ini`, `sdkconfig`, `idf_component.yml`, `Kconfig`, `*.ino` (Arduino), `prj.conf`, `west.yml` | IoT device / firmware | `references/examples/iot-firmware.md` |
| `*.tf`, `*.tfvars`, `terraform.tfvars` | cloud / IaC (Terraform) | `references/examples/cloud-iac.md` |
| `Dockerfile`, `docker-compose.yml` | cloud / containers | `references/examples/cloud-iac.md` |
| `Chart.yaml`, `values.yaml`, `kustomization.yaml`, or YAML with `apiVersion:` and `kind:` | cloud / Kubernetes | `references/examples/cloud-iac.md` |
| `serverless.yml`, `template.yaml` (AWS SAM), `cdk.json`, `Pulumi.yaml`, `*.bicep` | cloud / IaC | `references/examples/cloud-iac.md` |
| `.github/workflows/*.yml`, `.gitlab-ci.yml`, `Jenkinsfile`, `.circleci/config.yml`, `azure-pipelines.yml`, `bitbucket-pipelines.yml`, `buildkite.yml` | CI/CD pipeline | `references/examples/cicd.md` |
| `foundry.toml`, `hardhat.config.js` / `.ts`, `truffle-config.js`, `brownie-config.yaml`, `*.sol` | smart contracts | `references/examples/smart-contracts.md` |
| `Anchor.toml` (Solana) or `Move.toml` | smart contracts | `references/examples/smart-contracts.md` |
| `ProjectSettings/ProjectVersion.txt`, `Assets/**/*.cs`, Unity `Packages/manifest.json` | game backend / game client | `references/examples/game-backends.md` |
| `*.uproject` (Unreal), `project.godot` (Godot), or a server with `colyseus` | game backend | `references/examples/game-backends.md` |
| `requirements.txt` / `pyproject.toml` with `langchain`, `llama-index`, `openai`, `anthropic`, `transformers`, `vllm`; or `package.json` with `langchain`, `@langchain/*`, `ai` | LLM app (chatbot, RAG) | `references/examples/llm-apps.md` |
| `requirements*` / `package.json` with `langgraph`, `crewai`, `autogen`, `openai-agents`, `smolagents`, `pydantic-ai`, `mastra` | AI agent | `references/examples/ai-agents.md` |
| `package.json` with `@modelcontextprotocol/sdk`, or Python `pyproject.toml` / `requirements.txt` with `mcp` | MCP server | `references/examples/mcp-servers.md` |
| `*.ipynb` notebooks, or `requirements*` / `pyproject.toml` with `pandas`, `numpy`, `scikit-learn`, `torch`, `tensorflow`, `keras`, `xgboost`, `lightgbm` (training or data pipelines) | data / ML pipeline | `references/examples/data-ml.md` |
| `dvc.yaml`, `MLproject`, `dags/` (Airflow), `*.pkl`, `*.joblib`, `*.pt`, `*.onnx`, `*.h5` model files | data / ML pipeline | `references/examples/data-ml.md` |

## When several rows match

A repo often crosses platforms: a Terraform bucket, a Go API, a mobile client and a GitHub Actions workflow in one tree. Open every examples file that covers the code you are about to write or change, and ask about one sink at a time.

Two close pairs are easy to mix up:

- **LLM app vs AI agent:** a RAG chatbot or prompt pipeline that answers is `llm-apps`; code that gives a model tools, memory or the ability to act is `ai-agents`. An agent that also does RAG needs both files.
- **Native code vs IoT firmware:** a device SDK or board config (`platformio.ini`, `sdkconfig`, `prj.conf`, `*.ino`) is `iot-firmware`; C, C++ or unsafe Rust with no device SDK is `native-embedded`. Firmware update packages also reach `iot-firmware`.

## When nothing matches or the platform is unknown

Ask the user in one line which platform it is: web app, Android app, iOS app, backend API, CLI, desktop app, smart contract, and so on. Do not default to a web app and do not guess a framework. Then open the matching `references/examples/<platform>.md`.

The question itself still follows the pattern for your situation: `references/question-patterns.md`.
