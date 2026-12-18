These show the shape of a good question; do not copy them word for word.
Reference list and edition: OWASP Top 10:2025
Test targets: unit and integration tests with the framework's test client, browser tests with Playwright or Cypress, and dynamic scanning with OWASP ZAP.

Each good question names one weakness, the stack and the feature, and asks how to prevent or fix and test it. Each bad one shows a common mistake. Replace the stack in the examples with the user's real one.
The twelve web examples from the earlier set are kept here, followed by examples for changing, migrating, choosing, reviewing and configuring.

Contents: 1 login, 2 file upload, 3 record by id, 4 fetching a user-given URL, 5 search box, 6 showing user content, 7 calling a shell tool, 8 file download, 9 API tokens (JWT), 10 incoming webhooks, 11 a search page that echoes the query, 12 loading a pickled or YAML file, 13 other situations (change, migrate, choose, review, configure), and what never goes into a question.

## 1. Login with sign-up and password reset (split into 5)

A login feature holds several separate weaknesses. One broad question gets a general answer; five narrow ones get answers you can build and test.

Good, asked one at a time:
1. "In an Express app with MongoDB, how should I generate password reset tokens so they cannot be guessed, and how do I test that?"
2. "In an Express app with MongoDB, how should I store password reset tokens so they cannot be leaked, and how do I test that?"
3. "In an Express app with MongoDB, how should I expire password reset tokens so they cannot be reused, and how do I test that?"
4. "In an Express app using express-session, how do I prevent session fixation and set the session cookie flags correctly after a successful login?"
5. "How do I protect an Express login endpoint against brute-force and credential-stuffing attacks without locking real users out, and how do I test it?"

Further points, only after asking the user (over budget): "Which password hashing algorithm and settings should a Node.js app use for user passwords?" and "How do I prevent NoSQL operator injection in a MongoDB login query in Express?"

Bad: "How do I make my login, sign-up and password reset secure?" (five topics in one; the answer will be general)

## 2. Profile picture upload

Good:
- "In a Flask app, how do I check that an uploaded profile picture really is a picture and stop file-type tricks such as a script disguised with a picture file extension, or a vector graphic that carries script?"
- "In a Flask app, how do I choose the stored filename and folder for user uploads so a crafted filename cannot cause path traversal or overwrite other files?"

Bad: "Is file upload safe in Flask?" (no feature, no weakness)

## 3. Returning a record by id (access control, IDOR)

Good: "In a Node.js Express API with Postgres, how do I make sure GET /api/invoices/:id only returns invoices that belong to the logged-in user (IDOR), and how do I test it?"

Bad: "Here is my invoices.js, is it secure? [300 lines of code]" (long code; describe it instead)

## 4. Fetching a URL the customer gives (SSRF)

Good:
- "In a Python service using requests, how do I safely fetch a customer-supplied webhook URL without allowing SSRF to internal addresses or cloud metadata endpoints?"
- "How do I stop DNS rebinding and redirects from bypassing an SSRF check in a Python requests-based webhook sender?" (a different weakness of the same feature, so a separate question)

Bad: "How do I stop our webhooks from reaching 10.2.0.15 and billing.internal?" (internal addresses and host names never go into a question)

## 5. Search box (SQL injection)

Good: "In a PHP app using PDO with MySQL, how do I confirm and fix SQL injection in a search parameter that returns a database error when it contains a single quote, and how do I test it safely?"

Bad: "Why does https://staging.example.com/search?q=' crash?" (a URL of the user's system; give the stack and the symptom instead)

## 6. Showing user-written content (XSS)

Good: "In a React app that shows user comments containing basic formatting, how do I render them without XSS, and is dangerouslySetInnerHTML with a sanitizer safe?"

Bad: "XSS?" (no stack, no feature)

## 7. Running a command-line tool on user input (command injection)

Good: "In a Node.js app that runs ffmpeg on a user-uploaded file name, how do I prevent command injection through the file name or options?"

Bad: "How do I run shell commands safely in every language?" (no stack, too broad)

## 8. File download by name (path traversal)

Good: "In a Spring Boot app with an endpoint that downloads a file by name from one folder, how do I prevent path traversal, including encoded forms, and how do I test it?"

Bad: "Fix path traversal and also add rate limiting and logging to my download endpoint." (three topics; ask only about the security weakness)

## 9. API tokens (JWT)

Good: "In a Node.js Express API that uses the jsonwebtoken library, how should I verify JWTs so that algorithm confusion and the 'none' algorithm are rejected?"

Bad: "Is this token OK? eyJhbGciOiJIUzI1NiIs..." (never send a real token, key or secret)

## 10. Receiving webhooks from a payment provider

Good: "In a Django app receiving signed webhooks from a payment provider, how do I verify the HMAC signature and stop replayed events?"

Bad: "Our webhook secret is whsec_... how do I check signatures?" (a secret in the question)

## 11. A search page that shows the query back (reflected XSS)

Good: "In an Express app (JavaScript) with a GET /search page that shows 'Results for: <q>' from the query string in the HTML and in the search box's value attribute, how do I prevent reflected XSS, and how do I test it?"

Bad: "Is my escapeHtml function OK? [the function]" (long code; describe what it escapes instead: "a hand-written escape that replaces &, <, > and double quotes")

## 12. Loading a job or message file with pickle or YAML (insecure deserialization)

Good: "In a Python CLI that loads a job file passed on the command line with pickle, how do I prevent code execution from a crafted file, and how do I test it?"

Bad: "Is pickle safe?" (no feature, no stack)

## 13. Other situations: change, migrate, choose, review and configure

Change:
Good: "In a Django app, an existing invoice list view filters rows by the logged-in user's id. I am adding an admin view that lists all invoices. What broken access control risk does this add, and how do I test that the existing owner check still holds?"
Bad: "Add an admin view to my Django app securely." (too broad)

Migrate:
Good: "In an Express app, I am moving profile rendering from hand-built HTML strings to a template engine with auto-escaping. How do I keep stored XSS protection working for existing bios, and how do I test it?"
Bad: "How do I prevent XSS in Express after switching template engines? [the old and new template files]" (long code pasted)

Choose:
Good: "In a React app served by Express, which Content-Security-Policy setting should I use for the app's pages to prevent XSS through injected scripts?"
Bad: "What is the best security setting for my web app?" (no stack, too broad)

Review:
Good: "In a Django app, a change adds a catch-all exception handler that returns the exception message in the JSON response. Which mishandled exceptional conditions weakness should I check for, and how do I test it?"
Bad: "Review this pull request for security problems. [diff]" (too broad, long code pasted)

Configure:
Good: "In Django's settings module, how do I prevent security misconfiguration when preparing the app for production, and how do I test it?"
Bad: "Set DEBUG to false so my site is secure." (no stack, no weakness)

## Precision rows

| Task you are about to write | Call? | Why |
|---|---|---|
| Contact form that stores input and returns a static thank-you page | No | stored, never rendered |
| Contact form that renders the stored message back into HTML, even with escaping specified | Yes, stored XSS | input reaches HTML |
| CLI or worker that loads a job or message file with `pickle` or `yaml.load` | Yes, insecure deserialization | untrusted data reaches a deserializer |
| Upload saved under a client-supplied filename | Yes, path traversal | input reaches a path |
| Fetching a URL the user supplies (webhook, link preview, import) | Yes, SSRF | input reaches an outbound URL |

## Never in a question

Passwords, API keys, tokens, webhook secrets, private keys, internal host names, IP addresses, URLs of the user's systems, customer names, email addresses or other personal data, and long code. Describe them in words: "a staging search page", "the session cookie", "a 40-line login handler that builds a query from the request body".
