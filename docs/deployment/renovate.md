# Renovate Bot

## What is Renovate Bot?

[Renovate Bot](https://docs.renovatebot.com/) is an open-source dependency update automation tool that helps keep your 
project dependencies up to date. It automatically detects outdated dependencies in your repository and creates pull 
requests with updated versions.

It is widely adopted due to its flexibility, extensive ecosystem support, and powerful configuration options. 
In **DevDojo**, we use Renovate Bot to automatically maintain dependencies across backend, frontend 
and infrastructure projects.

## Why do we use Renovate Bot?

- **Automated dependency updates** – Renovate scans the repository and creates pull requests for outdated dependencies.
- **Security improvements** – Ensures fast adoption of security patches and vulnerability fixes.
- **Consistency** – Standardized update strategy across all repositories.
- **Reduced manual effort** – Developers no longer need to manually check for new dependency versions.
- **Customizable rules** – Fine-grained control over update schedules, grouping, version ranges and auto merge behavior.

## Where is the configuration?

The Renovate configuration file is located in the repository root:

> 📁 `renovate.json`

## How to run Renovate with Docker

You can use Renovate’s official Docker image without installing anything locally.

### Requirements

- Access to your Git repository (GitHub, GitLab, etc.)
- A personal access token (PAT) with repository access
- Docker installed on your system

### Example command (GitLab)

```shell
docker run --rm \
  -e RENOVATE_TOKEN=<YOUR_ACCESS_TOKEN> \
  -e RENOVATE_PLATFORM=gitlab \
  -e RENOVATE_ENDPOINT=https://gitlab.com/api/v4 \
  -v $(pwd)/renovate.json:/usr/src/app/config.json \
  renovate/renovate \
  <YOUR_NAMESPACE/YOUR_REPOSITORY>
```


### Explanation

- `e RENOVATE_TOKEN`: Personal access token used to authenticate against the Git platform
- `e RENOVATE_PLATFORM`: Platform type (GitHub, GitLab, etc.)
- `e RENOVATE_ENDPOINT`: API endpoint (required for self-hosted GitLab)
- `v ...:/usr/src/app/config.json`: Mounts your local Renovate configuration into the container <namespace/repository>: Target repository for dependency scanning

## Best Practices

- Use a shared preset configuration to ensure consistent update rules across repositories
- Group related dependency updates to reduce pull request noise
- Enable auto merge only for non-breaking changes (e.g., patch updates)
- Schedule updates outside of peak development hours
- Regularly review and refine configuration rules
- Monitor failed update pull requests to quickly resolve conflicts