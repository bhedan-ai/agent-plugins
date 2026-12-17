These show the shape of a good question; do not copy them word for word.
Reference list and edition: React Native security guide, MASVS v2.1
Test targets: Jest and Detox for React Native; flutter_test and integration_test for Flutter.

Each good question names one weakness, the stack and the feature, and asks how to prevent, fix, verify, choose or migrate and test it. Each bad one shows a common mistake. Replace the stack in the examples with the project's framework and language.

Contents: 1 OAuth login with PKCE, 2 moving tokens out of AsyncStorage, 3 password reset deep link carrying a token, 4 secrets in the app bundle, 5 certificate pinning, 6 tokens reported in AsyncStorage, 7 pinning gap reported by a pen test, 8 loading a third-party API key at build time, and what never goes into a question.

## 1. OAuth login in React Native (OAuth redirects without PKCE)

One question for the redirect flow; encryption and pinning are separate questions.
Good: "In React Native, how do I implement OAuth login with PKCE so an intercepted redirect code is useless, and how do I test it?"

Bad: "In React Native, how do I make OAuth login secure, encrypt AsyncStorage and add certificate pinning?" (three weaknesses)

## 2. Moving tokens out of AsyncStorage (AsyncStorage for tokens)

Name the old store and the new one so the answer removes the leftover copy.
Good: "In React Native, I am moving refresh token storage from AsyncStorage to a native Keychain or Keystore module. How do I keep the token protected during the move without leaving an old copy in AsyncStorage, and how do I test it?"

Bad: "Is AsyncStorage safe for tokens?" (no stack, no feature)

## 3. A password reset deep link carrying a token (deep links carrying sensitive data)

Say what the route handles now and what the link will carry after the change.
Good: "In a Flutter app, an existing route parses deep links for password reset. I am changing it to include a one-time token in the link. What deep links carrying sensitive data risk does this add, and how do I test it?"

Bad: "Here is our deep link handler, is it secure? [60 lines of Dart]" (long code pasted, no stack)

## 4. Checking how secrets are bundled (secrets in the app bundle)

The verify question describes how the value is loaded and asks if that is enough.
Good: "In a React Native app, the API base URL and a signing secret are loaded from a .env file bundled at build time. Is that enough to prevent secrets in the app bundle, and how do I test it?"

Bad: "Our signing secret is sk_test_1234, can I keep it in the React Native bundle?" (secret in the question)

## 5. Certificate pinning in Flutter (missing pinning)

A choose question names the HTTP client and the platform it runs on.
Good: "In a Flutter app, which certificate pinning library should I use for the API client to prevent missing pinning?"

Bad: "How do I pin certificates?" (no stack, no feature)

## 6. Refresh tokens reported in AsyncStorage (fix a finding)

The fix question starts from the report and asks for a regression test.
Good: "A scan reported refresh tokens stored in AsyncStorage in a React Native app. How do I confirm it is real, fix it, and test the fix?"

Bad: "Fix the AsyncStorage finding." (no stack, no weakness)

## 7. A pen test that reports missing pinning (fix a finding)

Describe what the client currently accepts instead of pasting the network config.
Good: "A pen test reported missing pinning in a Flutter app whose API client accepts any certificate from its API domain. How do I confirm it is real, fix it, and test the fix?"

Bad: "The pen test says our Flutter app needs pinning, fix it." (no weakness)

## 8. Loading a third-party API key at build time (secrets in the app bundle)

Say which value is bundled and when it is loaded; never include the key itself.
Good: "In a React Native app, how do I prevent secrets in the app bundle when loading a third-party API key at build time, and how do I test it?"

Bad: "How do I hide my API key in a React Native app?" (no stack, no feature)

## Never in a question

Passwords, API keys, tokens, signing secrets, private keys, internal host names, IP addresses, URLs of the user's systems, customer names, email addresses or other personal data, and long code. Describe them in words: "a release build of the app", "the refresh token", "a 40-line deep link handler that reads a token from the route".
