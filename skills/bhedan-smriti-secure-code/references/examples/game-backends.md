These show the shape of a good question; do not copy them word for word.
Reference list and edition: OWASP GameSec Framework
Test targets: server-side unit and integration tests that replay tampered client requests, and Unity Test Framework tests on the client

# Game backends and multiplayer: question examples

Replace the engine, server stack and game feature with the user's real one. Each good question names one weakness, the stack and the feature. The situation is shown in brackets before each good question. Bad questions show a common mistake with the reason in brackets.

## 1. In-game purchases (in-game purchase fraud; trusting the client)

Good [build]:
- "In a Unity game with a Node.js server, how do I validate a player's purchase request so a modified client cannot get items for free, and how do I test it?"

Good [verify]:
- "In a Unity game with a Node.js server, the purchase endpoint grants the item when the client reports that the store purchase screen completed. Is that enough to prevent in-game purchase fraud, and how do I test it?"

Bad: "In a Unity game, how do I stop players hacking the shop?" [no server stack, no feature, no weakness named, no test]

## 2. Movement and combat events from the client (unvalidated player actions)

Good [review]:
- "In a Unity multiplayer game with a Node.js server, a change makes the server accept the client's reported position as the player's position every tick. Which unvalidated player action weakness should I check for, and how do I test it?"

Good [build]:
- "In a Unity multiplayer game with a Node.js server, how do I prevent unvalidated player actions when the client sends a fire-weapon event with a target position, and how do I test it?"

Bad: "In a Unity game with a Node.js server, how do I validate player actions and stop wallhacks and speed hacks?" [three weaknesses; ask one at a time]

## 3. Shop pricing and item trading (economy and currency logic)

Good [change]:
- "In a Unity game with a Node.js server, an existing shop endpoint currently grants items only after a server-side price lookup. I am changing it to accept a client-provided price tier for regional pricing. What economy and currency logic risk does this add, and how do I test that the existing protection still holds?"

Good [verify]:
- "In a Unity game with a Node.js server, the trade endpoint checks that both players own the offered items but does not check for a second trade request from the same account in flight. Is that enough to prevent economy and currency logic problems, and how do I test it?"

Bad: "How do I stop players from duplicating gold?" [no stack, no feature, no test]

## 4. Player sessions and account linking (account takeover)

Good [migrate]:
- "In a Unity game with a Node.js server, I am moving session tokens from a custom identifier sent in the request body to short-lived signed tokens issued by the server. How do I keep session revocation working, and how do I test it?"

Good [review]:
- "In a Unity game with a Node.js server, a change links a new platform account to an existing game account using only the player's in-game username. Which account takeover weakness should I check for, and how do I test it?"

Bad: "Our player session token is tkn_9f2... how do I make login secure?" [a real token in the question, and two asks]

## 5. Leaderboard submissions (trusting the client)

Good [fix-finding]:
- "A scan reported trusting the client in a Unity game's leaderboard endpoint, where the submitted score is stored exactly as sent. How do I confirm it is real, fix it, and test the fix?"

Good [verify]:
- "In a Unity game with a Node.js server, a submitted score is stored only if it is below a maximum value configured on the server. Is that enough to prevent trusting the client for leaderboard scores, and how do I test it?"

Bad: "In a Node.js game server, how do I make the leaderboard cheat-proof?" [no engine or client stack, no specific weakness or feature]

## 6. Match result reporting (unvalidated player actions)

Good [choose]:
- "In a Unity game with a Node.js server, which server-side validation library should I use for match result reporting to prevent unvalidated player actions?"

Good [fix-finding]:
- "A scan reported unvalidated player actions in a Unity game's match result endpoint, which accepts the winning team id from the client. How do I confirm it is real, fix it, and test the fix?"

Bad: "In a Unity game, how do I report match results to my server?" [a plain implementation question; no weakness or test]

## Never in a question

Passwords, API keys, tokens, webhook secrets, private keys, internal host names, IP addresses, URLs of the user's systems, customer names, email addresses or other personal data, and long code. Describe them in words: "a purchase request", "the player's session token", "a 40-line endpoint that trusts a client price".
