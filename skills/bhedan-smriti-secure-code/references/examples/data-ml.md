These show the shape of a good question; do not copy them word for word.
Reference list and edition: CWE Top 25 2025, LLM Top 10 2026 (supply chain)
Test targets: pytest tests with synthetic untrusted artifacts (a crafted pickle file, a dummy checkpoint saved to a temporary local path) and assertions that the loader rejects them

# Data and ML pipelines: question examples

Replace the library, stack and pipeline step with the user's real one. Each good question names one weakness, the stack and the feature. The situation is shown in brackets before each good question. Bad questions show a common mistake with the reason in brackets.

## 1. Loading a model checkpoint (untrusted pickled models or datasets; code injection)

Good [build]:
- "In PyTorch, how do I prevent code execution when loading a model checkpoint downloaded from a public hub, and how do I test it?"

Good [fix-finding]:
- "A scan reported untrusted pickle deserialization in a PyTorch training script that loads checkpoints from a shared storage bucket. How do I confirm it is real, fix it, and test the fix?"

Good [verify]:
- "In PyTorch, a training script calls torch.load with weights_only=True on every checkpoint, including checkpoints downloaded from a public hub. Is that enough to prevent code execution from a crafted checkpoint, and how do I test it?"

Bad: "Is torch.load safe?" [no feature, no stack detail, no test]

## 2. Loading a pickled dataset (untrusted pickled models or datasets)

Good [migrate]:
- "In a Python ML pipeline, I am moving dataset loading from pickle files to Parquet. How do I keep existing schema checks working, and how do I test it?"

Good [build]:
- "In a Python data pipeline using pandas, how do I prevent code execution when loading a pickle file from a shared uploads folder, and how do I test it?"

Bad: "How do I load a pickle file safely in Python?" [no feature, no stack detail, no test]

## 3. Loading a job configuration file (code injection)

Good [fix-finding]:
- "A scan reported code injection in a Python preprocessing script that loads a job configuration with yaml.load and the default loader. How do I confirm it is real, fix it, and test the fix?"

Good [verify]:
- "In a Python ML script, job configuration is loaded with yaml.safe_load from a path supplied on the command line. Is that enough to prevent code injection, and how do I test it?"

Bad: "In Python, how do I fix unsafe YAML and also hide the API keys in my config?" [two topics; ask one weakness at a time]

## 4. Queries built in a notebook or load script (SQL built from parameters)

Good [change]:
- "In a Python data pipeline using pandas and a PostgreSQL database, an existing load function currently builds its INSERT statement from a fixed list of column names. I am changing it to include column names from the input CSV header. What SQL built from parameters risk does this add, and how do I test that the existing protection still holds?"

Good [review]:
- "In a Jupyter notebook used for reporting, a change builds a query with an f-string that includes a date value from a cell variable. Which SQL built from parameters weakness should I check for, and how do I test it?"

Bad: "How do I stop SQL injection in my notebook?" [no language or database, no feature, no test]

## 5. Credentials in notebooks (secrets in notebooks)

Good [fix-finding]:
- "A repository scan reported a cloud API token committed in a Jupyter notebook cell used for training. How do I confirm it is real, fix it, and test the fix?"

Good [review]:
- "In a Jupyter notebook committed to a data science repository, a change adds a cell that reads a database password from a string literal so the notebook runs on a new laptop. Which secrets in notebooks weakness should I check for, and how do I test it?"

Bad: "Our notebook has api_key = 'sk-live-...' in the first cell, is that OK?" [pastes a secret into the question; describe it in words instead]

## 6. Downloaded models and datasets (supply chain)

Good [choose]:
- "In a Hugging Face Transformers pipeline, which repository revision or hash setting should I use for a downloaded model to prevent supply chain attacks?"

Good [configure]:
- "In a Python ML project's download script, how do I prevent supply chain risk when fetching a model from a public hub at training start, and how do I test it?"

Bad: "In Hugging Face, how do I download a model quickly?" [asks for speed, no security weakness or test]

## Never in a question

Passwords, API keys, tokens, webhook secrets, private keys, internal host names, IP addresses, URLs of the user's systems, customer names, email addresses or other personal data, and long code. Describe them in words: "a dataset path", "the notebook's API token", "a 40-line loader that reads a pickle file".
