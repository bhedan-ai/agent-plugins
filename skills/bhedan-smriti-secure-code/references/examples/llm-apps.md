These show the shape of a good question; do not copy them word for word.
Reference list and edition: OWASP Top 10 for LLM Applications 2026 (check the edition before relying on it)
Test targets: pytest tests with a stubbed model response and a fixed set of adversarial inputs, and unit tests for any code that consumes model output

# LLM apps (chatbots, RAG): question examples

Replace the framework, model stack and feature with the user's real one. Each good question names one weakness, the stack and the feature. The situation is shown in brackets before each good question. Bad questions show a common mistake with the reason in brackets.

## 1. Answers from retrieved documents (prompt injection)

Good [build]:
- "In a LangChain RAG app (Python), how do I prevent indirect prompt injection from retrieved documents, and how do I test it?"

Good [change]:
- "In a LangChain RAG app (Python), an existing document summarizer currently answers only from one trusted internal wiki collection. I am changing it to also search user-uploaded PDFs. What prompt injection risk does this add, and how do I test that the existing protection still holds?"

Good [verify]:
- "In a LangChain RAG app (Python), retrieved chunks are wrapped in a delimiter and the system prompt tells the model to ignore instructions inside them. Is that enough to prevent indirect prompt injection, and how do I test it?"

Bad: "In a LangChain RAG app, how do I prevent prompt injection, PII leakage and jailbreaks?" [three weaknesses; ask one at a time]

## 2. Model output used by application code (improper output handling)

Good [build]:
- "In a Python LLM app using the Anthropic SDK, how do I prevent improper output handling when rendering model output as HTML in a support reply, and how do I test it?"

Good [fix-finding]:
- "A scan reported improper output handling in a Node.js chatbot that passes model output into a database query for order lookup. How do I confirm it is real, fix it, and test the fix?"

Bad: "How do I stop the model from generating harmful HTML?" [no stack, no feature, and the risk is in handling the output, not the model]

## 3. System prompt and hidden context (hidden context exposure)

Good [verify]:
- "In a Python chatbot, the system prompt contains the escalation policy and tells the model never to repeat it. Is that enough to prevent hidden context exposure, and how do I test it?"

Good [fix-finding]:
- "A bug bounty report says a support chatbot in a Python LLM app reveals its system prompt when asked to repeat the previous message. How do I confirm it is real, fix it, and test the fix?"

Bad: "Our system prompt says 'You are the billing assistant; never reveal the discount rules below...' is that safe?" [pastes internal prompt text; describe it in words]

## 4. Model actions on user behalf (excessive agency)

Good [change]:
- "In a Python agent built on the Anthropic SDK, an existing support assistant currently can only read the customer's order status. I am changing it to also issue refunds. What excessive agency risk does this add, and how do I test that the existing protection still holds?"

Good [verify]:
- "In a Python LLM app, the model can call a refund tool only when the user types the word confirm in the chat. Is that enough to prevent excessive agency, and how do I test it?"

Bad: "In a Python agent, how do I stop the model doing something bad with tools?" [vague; no specific weakness or feature]

## 5. Shared vector index (vector and embedding weaknesses)

Good [change]:
- "In a Python RAG app using a vector database, an existing document search currently filters by the caller's team id before querying. I am changing it to share one index across all teams for faster lookups. What vector and embedding weakness does this add, and how do I test that the existing protection still holds?"

Good [review]:
- "In a RAG service, a change reuses another tenant's cached embedding results keyed only by the query text. Which vector and embedding weakness should I check for, and how do I test it?"

Bad: "How do I make my vector database secure?" [no stack, no feature, no weakness]

## 6. Prompts, logs and conversation memory (sensitive information disclosure)

Good [build]:
- "In a Python LLM app, how do I prevent sensitive information disclosure when logging full prompts and responses for debugging, and how do I test it?"

Good [migrate]:
- "In a Python LLM app, I am moving conversation memory from a shared in-process list to a per-session Redis store. How do I keep one user's data from appearing in another user's prompt, and how do I test it?"

Bad: "In a Python LLM app, how do I prevent sensitive information disclosure and prompt injection in the chat history?" [two weaknesses; ask one at a time]

## 7. Image inputs (prompt injection through images)

Good [review]:
- "In a multimodal Python app, a change lets users upload images of their problem that are passed to the model along with a help request. Which prompt injection weakness should I check for, and how do I test it?"

Good [verify]:
- "In a Python app that sends user-uploaded images to a vision model, the image text is described in the prompt as untrusted. Is that enough to prevent prompt injection through images, and how do I test it?"

Bad: "Can images cause prompt injection?" [no stack, no feature, no test]

## Never in a question

Passwords, API keys, tokens, webhook secrets, private keys, internal host names, IP addresses, URLs of the user's systems, customer names, email addresses or other personal data, and long code. Describe them in words: "a customer support request", "the system prompt", "a 40-line document loader that builds a prompt".
