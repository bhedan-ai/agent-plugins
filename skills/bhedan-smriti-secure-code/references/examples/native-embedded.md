These show the shape of a good question; do not copy them word for word.
Reference list and edition: CWE Top 25 2025
Test targets: GoogleTest or CMocka for unit tests, AddressSanitizer and UndefinedBehaviorSanitizer builds, Valgrind, libFuzzer or AFL++ for fuzzing, and cargo test or Miri for unsafe Rust.

Each good question names one weakness, the stack and the feature, and asks how to prevent, fix, verify, review, choose or migrate and test it. Each bad one shows a common mistake. Replace the stack in the examples with the project's language, build system and libraries.

Contents: 1 parsing a length-prefixed packet, 2 reading a variable-length field, 3 use after free in a parser, 4 copying a device name with strcpy, 5 checking a bounded copy into std::array, 6 handling a missing lookup result, 7 moving a parser from C pointers to Rust slices, 8 choosing a bounds-checked string library, and what never goes into a question.

## 1. Parsing a length-prefixed packet from a socket (heap buffer overflow)

Name the input source, the length field and the buffer that receives the copy.
Good: "In C, how do I prevent a heap buffer overflow when parsing a length-prefixed packet from a socket, and how do I test it?"

Bad: "Here is my packet parser, is it safe? [200 lines of C]" (long code pasted)

## 2. Reading a variable-length field from a fixed buffer (out-of-bounds read)

Say what the decoder reads now and where the new length comes from.
Good: "In C, an existing decoder reads a packet header from a fixed-size buffer. I am changing it to read a variable-length field whose length comes from the packet. What out-of-bounds read risk does this add, and how do I test that the existing bounds check still holds?"

Bad: "How do I stop buffer overflows in C?" (too broad)

## 3. A parser that frees a node while a sibling still points to it (use after free, fix a finding)

The report describes the lifetime bug; the question asks how to confirm and fix it.
Good: "A scan reported use after free in a C parser that frees a node while a sibling still points to it. How do I confirm it is real, fix it, and test the fix?"

Bad: "My C code has a memory bug, fix it." (too broad, no weakness)

## 4. Copying a device name from a config file into a local array (stack buffer overflow)

Describe the copy call and the source of the input without pasting the function.
Good: "In C, a change copies a device name from a config file into a fixed local char array with strcpy. Which stack buffer overflow weakness should I check for, and how do I test it?"

Bad: "Review this string copy, it's only a config change." (no weakness)

## 5. Checking a bounded copy into std::array (classic buffer overflow)

The verify question states the check already in place and asks if it is enough.
Good: "In C++, a function copies a field into a fixed-size std::array after checking the length against the array size. Is that enough to prevent classic buffer overflow, and how do I test it?"

Bad: "Is my buffer copy safe?" (no stack, no feature)

## 6. A lookup that returns no match (NULL pointer dereference)

Name the lookup result and where it is used after the check.
Good: "In C, how do I prevent a NULL pointer dereference when a lookup function returns no match during device enumeration, and how do I test it?"

Bad: "How do I handle NULL in C safely?" (too broad)

## 7. Moving a packet parser from C pointers to Rust slices (migrate)

Name the old and new representations so the answer covers the boundary.
Good: "In Rust, I am moving a packet parser from C pointer arithmetic to safe slices. How do I keep bounds checking working across the boundary, and how do I test it?"

Bad: "Is unsafe Rust safe?" (no stack, too broad)

## 8. Choosing a bounds-checked string library in C (out-of-bounds write)

A choose question names the purpose and the parsing code that will use it.
Good: "In C, which bounds-checked string library should I use for parsing untrusted network fields to prevent out-of-bounds write?"

Bad: "What is the safest string library?" (no stack, no feature)

## Never in a question

Passwords, API keys, tokens, signing keys, internal host names, IP addresses, URLs of the user's systems, customer names, email addresses or other personal data, and long code. Describe them in words: "a firmware build from the release branch", "the packet length field", "a 40-line parser that copies payload bytes into a fixed heap buffer".
