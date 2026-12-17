These show the shape of a good question; do not copy them word for word.
Reference list and edition: OWASP IoT Top 10 2018 (still the listed edition)
Test targets: unit and integration tests on a development board or in QEMU with the vendor test harness (for example Unity in ESP-IDF or ztest in Zephyr), plus host-side tests for parsing and signature checks

# IoT devices and firmware: question examples

Replace the stack and feature with the user's real one. Each good question names one weakness, the stack and the feature. The situation is shown in brackets before each good question. Bad questions show a common mistake with the reason in brackets.

## 1. First-boot defaults and provisioning (weak, guessable or hardcoded passwords; insecure defaults)

Good [build]:
- "In ESP-IDF firmware, how do I prevent weak or hardcoded default credentials when provisioning a new device for the first time, and how do I test it?"

Good [configure]:
- "In Zephyr firmware, how do I prevent insecure defaults when adding a factory reset that restores the stored Wi-Fi settings, and how do I test it?"

Bad: "In ESP-IDF, how do I prevent weak default passwords, lock down the debug console and add secure boot?" [three weaknesses in one question; ask one at a time]

## 2. OTA firmware update (insecure update mechanism)

Good [fix-finding]:
- "A scan reported an insecure update mechanism in ESP-IDF firmware whose OTA client downloads an image over plain HTTP and checks only a version number. How do I confirm it is real, fix it, and test the fix?"

Good [verify]:
- "In ESP-IDF firmware, the OTA client checks an image by comparing a SHA-256 hash sent in the same download response. Is that enough to prevent a tampered update image, and how do I test it?"

Good [choose]:
- "In ESP-IDF firmware, which signature scheme should I use to verify OTA update images to prevent a forged update?"

Good [choose]:
- "In ESP-IDF firmware, which key storage should I use for the OTA verification key to prevent a forged update?"

Bad: "Is OTA safe?" [no stack, no feature, no weakness]

## 3. Local network services (insecure network services)

Good [review]:
- "In firmware for an ESP32 board, a change adds an HTTP endpoint on port 80 that accepts control commands without authentication for factory testing. Which insecure network services weakness should I check for, and how do I test it?"

Good [change]:
- "In an ESP-IDF device, an existing local TCP control service currently accepts commands only on the device's own setup hotspot. I am changing it to also listen on the customer's Wi-Fi network. What insecure network services risk does this add, and how do I test that the existing protection still holds?"

Bad: "In ESP-IDF, how do I make the local web server secure?" [no feature, no weakness named, no test]

## 4. Telemetry and stored configuration (insecure data transfer and storage)

Good [migrate]:
- "In Zephyr firmware, I am moving sensor telemetry uploads from plain MQTT to MQTT over TLS. How do I keep the telemetry confidential in transit, and how do I test it?"

Good [build]:
- "In Zephyr firmware, how do I prevent insecure data storage when saving Wi-Fi credentials to flash, and how do I test it?"

Bad: "Our sensor uploads to mqtt.plant.internal:1883, how do I secure it?" [an internal host name and URL of the user's system never go in a question]

## 5. Secrets in the firmware image (weak, guessable or hardcoded passwords)

Good [fix-finding]:
- "A security review reported a hardcoded service password in an ESP-IDF firmware image built from a committed configuration file. How do I confirm it is real, fix it, and test the fix?"

Good [review]:
- "In an embedded C firmware repository, a change adds a build script that writes a fixed device password into the binary at compile time. Which hardcoded password weakness should I check for, and how do I test it?"

Bad: "Our production Wi-Fi password is F@ctory2024, how do I stop it shipping in the image?" [a real secret in the question; describe it in words instead]

## 6. Device secrets on the hardware (insecure data storage)

Good [verify]:
- "In firmware for a microcontroller, device keys are stored in a flash partition that the debug UART can read. Is that enough to prevent insecure data storage, and how do I test it?"

Good [fix-finding]:
- "A pentest reported that an ESP32 device exposes stored credentials over its serial debug port. How do I confirm it is real, fix it, and test the fix?"

Bad: "is disabling the debug port enough for storage security?" [no stack, no feature, no test]

## Never in a question

Passwords, API keys, tokens, webhook secrets, private keys, internal host names, IP addresses, URLs of the user's systems, customer names, email addresses or other personal data, and long code. Describe them in words: "a device provisioning payload", "the stored Wi-Fi password", "a 40-line OTA image header parser".
