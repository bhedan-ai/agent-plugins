These show the shape of a good question; do not copy them word for word.
Reference list and edition: OWASP API Security Top 10 2023
Test targets: automated HTTP tests with Supertest, pytest or the framework's test client, Postman/Newman collections, and OWASP ZAP for API scans.

Each good question names one weakness, the stack and the feature, and asks how to prevent, fix, verify or choose and test it. Each bad one shows a common mistake. Replace the stack in the examples with the API framework and language the project uses.

Contents: 1 order lookup by id, 2 admin orders list, 3 updateUser mutation, 4 webhook URL fetch, 5 third-party API responses, 6 list endpoint pagination, 7 coupon redemption mutation, 8 token validation settings, and what never goes into a question.

## 1. Returning an order by id (object-level authorization)

One query, one owner check and one test per role keep the answer testable.
Good: "In a Go REST API using chi and Postgres, how do I prevent broken object-level authorization when a GET /orders/{id} handler loads an order by the id from the path, and how do I test it?"

Bad: "How do I make my orders API secure?" (too broad)

## 2. Adding an admin view to the orders endpoint (function-level authorization)

The change pattern says what the endpoint does now and what the new view adds.
Good: "In a Go REST API, an orders endpoint filters by the logged-in user's id. I am adding an admin view that lists all orders. How do I prevent broken function-level authorization, and how do I test it?"

Bad: "Add an admin view to my Go API and check that it's safe." (no weakness)

## 3. Updating a user through a GraphQL mutation (property-level authorization)

Mass assignment comes from binding the whole input object to the model.
Good: "In a GraphQL API using Apollo Server (TypeScript), how do I prevent mass assignment through the updateUser mutation when the input object is spread into the user record, and how do I test it?"

Bad: "In GraphQL, how do I stop a user from updating fields they should not change and also prevent query cost attacks?" (two weaknesses)

## 4. Webhook test endpoint that fetches a URL (SSRF, fix a finding)

The fix pattern starts from the report rather than from a rewrite of the endpoint.
Good: "A scan reported SSRF in an Express (Node.js) API endpoint that fetches a customer-supplied URL during webhook testing. How do I confirm it is real, fix it, and test the fix?"

Bad: "Why does https://staging.example.com/api/webhook-test crash on our test URL?" (leaked URL; give the stack and the symptom instead)

## 5. Consuming a third-party payment API (unsafe consumption of APIs)

Trusting a response without checking its shape is a weakness of its own.
Good: "In a Node.js API that calls a third-party payment API over HTTPS, responses are parsed as JSON after checking the content type only. Is that enough to prevent unsafe consumption of APIs, and how do I test it?"

Bad: "Is axios safe?" (no stack, no feature)

## 6. Pagination on a public list endpoint (resource consumption)

A public list endpoint needs a bound on how much work one request can trigger.
Good: "In a Python FastAPI service, which pagination limit and maximum page size should I use for a public list endpoint to prevent resource consumption?"

Bad: "How do I stop people from overloading my API?" (no stack, too broad)

## 7. Applying a coupon in a checkout mutation (sensitive business flows)

Business logic abuse can look like ordinary requests sent at the wrong time or amount.
Good: "In a GraphQL API built with Apollo Server (TypeScript) for checkout, a change adds a coupon redemption mutation that trusts a discount amount sent by the client. Which sensitive business flow weakness should I check for, and how do I test it?"

Bad: "Review my new coupon mutation, it is only a small change. [40 lines of GraphQL]" (long code pasted)

## 8. Validating access tokens (broken authentication)

Token validation settings are a choose question because one setting decides several checks.
Good: "In a Node.js API, which JWT validation settings should I use for access tokens to prevent broken authentication?"

Bad: "Is this token valid? eyJhbGciOiJIUzI1NiIs..." (a token pasted into the question; never send tokens or keys)

## Never in a question

Passwords, API keys, tokens, webhook secrets, private keys, internal host names, IP addresses, URLs of the user's systems, customer names, email addresses or other personal data, and long code. Describe them in words: "a staging endpoint", "the access token", "a 40-line handler that copies the request body into a model".
