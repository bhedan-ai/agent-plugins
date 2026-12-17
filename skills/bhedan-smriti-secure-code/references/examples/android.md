These show the shape of a good question; do not copy them word for word.
Reference list and edition: MASVS v2.1, Android security risks
Test targets: Espresso or Robolectric on an emulator.

Each good question names one weakness, the stack and the feature, and asks how to prevent, fix, verify, choose or migrate and test it. Each bad one shows a common mistake. Replace the stack in the examples with the project's Kotlin or Java setup and libraries.

Contents: 1 deep link into a WebView, 2 exported Activity forwarding a nested intent, 3 adding a JavaScript bridge, 4 checking a PendingIntent, 5 moving files off external storage, 6 extracting a backup archive, 7 sorting notes by a user-supplied column, 8 network security configuration for cleartext traffic, 9 custom TLS trust settings, and what never goes into a question.

## 1. A deep link that opens a WebView (unsafe URI loading)

State the source (a deep link) and the sink (the WebView) in the question.
Good: "In a Kotlin Android app, how do I prevent unsafe URI loading when a deep link passes a URL into a WebView, and how do I test it?"

Bad: "How do I make my WebView secure?" (no stack, too broad)

## 2. An exported Activity forwarding a nested intent (intent redirection, fix a finding)

The report names the component; the question asks how to confirm and test the fix.
Good: "A scan reported intent redirection in a Kotlin Android app where an exported Activity forwards a nested intent from its extras to another component. How do I confirm it is real, fix it, and test the fix?"

Bad: "My exported Activity is insecure, fix it." (no weakness)

## 3. Adding a JavaScript bridge to a WebView (WebView native bridges)

Say what the WebView loads now and what the bridge will expose after the change.
Good: "In a Kotlin Android app, an existing WebView loads only local HTML. I am adding a JavaScript interface that exposes a file-reading method to the page. What WebView native bridge risk does this add, and how do I test that remote content cannot call it?"

Bad: "Add a JS bridge and make sure it is safe, also check the deep links." (two weaknesses)

## 4. Checking a PendingIntent (PendingIntents)

A verify question describes the exact flags already in use.
Good: "In a Kotlin Android app, a PendingIntent is created with FLAG_IMMUTABLE and an explicit component. Is that enough to prevent PendingIntent hijacking, and how do I test it?"

Bad: "Is my PendingIntent okay?" (no stack, no feature)

## 5. Moving cached files off external storage (external storage)

The migrate question keeps the protection goal (no other app can read the files) in view.
Good: "In a Kotlin Android app, I am moving downloaded attachments from external storage to app-private internal storage. How do I keep the files private to the app without leaving readable copies behind, and how do I test it?"

Bad: "How do I store files safely on Android? [the old file helper]" (too broad, long code pasted)

## 6. Extracting an uploaded backup archive (zip path traversal)

Describe the change in words instead of pasting the extraction code.
Good: "In a Kotlin Android app, a change extracts an uploaded backup archive into the app's cache folder. Which zip path traversal weakness should I check for, and how do I test it?"

Bad: "Is my unzip code safe? It's only a small change." (no weakness, no stack)

## 7. Sorting local notes by a user-supplied column (SQL injection)

Name the database layer and say which part of the query changes.
Good: "In a Kotlin Android app using SQLite, an existing query filters notes by a bound parameter. I am changing it to accept a user-supplied sort column. What SQL injection risk does this add, and how do I test that the existing protection still holds?"

Bad: "How do I prevent SQL injection in Android?" (no stack, no feature)

## 8. Network security configuration for cleartext traffic (cleartext traffic)

Ask which setting fits the new host rather than asking to weaken the build.
Good: "In a Kotlin Android app, which network security configuration should I use for a new API host to prevent cleartext traffic, and how do I test it?"

Bad: "Can I set usesCleartextTraffic to true and still be safe?" (no stack, no feature)

## 9. Custom TLS trust settings (unsafe TrustManager or HostnameVerifier)

Ask about one trust decision; do not ask to accept all certificates.
Good: "In a Kotlin Android app using OkHttp, how do I prevent an unsafe TrustManager or HostnameVerifier from accepting any certificate for the API host, and how do I test it?"

Bad: "Can I trust all certificates in my app?" (no stack, no feature, asks for the insecure path)

## Never in a question

Passwords, API keys, tokens, signing keys, internal host names, IP addresses, URLs of the user's systems, customer names, email addresses or other personal data, and long code. Describe them in words: "a release build of the app", "the login token", "a 30-line Activity that reads an extras bundle and starts another component".
