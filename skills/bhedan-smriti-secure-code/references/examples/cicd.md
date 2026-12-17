These show the shape of a good question; do not copy them word for word.
Reference list and edition: OWASP Top 10 CI/CD Security Risks
Test targets: a dry-run workflow on a fork with harmless test input, and actionlint for GitHub Actions workflow syntax

# CI/CD pipelines: question examples

Replace the CI system, stack and pipeline step with the user's real one. Each good question names one weakness, the tool and the feature. The situation is shown in brackets before each good question. Bad questions show a common mistake with the reason in brackets.

## 1. Untrusted values in shell steps (script injection)

Good [configure]:
- "In GitHub Actions, how do I prevent script injection when a workflow uses the PR title in a run step, and how do I test it?"

Good [build]:
- "In a GitHub Actions workflow for a new release job, how do I prevent script injection when passing the branch name to a shell step, and how do I test it?"

Bad: "In GitHub Actions, how do I prevent script injection when using a PR title in a run step and also reduce workflow permissions?" [two weaknesses; ask one at a time]

## 2. Jobs triggered by fork pull requests (poisoned pipeline execution)

Good [review]:
- "In a GitHub Actions workflow, a change adds a pull_request_target job that checks out the PR branch. Which poisoned pipeline execution weakness should I check for, and how do I test it?"

Good [verify]:
- "In GitHub Actions, a pull_request_target job checks out the PR branch but runs only a script from the base branch. Is that enough to prevent poisoned pipeline execution, and how do I test it?"

Bad: "How do I stop a fork PR from stealing secrets?" [no CI tool named, no feature, no test]

## 3. Third-party actions (dependency chain abuse)

Good [choose]:
- "In GitHub Actions, which pinning method should I use for third-party actions to prevent dependency chain abuse?"

Good [change]:
- "In a GitHub Actions workflow, an existing build job currently runs only actions from the same repository pinned to commit SHAs. I am changing it to use a third-party action from the marketplace. What dependency chain abuse risk does this add, and how do I test that the existing protection still holds?"

Bad: "In GitHub Actions, which version of actions/checkout is safe, v4?" [asks for a version, no weakness named, no test]

## 4. Cloud credentials in pipeline jobs (credential hygiene)

Good [migrate]:
- "In GitHub Actions, I am moving deployment authentication from long-lived AWS access keys stored as repository secrets to OIDC federation. How do I keep the deployment role least privileged, and how do I test it?"

Good [configure]:
- "In GitLab CI, how do I prevent credential hygiene problems when passing a deployment token as a job variable to a shell script, and how do I test it?"

Bad: "Our AWS_SECRET_ACCESS_KEY for the deploy user is AKIA... how do I use it in GitHub Actions?" [a real key in the question; describe it in words instead]

## 5. Workflow permissions and deployment approval (identity and access; flow control)

Good [change]:
- "In a GitHub Actions workflow, an existing build job currently runs with read-only GITHUB_TOKEN permissions and only reads the repository. I am changing it to publish a container image to a registry. What identity and access risk does this add, and how do I test that the existing protection still holds?"

Good [configure]:
- "In GitLab CI, how do I prevent a flow control gap when configuring a protected production environment that deploys from the main branch, and how do I test it?"

Bad: "In GitLab CI, who should be allowed to approve production deploys?" [asks for a policy, no weakness named, no test]

## 6. Published build artifacts (artifact integrity)

Good [fix-finding]:
- "A scan reported that a release workflow publishes build artifacts without signing or a digest check, in a GitHub Actions pipeline for a Go service. How do I confirm it is real, fix it, and test the fix?"

Good [verify]:
- "In GitHub Actions, a release workflow uploads artifacts and records a SHA-256 digest in the job log before deployment downloads them. Is that enough to prevent artifact integrity problems, and how do I test it?"

Bad: "In GitHub Actions, how do I upload artifacts to the release page?" [a build question, not a security weakness]

## 7. Access granted to external services (third-party services)

Good [review]:
- "In a GitHub Actions workflow, a change grants a third-party release service a personal access token with write access to the repository. Which third-party services weakness should I check for, and how do I test it?"

Good [verify]:
- "In GitHub Actions, a workflow sends a deployment event to an external monitoring service using a token scoped to that service only. Is that enough to prevent third-party services risk, and how do I test it?"

Bad: "Should we trust a marketplace action or copy it into our repository?" [general advice question; no stack detail, no weakness, no test]

## Never in a question

Passwords, API keys, tokens, webhook secrets, private keys, internal host names, IP addresses, URLs of the user's systems, customer names, email addresses or other personal data, and long code. Describe them in words: "a staging workflow", "the deployment token", "a 40-line shell step that interpolates a PR title".
