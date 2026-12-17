# bhedan_2_0_plus: the call, the replies and the errors

Contents: the call, reply shapes, parts of an answer, what to do with each reason, errors, money and limits.

## The call

One tool, `bhedan_2_0_plus` (your client may show it with a prefix, for example `mcp__smriti__bhedan_2_0_plus`), with one field:

```json
{"question": "In a Flask app (Python), how do I prevent path traversal through uploaded file names, and how do I test it?"}
```

`question` is plain language, 1 to 1000 characters, not blank. No other field is accepted.

Answers take from a few seconds to about three minutes. Allow at least 180 seconds and send one question at a time. A call that is still running is still a question: do not start another one in parallel.

## Reply shapes

The tool result carries exactly one of these two shapes, as structured content and as the same JSON in text:

```json
{"found": true, "answer": "<text>"}
```

```json
{"found": false, "reason": "no_answer", "message": "<text>"}
```

`reason` is one of `no_answer`, `out_of_scope`, `unavailable`.

## Parts of an answer

The answer is plain text. For questions about finding, testing or preventing a weakness it may end with up to three parts, each starting on its own line:

```
<the answer>

How to test:
1. ...
2. ...

Example test inputs:
- ...

How to fix:
- ...
```

- `How to test:` numbered steps. Turn them into automated tests.
- `Example test inputs:` at most 5 short textbook test strings. Use them only in tests against localhost, a test client or mocks, the user's own staging, or a target the user confirms they are authorized to test.
- `How to fix:` safe APIs, settings and headers. Implement them in the code.

Any answer may also end with one sentence starting `Not confirmed:`. Pass it on to the user unchanged.

The reply never contains sources, links, report numbers or names of organisations. Do not add any.

## What to do with each reason

| reason | meaning | what to do |
|---|---|---|
| `no_answer` | Smriti had no reliable answer | Tell the user Smriti had no answer for that question. Do not reword and resend it. You may finish the coding task with standard practice, labelled as not checked by Smriti. |
| `out_of_scope` | not read as a security question about code | Do not resend it as it is. Ask one sharper, in-scope question only if it is worth it and fits the budget; otherwise go on with standard practice, labelled as such. |
| `unavailable` | a temporary problem | Retry the same question once. If it fails again, tell the user and go on with standard practice, labelled as such. |

## Errors

| what you see | meaning | what to do |
|---|---|---|
| HTTP 401, or the server shows as failed, "loading", "needs sign-in" or "auth required" | the key is missing, wrong or revoked (Smriti has no sign-in page) | Stop calling. Tell the user to run `npx -y @bhedan/cli@0.2 doctor` (free), or to check the key in the assistant's MCP settings, or to make a new one at app.bhedan.com/keys. Never open the config file yourself and never ask for the key in the chat. |
| a tool result with `isError: true` whose message is about credit or balance | the account's balance is too low for this question | Tell the user the balance is too low and do not retry. Go on with standard practice, and list the points you could not check. |
| a tool result with `isError: true` saying the key was no longer valid when the question finished | the key was revoked during the call | Treat it like 401. |
| HTTP 429 with `Retry-After: <seconds>` | too many requests, or too many questions in flight on this key | Wait that many seconds, then send it once more. Keep to one call at a time. |
| HTTP 503 with `Retry-After` | the service is briefly unavailable | Wait, then retry once at most. |
| a tool result with `isError: true` and the text "The service could not answer right now. Try again later." | a temporary failure | Same as `unavailable`: retry the same question once. |
| JSON-RPC error `-32602` | the request is malformed; `data.problem` names the fault (`required`, `wrong_type`, `empty`, `too_long`, `unknown_field`, `unknown_tool`) | Fix the request (a single `question` field, 1 to 1000 characters). Do not resend it unchanged. |
| HTTP 404, 405, 411 or 413 | wrong address (a trailing slash is wrong), not POST, no Content-Length, or a body over 64 KiB | A setup problem, not a question problem. Tell the user to run `npx -y @bhedan/cli@0.2 doctor` (free). |
| the call times out on your side | your client stopped waiting; the question may still be running | Retry the SAME question once; never reword or broaden it. Tell the user that answers can take about three minutes and the tool timeout should be 180 seconds or more. |

## Money and limits

- Every call is billed to the account that owns the key. The price varies per question, from $0.01 to $0.30.
- The account needs at least $0.30 available for each question in flight.
- At most 2 questions can be in flight per key. Send one at a time.
- At most 3 questions per task; ask the user before a 4th.
