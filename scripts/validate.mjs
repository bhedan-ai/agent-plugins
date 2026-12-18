#!/usr/bin/env node
// Validate the portable bhedan-smriti Agent Plugins package against the
// Agent Plugins 1.1.0 schemas/rules (plugin.json, mcp.json, skills/) plus the
// documented Antigravity overlay. Uses only Node built-ins.
import { readFileSync, readdirSync, statSync, existsSync, lstatSync } from "node:fs";
import { createHash } from "node:crypto";
import { join, dirname, resolve, relative, isAbsolute } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const PLUGIN_SCHEMA = "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json";
const MCP_SCHEMA = "https://agent-plugins.org/schemas/1.0.0/mcp.schema.json";

const errors = [];
const passes = [];
const err = (msg) => errors.push(msg);
const ok = (msg) => passes.push(msg);

function isObj(v) {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}
function isStr(v) {
  return typeof v === "string";
}
function isNonEmptyStr(v) {
  return typeof v === "string" && v.length > 0;
}
function insideRoot(p) {
  const rel = relative(ROOT, resolve(ROOT, p));
  return rel !== "" && !rel.startsWith("..") && !isAbsolute(rel);
}
function loadJson(rel) {
  const full = join(ROOT, rel);
  if (!existsSync(full)) return { missing: true };
  try {
    return { value: JSON.parse(readFileSync(full, "utf8")) };
  } catch (e) {
    err(`${rel}: invalid JSON (${e.message})`);
    return { error: true };
  }
}

// ---- plugin.json (closed manifest, spec §5) ----
const pluginFile = loadJson("plugin.json");
let plugin = {};
let pluginVersion = null;
if (pluginFile.missing) err("plugin.json: missing");
else if (pluginFile.value !== undefined) {
  plugin = pluginFile.value;
  if (!isObj(plugin)) err("plugin.json: top-level value must be an object");
  else {
    ok("plugin.json: valid JSON object");
    const allowed = new Set([
      "$schema", "name", "displayName", "version", "description", "author",
      "homepage", "repository", "license", "keywords", "extensions",
    ]);
    for (const k of Object.keys(plugin)) {
      if (!allowed.has(k)) err(`plugin.json: unknown top-level field "${k}" (closed schema)`);
    }
    if (plugin.$schema !== PLUGIN_SCHEMA) {
      err(`plugin.json: $schema must be "${PLUGIN_SCHEMA}"`);
    } else ok("plugin.json: canonical 1.0.0 $schema");
    pluginVersion = plugin.$schema ?? null;

    if (!isStr(plugin.name)) err("plugin.json: required field name must be a string");
    else {
      const n = plugin.name;
      if (!/^[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?$/.test(n))
        err(`plugin.json: name "${n}" has invalid characters or starts/ends wrong`);
      if (n.length < 1 || n.length > 64) err("plugin.json: name length must be 1-64");
      if (n.includes("--") || n.includes(".."))
        err("plugin.json: name must not contain consecutive hyphens or periods");
      if (errors.length === 0) ok(`plugin.json: name "${n}" passes §5.5 constraints`);
    }
    if (plugin.name !== "bhedan-smriti") err('plugin.json: name must be "bhedan-smriti"');

    const strFields = [
      "displayName", "version", "description", "homepage", "repository",
      "license", "privacyPolicyUrl", "termsOfServiceUrl",
    ];
    for (const f of strFields) {
      if (plugin[f] !== undefined && !isStr(plugin[f]))
        err(`plugin.json: ${f} must be a string`);
    }
    if (plugin.version !== "2.4.6") err('plugin.json: version must be "2.4.6"');
    if (plugin.displayName !== "Bhedan") err('plugin.json: displayName must be "Bhedan"');
    if (plugin.license !== "MIT") err('plugin.json: license must be "MIT"');
    if (plugin.repository !== "https://github.com/bhedan-ai/agent-plugins")
      err('plugin.json: repository must be "https://github.com/bhedan-ai/agent-plugins"');
    if (plugin.description !== "Security answers from Bhedan while you code: sign in with Bhedan, plus the bhedan-smriti-secure-code skill.")
      err('plugin.json: description does not match the published text');
    if (plugin.author !== undefined) {
      if (!isObj(plugin.author))
        err("plugin.json: author must be an object with name/email/url strings");
      else {
        const aa = new Set(["name", "email", "url"]);
        for (const k of Object.keys(plugin.author)) {
          if (!aa.has(k)) err(`plugin.json: author has unexpected field "${k}"`);
          else if (!isStr(plugin.author[k])) err(`plugin.json: author.${k} must be a string`);
        }
      }
    } else err("plugin.json: author is required by this package brief");
    if (plugin.keywords !== undefined) {
      if (!Array.isArray(plugin.keywords) || !plugin.keywords.every(isStr))
        err("plugin.json: keywords must be an array of strings");
      else if (JSON.stringify(plugin.keywords) !== JSON.stringify(["security", "secure-coding", "mcp", "bhedan", "smriti"]))
        err('plugin.json: keywords must be ["security","secure-coding","mcp","bhedan","smriti"]');
    } else err("plugin.json: keywords is required by this package brief");
    if (plugin.extensions !== undefined) {
      if (!isObj(plugin.extensions) || !Object.values(plugin.extensions).every(isObj))
        err("plugin.json: extensions must be an object of objects");
    }
  }
} else if (existsSync(join(ROOT, "plugin.json")) && errors.length === 0) {
  err("plugin.json: invalid JSON");
}

// ---- mcp.json (spec §7.2) ----
const mcpFile = loadJson("mcp.json");
let mcp = {};
if (mcpFile.missing) err("mcp.json: missing");
else if (mcpFile.value !== undefined) {
  mcp = mcpFile.value;
  if (!isObj(mcp)) err("mcp.json: top-level value must be an object");
  else {
    ok("mcp.json: valid JSON object");
    for (const k of Object.keys(mcp)) {
      if (k !== "$schema" && k !== "mcpServers")
        err(`mcp.json: unknown top-level field "${k}"`);
    }
    if (mcp.$schema !== MCP_SCHEMA) err(`mcp.json: $schema must be "${MCP_SCHEMA}"`);
    else ok("mcp.json: canonical 1.0.0 $schema");
    const versionOf = (u) => isStr(u) ? (u.match(/\/schemas\/([^/]+)\//) || [])[1] : null;
    if (pluginVersion && mcp.$schema && versionOf(pluginVersion) !== versionOf(mcp.$schema))
      err("mcp.json: $schema version must match plugin.json");
    if (!isObj(mcp.mcpServers)) err("mcp.json: mcpServers must be an object");
    else {
      for (const [name, srv] of Object.entries(mcp.mcpServers)) {
        const p = `mcp.json: mcpServers.${name}`;
        if (!isObj(srv)) { err(`${p}: must be an object`); continue; }
        const type = srv.type;
        if (type === "stdio") {
          const allowed = new Set(["type", "command", "args", "env", "cwd", "extensions"]);
          for (const k of Object.keys(srv))
            if (!allowed.has(k)) err(`${p}: field "${k}" not allowed for stdio`);
          if (!isStr(srv.command) || !(srv.command.startsWith("./") || !srv.command.includes("/")))
            err(`${p}: command must be a bare executable or ./ path`);
          if (srv.command?.startsWith("./") && !insideRoot(srv.command))
            err(`${p}: command escapes plugin root`);
          if (srv.args !== undefined && (!Array.isArray(srv.args) || !srv.args.every(isStr)))
            err(`${p}: args must be an array of strings`);
          if (srv.env !== undefined) {
            if (!isObj(srv.env) || !Object.values(srv.env).every(isStr))
              err(`${p}: env must be an object of strings`);
            else for (const k of Object.keys(srv.env))
              if (k === "PLUGIN_ROOT" || k === "PLUGIN_DATA")
                err(`${p}: env must not define ${k}`);
          }
          if (srv.cwd !== undefined) {
            if (!isStr(srv.cwd) || !(
              srv.cwd === "${PLUGIN_ROOT}" || srv.cwd === "${PLUGIN_DATA}" ||
              srv.cwd.startsWith("./") || srv.cwd.startsWith("${PLUGIN_ROOT}/") ||
              srv.cwd.startsWith("${PLUGIN_DATA}/")))
              err(`${p}: cwd has an unsupported form`);
          }
        } else if (type === "streamable-http" || type === "sse") {
          const allowed = new Set(["type", "url", "headers", "extensions"]);
          for (const k of Object.keys(srv))
            if (!allowed.has(k)) err(`${p}: field "${k}" not allowed for ${type}`);
          if (!isStr(srv.url)) err(`${p}: url must be a string`);
          else {
            let u;
            try { u = new URL(srv.url); } catch { u = null; }
            if (!u) err(`${p}: url is not an absolute URL`);
            else {
              if (!["http:", "https:"].includes(u.protocol))
                err(`${p}: url must be http(s)`);
              if (u.username || u.password) err(`${p}: url must not contain userinfo`);
              if (u.hash) err(`${p}: url must not contain a fragment`);
              const loopback = u.hostname === "localhost" || /^127\./.test(u.hostname) || u.hostname === "[::1]";
              if (u.protocol === "http:" && !loopback)
                err(`${p}: non-loopback url must use HTTPS`);
            }
          }
          if (srv.headers !== undefined) {
            if (!isObj(srv.headers) || !Object.values(srv.headers).every(isStr))
              err(`${p}: headers must be an object of strings`);
            else {
              const seen = new Set();
              for (const h of Object.keys(srv.headers)) {
                const lc = h.toLowerCase();
                if (seen.has(lc)) err(`${p}: duplicate header "${h}" (case-insensitive)`);
                seen.add(lc);
              }
            }
          }
        } else {
          err(`${p}: type must be "stdio", "streamable-http" or "sse"`);
        }
        if (srv.extensions !== undefined &&
            (!isObj(srv.extensions) || !Object.values(srv.extensions).every(isObj)))
          err(`${p}: extensions must be an object of objects`);
      }
      const smriti = mcp.mcpServers.smriti;
      if (!isObj(smriti)) err('mcp.json: server "smriti" is required');
      else {
        if (smriti.type !== "streamable-http")
          err('mcp.json: smriti.type must be "streamable-http"');
        if (smriti.url !== "https://mcp.bhedan.com/smriti/mcp")
          err('mcp.json: smriti.url must be "https://mcp.bhedan.com/smriti/mcp"');
        if (smriti.headers !== undefined)
          err("mcp.json: smriti must not carry headers/keys (OAuth is discovered)");
      }
    }
  }
}

// ---- hooks.json (absent: no hooks in this version) ----
if (existsSync(join(ROOT, "hooks.json"))) err("hooks.json: must not be present (no hooks in this version)");
else ok("hooks.json: absent as intended");

// ---- Skills (spec §7.1 / Agent Skills) ----
const skillsDir = join(ROOT, "skills");
if (!existsSync(skillsDir) || !statSync(skillsDir).isDirectory()) {
  err("skills/: missing directory");
} else {
  const entries = readdirSync(skillsDir, { withFileTypes: true });
  let count = 0;
  for (const e of entries) {
    if (!e.isDirectory()) continue;
    const dir = join(skillsDir, e.name);
    const skillFile = join(dir, "SKILL.md");
    if (!existsSync(skillFile) || !statSync(skillFile).isFile()) {
      err(`skills/${e.name}: directory without SKILL.md`);
      continue;
    }
    count++;
    const text = readFileSync(skillFile, "utf8");
    const fm = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
    if (!fm) { err(`skills/${e.name}/SKILL.md: missing YAML frontmatter`); continue; }
    const nameMatch = fm[1].match(/^name:\s*(\S+)\s*$/m);
    const descMatch = fm[1].match(/^description:\s*(.+)$/m);
    if (!nameMatch) err(`skills/${e.name}/SKILL.md: missing frontmatter name`);
    else if (nameMatch[1] !== e.name)
      err(`skills/${e.name}/SKILL.md: name "${nameMatch[1]}" does not match directory "${e.name}"`);
    else ok(`skills/${e.name}/SKILL.md: name matches directory`);
    if (!descMatch) err(`skills/${e.name}/SKILL.md: missing frontmatter description`);
  }
  if (count === 0) err("skills/: no skills discovered");
  else ok(`skills/: ${count} skill(s) discovered`);
  if (!existsSync(join(skillsDir, "bhedan-smriti-secure-code", "SKILL.md")))
    err("skills/bhedan-smriti-secure-code/SKILL.md: required skill missing");
  if (!existsSync(join(skillsDir, "bhedan-smriti-secure-code", "references")))
    err("skills/bhedan-smriti-secure-code/references: missing");
}

// ---- Plugin-only skill: exact plugin3 content (no CLI commands) ----
{
  const SKILL_DIR = "skills/bhedan-smriti-secure-code";
  const EXPECTED = {
    "SKILL.md": "c60ee119d36c70c5821885a416a93d8e0c644d3ce47dbec69037eb891aa2e8dd",
    "references/detect-stack.md": "c09a2d7bbecea013e3b0628b6d2b0cd4f88f7c5437146dd9653aa5ea50b7f8af",
    "references/examples/ai-agents.md": "bfad8531c4e148173239dae98248a745c859251c14692042273781de09d535a8",
    "references/examples/android.md": "fe90b43d4ea5a90ac4af95a42679743e98b4fb6036f3b294d5fb16f541ec1947",
    "references/examples/api.md": "033a9b6681e867bcfd3f1bfcf5de114082d5745910ed03242f382c09e68f1726",
    "references/examples/browser-extensions.md": "0ed6e9c9192f91831ecffa53667995cd6b0a13ea4cff232a08d5260f130b0939",
    "references/examples/cicd.md": "cfc2e44837f63aeb12f1632a7c5bbe089820cad72d5f040e4ea00b91d8a0caa1",
    "references/examples/cli.md": "6e1fa0801ac902d6485478caa2d00bde772aad67b89c315b709b88f9fe33923b",
    "references/examples/cloud-iac.md": "6526081e054bc3f2492c9da30dc7d2310302c7f9c23c6c37ddc78ae0a17cb3a3",
    "references/examples/cross-platform-mobile.md": "f3eb56163d7aaa72fb894ad554f3c3815c34ab206a79d533d7675f9cb6c185d5",
    "references/examples/data-ml.md": "94c6961dfc4ddbcf04a72f606499690eec52201dbfdaf5a18285d362b77a934a",
    "references/examples/desktop.md": "1d795e78dc1eb5ebf40e8b493ef74f97bc5cbd99b11af1119cd48b6d1a584dc1",
    "references/examples/game-backends.md": "6e739595ce5baf7578678d7b0cd062eb55bdd6d246566875cc411564a925ccf6",
    "references/examples/ios.md": "3ee2d2555b12b6cce4d45811b54065d3579339ad89cc826ead371e3a08833537",
    "references/examples/iot-firmware.md": "405465df478c831d6125b6f575ac8160d4e1c465f1289b32a39236946a94a412",
    "references/examples/llm-apps.md": "4b3f5f249ac73412a6e24fc91e307bf9f7207300eb5cd6492e1d1cf94b4cafbb",
    "references/examples/mcp-servers.md": "d3d0662ac04ce84b56717f3742b40dd18ccc3f665893229d26e75ae5cbfe94e8",
    "references/examples/native-embedded.md": "24512d5a022dc36c74faa02765246bf88ef6c6a96894bef21e938ac04c11da0f",
    "references/examples/smart-contracts.md": "0571032ae3d14716a4383da5b7d43e7d31fb03b193e626bba900b2ea01b0a0f6",
    "references/examples/web.md": "7d08af3b59ea2565f573af5cf0f65b0c8c177991bde26d05e71b41b99bd2c95d",
    "references/question-examples.md": "a3ee8a10f8fc3ef5d5f8ffd0dc85a26e40ecb7a68aceb5fc810e327aca786ae2",
    "references/question-patterns.md": "2bb03322d6383193c2a34dd3899c2a90961dcedb7af4df5abef370a4d0ebde94",
    "references/reply-reference.md": "13d1f22b665e3bb9cb2f742fa3b5954073afe165b8fa48a7a4c1f031b99e3093",
  };
  const skillRoot = join(ROOT, SKILL_DIR);
  if (existsSync(skillRoot)) {
    const actual = {};
    (function collect(dir) {
      for (const e of readdirSync(dir, { withFileTypes: true })) {
        const full = join(dir, e.name);
        if (e.isDirectory()) collect(full);
        else if (e.isFile()) {
          const rel = relative(skillRoot, full).split("\\").join("/");
          actual[rel] = createHash("sha256").update(readFileSync(full)).digest("hex");
        }
      }
    })(skillRoot);
    const expectedNames = Object.keys(EXPECTED).sort();
    const actualNames = Object.keys(actual).sort();
    if (JSON.stringify(expectedNames) !== JSON.stringify(actualNames))
      err(`skills: plugin3 skill file set mismatch (expected ${expectedNames.length} files, found ${actualNames.length})`);
    else {
      let hashMismatch = 0;
      for (const rel of expectedNames)
        if (actual[rel] !== EXPECTED[rel]) {
          hashMismatch++;
          err(`${SKILL_DIR}/${rel}: sha256 does not match the plugin3 skill`);
        }
      if (hashMismatch === 0)
        ok(`skill hashes: all ${expectedNames.length} files match the plugin3 skill zip`);
    }
  }
  // No CLI commands anywhere under skills/.
  let cliHits = 0;
  let skillFiles = 0;
  (function scanCli(dir) {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, e.name);
      if (e.isDirectory()) scanCli(full);
      else if (e.isFile()) {
        skillFiles++;
        const txt = readFileSync(full, "utf8");
        if (/npx|@bhedan\/cli/i.test(txt)) {
          cliHits++;
          err(`${relative(ROOT, full)}: must not mention npx or @bhedan/cli (plugin-only skill)`);
        }
      }
    }
  })(skillsDir);
  if (cliHits === 0)
    ok(`plugin-only skill: ${skillFiles} files under skills/ contain no npx or @bhedan/cli`);
}

// ---- README privacy, terms and version ----
{
  const readme = existsSync(join(ROOT, "README.md")) ? readFileSync(join(ROOT, "README.md"), "utf8") : "";
  function sectionBody(heading) {
    const m = new RegExp(`^## ${heading}\\s*$`, "m").exec(readme);
    if (!m) return null;
    const rest = readme.slice(m.index + m[0].length);
    const next = rest.search(/^## /m);
    return (next === -1 ? rest : rest.slice(0, next)).trim();
  }
  const PRIVACY = "To produce an answer, the short question your AI assistant sends about your code goes to Bhedan, which uses AI models and a web search service to answer it. The skill tells your AI assistant never to send secrets or whole files. Bhedan saves answers for reuse, with a copy of the question in which things that look like keys or email addresses are replaced (some can be missed), and keeps usage records for your account. Bhedan's Privacy Policy explains what is stored and for how long: https://bhedan.com/privacy-policy/";
  const privacy = sectionBody("Privacy");
  if (privacy === null) err("README.md: missing ## Privacy section");
  else if (privacy !== PRIVACY) err("README.md: ## Privacy body does not match the approved text exactly");
  else ok("README.md: ## Privacy body matches the approved text");
  const TERMS = "Terms of service: https://bhedan.com/terms-and-conditions/";
  const terms = sectionBody("Terms");
  if (terms === null) err("README.md: missing ## Terms section");
  else if (terms !== TERMS) err("README.md: ## Terms body does not match the required line");
  else ok("README.md: ## Terms body matches the required line");
}

// ---- Antigravity overlay (com.google.antigravity/mcp_config.json) ----
const overlayPath = "com.google.antigravity/mcp_config.json";
if (existsSync(join(ROOT, overlayPath))) {
  const overlay = loadJson(overlayPath);
  if (overlay.value !== undefined) {
    const o = overlay.value;
    if (!isObj(o) || !isObj(o.mcpServers)) {
      err(`${overlayPath}: must be an object with mcpServers object`);
    } else {
      const allowed = new Set([
        "authProviderType", "oauth", "tools", "enabledTools",
        "disabledTools", "timeoutSeconds", "disabled",
      ]);
      const known = isObj(mcp.mcpServers) ? Object.keys(mcp.mcpServers) : [];
      for (const [name, srv] of Object.entries(o.mcpServers)) {
        if (!known.includes(name)) err(`${overlayPath}: server "${name}" not declared in mcp.json`);
        if (!isObj(srv)) { err(`${overlayPath}: mcpServers.${name} must be an object`); continue; }
        for (const k of Object.keys(srv)) {
          if (!allowed.has(k)) err(`${overlayPath}: field "${k}" is not a documented overlay field`);
        }
        if (srv.timeoutSeconds !== undefined &&
            (typeof srv.timeoutSeconds !== "number" || !(srv.timeoutSeconds >= 180)))
          err(`${overlayPath}: ${name}.timeoutSeconds must be a number >= 180`);
      }
      const t = o.mcpServers.smriti?.timeoutSeconds;
      if (typeof t === "number" && t >= 180)
        ok(`${overlayPath}: smriti.timeoutSeconds = ${t} (>= 180)`);
      else err(`${overlayPath}: smriti.timeoutSeconds >= 180 is required`);
    }
  }
} else err(`${overlayPath}: missing (Antigravity per-server timeout not set)`);

// ---- Antigravity native MCP config (root mcp_config.json) ----
{
  const nativePath = "mcp_config.json";
  const nativeFile = loadJson(nativePath);
  if (nativeFile.missing) err(`${nativePath}: missing (Antigravity native MCP server config)`);
  else if (nativeFile.value !== undefined) {
    const n = nativeFile.value;
    if (!isObj(n)) err(`${nativePath}: top-level value must be an object`);
    else if (!isObj(n.mcpServers)) err(`${nativePath}: mcpServers must be an object`);
    else {
      ok(`${nativePath}: valid JSON object`);
      const srv = n.mcpServers.smriti;
      if (!isObj(srv)) err(`${nativePath}: server "smriti" is required`);
      else {
        const expectedUrl = isObj(mcp.mcpServers) && isObj(mcp.mcpServers.smriti)
          ? mcp.mcpServers.smriti.url : undefined;
        if (!isStr(srv.url)) err(`${nativePath}: smriti.url must be a string`);
        else if (srv.url !== expectedUrl)
          err(`${nativePath}: smriti.url must equal mcp.json smriti.url ("${expectedUrl}")`);
        else ok(`${nativePath}: smriti.url matches mcp.json`);
        function findForbidden(obj, path) {
          if (!isObj(obj)) return null;
          for (const [k, v] of Object.entries(obj)) {
            const lc = k.toLowerCase();
            if (lc === "headers" || lc === "clientid" || lc === "clientsecret")
              return `${path}.${k}`;
            const nested = findForbidden(v, `${path}.${k}`);
            if (nested) return nested;
          }
          return null;
        }
        const bad = findForbidden(srv, "smriti");
        if (bad) err(`${nativePath}: ${bad} is not allowed (OAuth uses DCR; no headers or pre-registered client)`);
        else ok(`${nativePath}: no headers, clientId or clientSecret`);
        if (typeof srv.timeoutSeconds !== "number" || !(srv.timeoutSeconds >= 180))
          err(`${nativePath}: smriti.timeoutSeconds must be a number >= 180`);
        else ok(`${nativePath}: smriti.timeoutSeconds = ${srv.timeoutSeconds} (>= 180)`);
      }
    }
  }
}

// ---- Multi-tool safety ----
for (const bad of [".mcp.json", "AGENTS.md", ".claude-plugin", ".cursor-plugin", ".antigravity-plugin", ".codex-plugin"]) {
  if (existsSync(join(ROOT, bad))) err(`${bad}: must not exist at plugin root (multi-tool safety)`);
}
ok("multi-tool safety: no root .mcp.json, AGENTS.md or foreign manifests");

// ---- Required package files & containment ----
for (const f of ["README.md", "LICENSE", "scripts/validate.mjs"]) {
  if (!existsSync(join(ROOT, f))) err(`${f}: missing`);
}
function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.name === ".git") continue;
    const full = join(dir, e.name);
    const st = lstatSync(full);
    if (st.isSymbolicLink()) err(`${relative(ROOT, full)}: symlink not allowed (containment)`);
    else if (st.isDirectory()) walk(full);
  }
}
walk(ROOT);
ok("containment: no symlinks or external paths");

// ---- No unpublished placeholders in packaged files ----
{
  const PLACEHOLDER = ["OWN", "ER"].join("");
  let checked = 0;
  function scan(dir) {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      if (e.name === ".git" || e.name === ".lane-inputs" || e.name === ".lane-out") continue;
      const full = join(dir, e.name);
      if (e.isDirectory()) scan(full);
      else if (e.isFile()) {
        checked++;
        if (readFileSync(full, "utf8").includes(PLACEHOLDER))
          err(`${relative(ROOT, full)}: contains placeholder "${PLACEHOLDER}"`);
      }
    }
  }
  scan(ROOT);
  if (!errors.some((e) => e.includes(`placeholder "${PLACEHOLDER}"`)))
    ok(`no placeholders: ${checked} packaged files contain no "${PLACEHOLDER}"`);
}

// ---- Report ----
for (const p of passes) console.log(`PASS  ${p}`);
for (const e of errors) console.log(`FAIL  ${e}`);
if (errors.length) {
  console.log(`\n${errors.length} error(s), validation FAILED`);
  process.exit(1);
}
console.log(`\nAll checks passed (${passes.length}).`);
