# Question patterns: one per situation

Smriti replies the same way whatever the situation: one short answer about one weakness. What changes is the shape of the question. Pick the situation first, then fill the pattern with the real platform and stack from the project.

The eight situations are `build`, `change`, `migrate`, `fix-finding`, `verify`, `choose`, `review` and `configure`.

| Situation | When it applies | Slug |
|---|---|---|
| Build new | Writing a feature that does not exist yet | `build` |
| Change existing | Editing a feature that already works | `change` |
| Migrate or upgrade | Moving to a new library, framework or major version | `migrate` |
| Fix a finding | A scanner, pentest or bug bounty report names a weakness | `fix-finding` |
| Verify a control | A protection already exists and you must judge it | `verify` |
| Choose a setting or library | Picking a library, algorithm or configuration | `choose` |
| Review before merge | Reviewing a change someone else wrote | `review` |
| Configure infra or pipeline | No application code: cloud, containers, CI/CD | `configure` |

## 1. `build`: Build new

**When it applies:** writing a feature that does not exist yet.

**Pattern:** `In [stack], how do I prevent [weakness] when [action], and how do I test it?`

**Example:** "In Kotlin with Jetpack Compose, how do I prevent token theft when storing a refresh token after login, and how do I test it?"

## 2. `change`: Change existing

**When it applies:** editing a feature that already works.

**Pattern:** `In [stack], an existing [feature] currently [does X]. I am changing it to [Y]. What [weakness] risk does this add, and how do I test that the existing protection still holds?`

**Example:** "In a Go REST API, an orders endpoint currently filters by the logged-in user's id. I am adding an admin view that lists all orders. What broken function-level authorization risk does this add, and how do I test that the existing protection still holds?"

**State the current state and the new state.** Smriti cannot see the files, so a change question must say what the code does now and what it will do after. "I am changing it to Y" alone is not enough; the answer depends on the data flow that already exists and the one you are creating.

## 3. `migrate`: Migrate or upgrade

**When it applies:** moving to a new library, framework or major version.

**Pattern:** `In [stack], I am moving [feature] from [A] to [B]. How do I keep [protection] working, and how do I test it?`

**Example:** "In Swift, I am moving token storage from UserDefaults to the Keychain. How do I migrate existing users without leaving the old token readable?"

Name both sides, the current state and the new state: what carries the protection today and what replaces it. Smriti cannot see the files, so say in words what the feature does now and what it will do after. The risk is usually in the old data, the old path or a default that changes between versions.

## 4. `fix-finding`: Fix a finding

**When it applies:** a scanner, pentest or bug bounty report names a weakness.

**Pattern:** `A scan reported [weakness] in [feature described in words] in [stack]. How do I confirm it is real, fix it, and test the fix?`

**Example:** "A scan reported an exported Activity in a Kotlin Android app that opens a WebView from an intent extra. How do I confirm it is real, fix it, and test the fix?"

State the current state and the new state in words: describe how the feature works now, not by pasting the report, a stack trace or file contents, and say what the fixed version should do. Smriti cannot see the files. Ask about confirmation and the test as well as the fix: a finding can be a false positive, and the test proves the fix.

## 5. `verify`: Verify a control

**When it applies:** a protection already exists and you must judge whether it is enough.

**Pattern:** `In [stack], [feature] uses [control described in words]. Is that enough to prevent [weakness], and how do I test it?`

**Example:** "In a Node.js API, uploads are checked by file extension only. Is that enough to prevent malicious file upload?"

Describe the control by what it does, not by pasting its code: "a hand-written escape that replaces &, <, > and double quotes" rather than the function.

## 6. `choose`: Choose a setting or library

**When it applies:** picking a library, algorithm or configuration.

**Pattern:** `In [stack], which [library or setting] should I use for [purpose] to prevent [weakness]?`

**Example:** "In a Rust CLI, which password hashing crate and parameters should I use for a local vault file?"

State the purpose and the constraint (for example, "a local vault file", "a token stored on the device") so the answer fits the platform and threat.

## 7. `review`: Review before merge

**When it applies:** reviewing a change someone else wrote.

**Pattern:** `In [stack], a change does [described in words]. Which [one weakness] should I check for, and how do I test it?`

**Example:** "In a GitHub Actions workflow, a change adds a pull_request_target job that checks out the PR branch. How do I check for poisoned pipeline execution?"

Say whose change it is, in words: "a change adds ...". One weakness per question; a review that touches several risks takes several questions or the budget.

## 8. `configure`: Configure infra or pipeline

**When it applies:** there is no application code: cloud, containers or CI/CD configuration.

**Pattern:** `In [tool], how do I prevent [weakness] when [config action], and how do I test it?`

**Example:** "In Terraform for AWS, how do I prevent a public S3 bucket when adding a bucket for user uploads?"

Name the tool and the config action. The test is still part of the question: a policy check on the plan, a dry run or a test against a fork.

## Rules that apply to every pattern

- **One weakness per question.** Two weaknesses joined with "and" or "or" are two questions ("theft and reuse" is two weaknesses). Ask each separately.
- **Name the real platform and stack from the project.** Use `references/detect-stack.md`; if the platform is unknown, ask the user in one line. Never assume a web app.
- **No secrets, internal hosts, personal data or long code.** Describe the feature in words.
- **Follow the budget in `SKILL.md`:** at most 3 calls per task, one at a time, `question` 1 to 1000 characters.

## Reuse an earlier answer

If Smriti already answered the same weakness for the same feature in this task, apply that answer and do not ask again. Long editing sessions otherwise burn the 3-call budget. A different feature, or a different weakness on the same feature, is a new question.

## Where to go next

- Which platform this project is: `references/detect-stack.md`.
- Good and bad questions by feature for that platform: `references/examples/<platform>.md`.
- What never goes into a question: `references/question-examples.md`.
