These show the shape of a good question; do not copy them word for word.
Reference list and edition: Electron security checklist (20 items)
Test targets: Playwright (with its Electron support) and Jest for Electron; cargo test for Tauri.

Each good question names one weakness, the stack and the feature, and asks how to prevent, fix, verify, choose or migrate and test it. Each bad one shows a common mistake. Replace the stack in the examples with the project's framework and language.

Contents: 1 nodeIntegration on a remote page, 2 context isolation and a preload API, 3 sandboxing check, 4 IPC sender validation, 5 opening chat links with shell.openExternal, 6 Content-Security-Policy setting, 7 navigation and new-window limits, 8 moving off file://, and what never goes into a question.

## 1. nodeIntegration on a window that loads remote content (fix a finding)

The report names the BrowserWindow setting; the question asks how to verify and remove it.
Good: "A scan reported nodeIntegration enabled in an Electron BrowserWindow that loads a remote page. How do I confirm it is real, fix it, and test the fix?"

Bad: "Our Electron app was flagged by a scanner, make it secure." (too broad)

## 2. Exposing a preload API (context isolation)

Name the isolation setting and the API the preload script exposes.
Good: "In Electron, how do I expose a preload API through contextBridge with context isolation so a renderer cannot reach Node.js directly, and how do I test it?"

Bad: "How do I use contextBridge safely?" (no stack, no feature)

## 3. Checking sandbox settings (sandboxing)

Describe the flags already set so the answer can judge whether they are enough.
Good: "In Electron, a BrowserWindow sets sandbox: true and nodeIntegration: false. Is that enough to prevent a compromised renderer from gaining Node.js access, and how do I test it?"

Bad: "Is sandbox true enough?" (no stack, no feature)

## 4. Adding a second window to an existing IPC handler (IPC sender validation)

Say who calls the handler now and which new window will load remote content.
Good: "In Electron, an existing ipcMain handler reads a file path sent by the renderer and is called only by the main window. I am adding a second window that loads a remote URL. What IPC sender validation risk does this add, and how do I test it?"

Bad: "In Electron, how do I validate IPC senders and also restrict navigation?" (two weaknesses)

## 5. Opening chat links with shell.openExternal (shell.openExternal with untrusted input)

The review question names the untrusted source (chat messages) and the API call.
Good: "In Electron, a change opens links from chat messages with shell.openExternal. Which shell.openExternal with untrusted input weakness should I check for, and how do I test it?"

Bad: "Review this new link handler. [30 lines of JavaScript]" (long code pasted)

## 6. Choosing a Content-Security-Policy for the renderer (CSP)

A choose question names the renderer and the injection it must block.
Good: "In Electron, which Content-Security-Policy setting should I use for the renderer to prevent script injection from loaded content?"

Bad: "What CSP should I use?" (no stack, no feature)

## 7. Limiting navigation in a BrowserWindow (navigation and new-window limits)

Ask how to limit both in-page navigation and new windows in one question.
Good: "In Electron, how do I limit navigation and new-window creation in a BrowserWindow to prevent a compromised renderer from loading arbitrary pages, and how do I test it?"

Bad: "How do I secure my Electron windows?" (too broad)

## 8. Moving app pages off file:// URLs (file:// protocol)

Say what the app loads now and what replaces the file:// origin.
Good: "In Electron, I am moving the app from loading UI pages over file:// URLs to a custom protocol handler. How do I keep origin isolation working, and how do I test it?"

Bad: "Is file:// dangerous in Electron?" (no stack, no feature)

## Never in a question

Passwords, API keys, tokens, signing secrets, private keys, internal host names, IP addresses, URLs of the user's systems, customer names, email addresses or other personal data, and long code. Describe them in words: "a packaged build of the app", "the preload script", "a 40-line ipcMain handler that reads a path and opens a file".
