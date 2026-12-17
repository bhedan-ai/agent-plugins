These show the shape of a good question; do not copy them word for word.
Reference list and edition: CWE Top 25 2025
Test targets: the language's test runner (pytest, Go testing, cargo test, Jest) and CLI integration tests with bats or subprocess calls.

Each good question names one weakness, the stack and the feature, and asks how to prevent, fix, verify, choose or migrate and test it. Each bad one shows a common mistake. Replace the stack in the examples with the project's language, argument parser and libraries.

Contents: 1 passing a filename to subprocess, 2 checking shell=False, 3 moving from exec to execFile, 4 adding a path option, 5 loading a pickle job file reported by a scan, 6 evaluating a filter expression, 7 extracting a user zip archive, 8 opening a report file from an argument, and what never goes into a question.

## 1. Passing a user-supplied filename to subprocess (OS command injection)

Name the argument, the call and the input source in one sentence.
Good: "In a Python CLI, how do I prevent command injection when passing a user-supplied filename to subprocess, and how do I test it?"

Bad: "How do I run shell commands safely in every language?" (no stack, too broad)

## 2. Checking a subprocess call that uses shell=False (OS command injection)

Say exactly how the call builds its arguments so the answer can judge the control.
Good: "In a Python CLI, a subprocess call runs the system tool with a user-supplied filename through a list of arguments and shell=False. Is that enough to prevent OS command injection, and how do I test it?"

Bad: "shell=False is safe, right?" (no stack, no feature)

## 3. Moving from exec to execFile with an argument array (OS command injection)

Name both calls and ask how the protection is kept during the move.
Good: "In a Node.js CLI, I am moving command execution from child_process.exec to execFile with an argument array. How do I keep OS command injection protection working, and how do I test it?"

Bad: "Is execFile safe? Here is our wrapper. [80 lines of JavaScript]" (long code pasted)

## 4. Adding a path option to an import command (path traversal)

Say how the command picks files now and what the new option allows.
Good: "In a Python CLI, an existing import command reads job files from a fixed directory. I am adding a --path option so users can point it anywhere. What path traversal risk does this add, and how do I test that the existing directory restriction still holds?"

Bad: "How do I stop path traversal?" (no stack, no feature)

## 5. Loading a pickle job file reported by a scan (deserialization of untrusted data, fix a finding)

The report names the loader; the question asks how to confirm and replace it.
Good: "A scan reported deserialization of untrusted data in a Python CLI that loads job files passed as an argument with pickle. How do I confirm it is real, fix it, and test the fix?"

Bad: "Is pickle safe?" (no stack, no feature)

## 6. Evaluating a user-provided filter expression (code injection)

Describe the option and the API call in words, not the surrounding code.
Good: "In a Node.js CLI, a change adds an option that evaluates a user-provided filter expression with eval. Which code injection weakness should I check for, and how do I test it?"

Bad: "Review this eval call, it is a small change. [code]" (long code pasted)

## 7. Extracting user-supplied zip archives in Go (path traversal)

A choose question names the purpose and the archive handling that matters.
Good: "In a Go CLI, which library should I use to extract user-supplied zip archives to prevent path traversal?"

Bad: "What is the safest zip library?" (no stack)

## 8. Opening a report file named by a user-supplied argument (path traversal)

Ask about the file open rather than about the whole CLI.
Good: "In a Rust CLI, how do I prevent path traversal when opening a report file named by a user-supplied argument, and how do I test it?"

Bad: "My CLI reads user files, is it secure? [the main module]" (too broad, long code pasted)

## Never in a question

Passwords, API keys, tokens, private keys, internal host names, IP addresses, URLs of the user's systems, customer names, email addresses or other personal data, and long code. Describe them in words: "a local build of the CLI", "the job file path", "a 40-line subprocess wrapper that builds a command from an argument".
