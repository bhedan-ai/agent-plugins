These show the shape of a good question; do not copy them word for word.
Reference list and edition: MASVS v2.1, MASTG iOS platform interaction, Apple ATS keys, Apple kSecAttrAccessible
Test targets: XCTest on a simulator.

Each good question names one weakness, the stack and the feature, and asks how to prevent, fix, verify, choose or migrate and test it. Each bad one shows a common mistake. Replace the stack in the examples with the project's Swift or Objective-C setup and libraries.

Contents: 1 moving token storage to the Keychain, 2 Face ID that only hides a screen, 3 custom URL scheme handler, 4 App Transport Security exception, 5 certificate pinning, 6 copying a code to the pasteboard, 7 sharing a token with an extension, 8 Keychain accessibility class, 9 a WKWebView loading untrusted URLs, and what never goes into a question.

## 1. Moving token storage from UserDefaults to the Keychain (migrate)

Name the old and the new storage so the answer covers the leftover copy.
Good: "In Swift, I am moving login token storage from UserDefaults to the Keychain. How do I keep the tokens protected during the move without leaving the old copies readable, and how do I test it?"

Bad: "Where should I store tokens in iOS?" (no stack, too broad)

## 2. A Face ID check that only hides a screen (local authentication that only gates a screen)

The question asks how the authentication unlocks the data, not only the screen.
Good: "In Swift, how do I make a Face ID check unlock a Keychain item instead of only hiding a screen, and how do I test it?"

Bad: "Is LocalAuthentication enough for my app?" (no stack, no feature)

## 3. A custom URL scheme handler (custom URL schemes and universal links)

Any app can open a custom scheme, so the question names that exposure.
Good: "In Swift, how do I prevent a custom URL scheme handler from accepting links from other apps that trigger sensitive actions, and how do I test it?"

Bad: "How do I stop URL scheme hijacking and also fix my ATS settings?" (two weaknesses)

## 4. An App Transport Security exception (fix a finding)

The finding names the Info.plist key; the question asks how to confirm and scope it.
Good: "A scan reported an App Transport Security exception that sets NSAllowsArbitraryLoads in a Swift iOS app's Info.plist, weakening all loads. How do I confirm it is real, fix it, and test the fix?"

Bad: "Is NSAllowsArbitraryLoads okay to use?" (no stack, no feature)

## 5. Certificate pinning (pinning)

A choose question names the HTTP client and the attack it should stop.
Good: "In Swift using URLSession, which certificate pinning approach should I use for the API client to prevent man-in-the-middle interception?"

Bad: "What's the best way to pin certificates?" (no stack)

## 6. Copying a one-time code to the clipboard (pasteboard)

The review question names the value and the system pasteboard it reaches.
Good: "In a Swift iOS app, a change copies a one-time code from a text field to UIPasteboard.general. Which pasteboard weakness should I check for, and how do I test it?"

Bad: "Review this pasteboard code. [20 lines of Swift]" (long code pasted)

## 7. Sharing a session token with a widget extension (app groups and extensions)

Say what the app group holds now and what it will share after the change.
Good: "In a Swift iOS app, an app group is currently used only for a shared cache. I am changing it to pass the session token to a widget extension. What app groups and extensions risk does this add, and how do I test it?"

Bad: "How do I share data between my app and widget securely?" (no stack, too broad)

## 8. Choosing a Keychain accessibility class (Keychain accessibility class)

Ask for the accessibility value by name and the condition it must survive.
Good: "In Swift, which kSecAttrAccessible value should I use when storing a refresh token in the Keychain so it is not readable after the device is locked?"

Bad: "How should I store the token? [my Keychain wrapper]" (no stack, long code pasted)

## 9. A WKWebView that loads untrusted URLs (unsafe WKWebView URL loading)

Name where the URL comes from and which content the WebView may load.
Good: "In a Swift iOS app, how do I prevent unsafe URL loading when a WKWebView loads links passed in from other apps, and how do I test it?"

Bad: "How do I make my WKWebView safe?" (no stack, too broad)

## Never in a question

Passwords, API keys, tokens, signing keys, certificates and private keys, internal host names, IP addresses, URLs of the user's systems, customer names, email addresses or other personal data, and long code. Describe them in words: "a simulator build of the app", "the refresh token", "a 30-line Keychain wrapper that stores a token with a fixed accessibility value".
