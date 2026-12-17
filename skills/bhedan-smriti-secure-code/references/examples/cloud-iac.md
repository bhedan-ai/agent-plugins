These show the shape of a good question; do not copy them word for word.
Reference list and edition: OWASP Kubernetes Top 10 2025 (check the edition before relying on it)
Test targets: conftest or checkov on the plan or rendered manifests, plus terraform plan and kubectl --dry-run=server

# Cloud, containers and IaC: question examples

Replace the tool, stack and resource with the user's real one. Each good question names one weakness, the stack and the feature. The situation is shown in brackets before each good question. Bad questions show a common mistake with the reason in brackets.

## 1. Upload bucket exposure (overly exposed components)

Good [configure]:
- "In Terraform for AWS, how do I prevent a public S3 bucket when adding a bucket for user uploads, and how do I test it?"

Good [verify]:
- "In Terraform for AWS, a bucket for user uploads is kept private only by a bucket ACL set to private. Is that enough to prevent overly exposed components, and how do I test it?"

Bad: "In Terraform for AWS, how do I stop the uploads bucket being public and make sure it is encrypted and versioned?" [three topics; ask one weakness at a time]

## 2. IAM role for a new service (overly permissive authorization)

Good [build]:
- "In Terraform for AWS, how do I prevent overly permissive authorization when creating an IAM role for a new Lambda function, and how do I test it?"

Good [fix-finding]:
- "A scan reported a wildcard IAM policy attached to a Lambda function's role in a Terraform module. How do I confirm it is real, fix it, and test the fix?"

Good [review]:
- "In Terraform for AWS, a change attaches an existing administrator policy to a new batch job role. Which overly permissive authorization weakness should I check for, and how do I test it?"

Bad: "Is our IAM policy too broad? [here is the JSON policy]" [long code; describe the policy in words instead]

## 3. Pods and cloud metadata (cluster-to-cloud lateral movement)

Good [configure]:
- "In a Kubernetes Deployment, how do I stop a pod's service account from reaching the cloud provider's metadata credentials, and how do I test it?"

Good [verify]:
- "In Kubernetes, a Deployment runs with the default service account and no automount setting. Is that enough to prevent cluster-to-cloud lateral movement, and how do I test it?"

Good [change]:
- "In a Kubernetes Deployment, an existing API pod currently runs as the default service account and has no cloud permissions. I am changing it to call an object storage API using a cloud identity. What cluster-to-cloud lateral movement risk does this add, and how do I test that the existing protection still holds?"

Bad: "In Kubernetes, how do I make my pods secure?" [no feature, no weakness named, no test]

## 4. Container image and workload hardening (insecure workload configuration)

Good [configure]:
- "In a Dockerfile for a Node.js service, how do I prevent insecure workload configuration when setting the user and filesystem permissions for the production image, and how do I test it?"

Good [review]:
- "In a Kubernetes manifest, a change adds a hostPath volume mount and privileged mode to a monitoring pod so it can read node metrics. Which insecure workload configuration weakness should I check for, and how do I test it?"

Bad: "In Kubernetes, how do I set securityContext correctly?" [asks for syntax, no feature, no weakness, no test]

## 5. Credentials in manifests and charts (secrets management failures)

Good [migrate]:
- "In a Helm chart for Kubernetes, I am moving database credentials from plain values in values.yaml to a Kubernetes Secret. How do I keep them out of rendered manifests and cluster state, and how do I test it?"

Good [choose]:
- "In Kubernetes, which Secret encryption or external secret store setting should I use for database credentials to prevent secrets management failures?"

Bad: "In Kubernetes, how do I move our database password Sup3rS3cret from values.yaml to a Secret?" [a real secret in the question; describe it in words instead]

## 6. Namespace traffic (missing network segmentation)

Good [configure]:
- "In a Kubernetes cluster, how do I prevent missing network segmentation when adding a namespace for a new payment service, and how do I test it?"

Good [review]:
- "In a Kubernetes repository, a change removes the NetworkPolicy from the backend namespace so a debug pod can reach the database. Which missing network segmentation weakness should I check for, and how do I test it?"

Bad: "In Kubernetes, how do I add a NetworkPolicy?" [not a security question; no weakness named, no test]

## 7. Service account permissions (overly permissive authorization)

Good [verify]:
- "In Kubernetes, a CI service account is bound to a Role that can get and list Secrets in one namespace. Is that enough to prevent overly permissive authorization, and how do I test it?"

Good [fix-finding]:
- "A scanner reported an overly permissive RBAC binding that gives a CI service account cluster-admin in a Helm chart for Kubernetes. How do I confirm it is real, fix it, and test the fix?"

Bad: "In Kubernetes, how do I give the CI service account the permissions it needs?" [asks for a grant, no weakness named; describe the current binding instead]

## Never in a question

Passwords, API keys, tokens, webhook secrets, private keys, internal host names, IP addresses, URLs of the user's systems, customer names, email addresses or other personal data, and long code. Describe them in words: "a staging bucket", "the database password", "a 40-line IAM policy document".
