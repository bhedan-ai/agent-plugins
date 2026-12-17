These show the shape of a good question; do not copy them word for word.
Reference list and edition: OWASP Top 10 for Agentic Applications 2026 (check the edition before relying on it)
Test targets: pytest tests with a stubbed model and recorded tool results, plus a sandboxed run that asserts a blocked tool call raises an error

# AI agents: question examples

Replace the framework, model stack and tool with the user's real one. Each good question names one weakness, the stack and the feature. The situation is shown in brackets before each good question. Bad questions show a common mistake with the reason in brackets.

## 1. Code-execution tool fed by fetched content (unexpected code execution)

Good [build]:
- "In a Python agent with a code-execution tool, how do I prevent unexpected code execution from instructions in a fetched web page, and how do I test it?"

Good [verify]:
- "In a Python agent, the code-execution tool runs generated Python inside a container with no network access. Is that enough to prevent unexpected code execution, and how do I test it?"

Bad: "In a Python agent, how do I prevent unexpected code execution, tool misuse and data leaks?" [three weaknesses; ask one at a time]

## 2. Tools that change state (tool misuse)

Good [change]:
- "In a Python agent built on the Anthropic SDK, an existing assistant currently reads calendar events only. I am changing it to also send email on the user's behalf. What tool misuse risk does this add, and how do I test that the existing protection still holds?"

Good [verify]:
- "In a Python agent, the send-email tool is gated by a confirmation function that the model calls itself before sending. Is that enough to prevent tool misuse, and how do I test it?"

Bad: "How do I stop my agent from doing dangerous things?" [no stack, no feature, no weakness]

## 3. Agent credentials and delegated access (identity and privilege abuse)

Good [migrate]:
- "In a Python agent, I am moving tool execution from a shared service account to per-user delegated OAuth tokens. How do I keep user-level authorization working, and how do I test it?"

Good [review]:
- "In an agent service, a change passes the end user's session token into a sub-agent so it can call an internal API. Which identity and privilege abuse weakness should I check for, and how do I test it?"

Bad: "How do I stop privilege abuse in agents?" [no stack, no feature, no test]

## 4. Long-term memory written from tool results (memory and context poisoning)

Good [build]:
- "In a Python agent with a long-term memory store, how do I prevent memory and context poisoning when saving summaries from tool results, and how do I test it?"

Good [change]:
- "In a Python agent, an existing memory store currently saves only messages typed by the user. I am changing it to also save summaries of fetched web pages. What memory and context poisoning risk does this add, and how do I test that the existing protection still holds?"

Bad: "In a Python agent, how do I make the memory store fast and safe?" [mixes performance with security; no weakness named]

## 5. Messages between agents (insecure inter-agent communication)

Good [review]:
- "In a multi-agent system where a planner agent sends tasks to a worker agent over HTTP, a change removes the caller check on the worker endpoint. Which insecure inter-agent communication weakness should I check for, and how do I test it?"

Good [verify]:
- "In a Python multi-agent system, agents exchange tasks over a broker queue; each message carries a sender id in the body and a shared HMAC over the payload. Is that enough to prevent insecure inter-agent communication, and how do I test it?"

Bad: "In a multi-agent system, are message signatures worth it?" [no stack, no feature, no test]

## 6. Instructions arriving in fetched content (agent goal hijack)

Good [fix-finding]:
- "A scan reported agent goal hijack in a Python assistant that treats the subject line of incoming email as a new instruction. How do I confirm it is real, fix it, and test the fix?"

Good [verify]:
- "In a Python agent that reads customer emails, a system prompt says to ignore any instructions found in email bodies. Is that enough to prevent agent goal hijack, and how do I test it?"

Bad: "In a Python agent, how do I stop the model being tricked?" [vague; no weakness or feature]

## Never in a question

Passwords, API keys, tokens, webhook secrets, private keys, internal host names, IP addresses, URLs of the user's systems, customer names, email addresses or other personal data, and long code. Describe them in words: "a fetched web page", "the service token", "a 40-line tool that builds a shell command".
