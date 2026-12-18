These show the shape of a good question; do not copy them word for word.
Reference list and edition: CWE Top 25 2025, LLM Top 10 2026 (supply chain)
Test targets: automated tests with crafted untrusted files and a dummy checkpoint saved to a temporary local path, and checks that the loader rejects them

# Data and ML work: question examples

Replace the library, stack and work step with the user's real one. Each good question names one weakness, the stack and the feature. The situation is shown in brackets before each good question. Bad questions show a common mistake with the reason in brackets.

## 1. Loading a model checkpoint (untrusted pickled models or datasets; code injection)

Good [build]:
- "In PyTorch, how do I prevent code execution when loading a model checkpoint from an outside source, and how do I test it?"

Good [fix-finding]:
- "A scan reported untrusted pickle deserialization in a PyTorch training job that loads checkpoints from a shared storage location. How do I confirm it is real, fix it, and test the fix?"

Good [verify]:
- "In PyTorch, a training job loads every checkpoint with the loader's safe mode, including checkpoints obtained from outside the team. Is that enough to prevent code execution from a crafted checkpoint, and how do I test it?"

Bad: "Is it safe to load a checkpoint?" [no feature, no stack detail, no test]

## 2. Loading a pickled dataset (untrusted pickled models or datasets)

Good [migrate]:
- "In a Python ML job, I am moving dataset loading from pickle files to Parquet. How do I keep existing schema checks working, and how do I test it?"

Good [build]:
- "In a Python data job using pandas, how do I prevent code execution when loading a pickle file from a shared uploads folder, and how do I test it?"

Bad: "How do I load a pickle file safely in Python?" [no feature, no stack detail, no test]

## 3. Loading a job configuration file (code injection)

Good [fix-finding]:
- "A scan reported code injection in a Python preprocessing job that loads a job configuration with the YAML loader in its default mode. How do I confirm it is real, fix it, and test the fix?"

Good [verify]:
- "In a Python ML job, job configuration is loaded with the loader's safe mode from a path supplied on the command line. Is that enough to prevent code injection, and how do I test it?"

Bad: "In Python, how do I fix unsafe YAML and also hide the API keys in my config?" [two topics; ask one weakness at a time]

## 4. Queries built in a notebook or load job (SQL built from parameters)

Good [change]:
- "In a Python data job using pandas and a PostgreSQL database, an existing load routine currently builds its INSERT statement from a fixed list of column names. I am changing it to include column names from the input CSV header. What SQL built from parameters risk does this add, and how do I test that the existing protection still holds?"

Good [review]:
- "In a Jupyter notebook used for reporting, a change builds a query with string formatting that includes a date value from a cell variable. Which SQL built from parameters weakness should I check for, and how do I test it?"

Bad: "How do I stop SQL injection in my notebook?" [no language or database, no feature, no test]

## 5. Credentials in notebooks (secrets in notebooks)

Good [fix-finding]:
- "A repository scan reported a cloud API token committed in a Jupyter notebook cell used for training. How do I confirm it is real, fix it, and test the fix?"

Good [review]:
- "In a Jupyter notebook committed to a data science repository, a change adds a cell that reads a database password from a string literal. The aim is to run the notebook on a new laptop. Which secrets in notebooks weakness should I check for, and how do I test it?"

Bad: "Our notebook has an API key typed into the first cell, is that OK?" [names a secret in the question; describe it in words instead]

## 6. Models and datasets from outside sources (supply chain)

Good [choose]:
- "In a Python model library, which revision or hash setting should I use for an outside model file to prevent supply chain attacks, and how do I test it?"

Good [configure]:
- "In a Python ML job, how do I prevent supply chain risk when loading a model file from an outside source at startup, and how do I test it?"

Bad: "In a Python model library, how do I load a model file quickly?" [asks for speed, no security weakness or test]

## Never in a question

Passwords, API keys, tokens, webhook secrets, private keys, internal host names, IP addresses, URLs of the user's systems, customer names, email addresses or other personal data, and long code. Describe them in words: "a dataset path", "the notebook's API token", "a 40-line loader that reads a pickle file".
