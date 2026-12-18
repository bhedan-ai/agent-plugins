These show the shape of a good question; do not copy them word for word.
Reference list and edition: Chrome: Stay secure (Manifest V3)
Test targets: Jest for extension logic, and Puppeteer or Playwright with Chromium loading the unpacked extension.

Each good question names one weakness, the stack and the feature, and asks how to prevent, fix, verify, review or configure and test it. Each bad one shows a common mistake. Replace the stack in the examples with the project's manifest version, framework and browser target.

Contents: 1 content script asking the service worker to fetch a URL, 2 externally_connectable messages from other extensions, 3 host permissions, 4 rendering fetched text with innerHTML, 5 web-accessible resources, 6 content scripts passing arbitrary arguments to extension APIs, 7 configuring a content script match, 8 content scripts passing arbitrary URLs in messages, and what never goes into a question.

## 1. A content script asking the service worker to fetch a URL (privileged action from a content script)

Name the sender (the content script) and the privileged step (the fetch).
Good: "In a Manifest V3 Chrome extension, how do I prevent a content script from making the service worker fetch arbitrary URLs, and how do I test it?"

Bad: "How do I make my Chrome extension secure?" (too broad)

## 2. Handling messages from other extensions (externally_connectable and onMessageExternal sender checks, fix a finding)

The report names the handler; the question asks how to confirm and test the fix.
Good: "A scan reported missing onMessageExternal sender checks in a Manifest V3 Chrome extension that handles externally_connectable messages from other extensions. How do I confirm it is real, fix it, and test the fix?"

Bad: "Is chrome.runtime.onMessageExternal safe?" (no stack, no feature)

## 3. Running a content script on all sites (over-broad host permissions)

Say which site the script runs on now and what the change adds.
Good: "In a Manifest V3 Chrome extension, an existing content script only runs on one site. I am changing it to run on all sites for a new reader feature. What over-broad host permissions risk does this add, and how do I test that pages outside the feature are not touched?"

Bad: "Give my extension access to all sites, it's fine." (no weakness, no stack)

## 4. Rendering fetched article text in a popup (innerHTML in extension pages)

Describe the rendered content and the API used, without pasting the page.
Good: "In a Manifest V3 extension, a change renders fetched article text into a popup page with innerHTML. Which innerHTML in extension pages weakness should I check for, and how do I test it?"

Bad: "Review my popup page for XSS and check permissions too. [HTML file]" (two weaknesses, long code pasted)

## 5. Checking web-accessible resources (web-accessible resources)

The verify question states the current manifest rule and asks if it is enough.
Good: "In a Manifest V3 extension, web_accessible_resources lists only one static file for matching pages. Is that enough to prevent web-accessible resources exposure, and how do I test it?"

Bad: "Is web_accessible_resources safe?" (no stack, no feature)

## 6. Content script passing arbitrary arguments to an extension API (fix a finding)

The report names the boundary crossed; the question asks for a regression test.
Good: "A bug bounty report says a content script in a Manifest V3 Chrome extension can pass arbitrary arguments to a privileged extension API. How do I confirm it is real, fix it, and test the fix?"

Bad: "The report says my content script is dangerous, fix it." (no weakness, no stack)

## 7. Configuring a content script match for one site (over-broad host permissions)

A configure question names the manifest section and the single site.
Good: "In a Manifest V3 Chrome extension manifest, how do I prevent over-broad host permissions when adding a content script for one site, and how do I test it?"

Bad: "How do I add a content script safely?" (no stack, no feature)

## 8. Content script passing arbitrary URLs in messages (content scripts passing arbitrary URLs or arguments to extension APIs)

Ask how the message handler will accept only known URLs from the sender.
Good: "In a Manifest V3 Chrome extension, how do I prevent a content script from passing arbitrary URLs to chrome.runtime.sendMessage handlers, and how do I test it?"

Bad: "How do I make messaging between my content script and service worker safe?" (no stack, no feature)

## Never in a question

Passwords, API keys, tokens, extension signing keys, private keys, internal host names, IP addresses, URLs of the user's systems, customer names, email addresses or other personal data, and long code. Describe them in words: "a packed build of the extension", "the service worker message handler", "a 30-line content script that sends the page URL to the extension".
