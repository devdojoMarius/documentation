# Terraform Bot – GitLab Token Setup

This guide explains how to create a Group Access Token for Terraform in GitLab and configure it for use in your CI/CD pipeline.

> Note: The token must be named `TERRAFORM_BOT` because it will be used to run `terraform init` and related Terraform operations in the infrastructure project.

## Create a Group Access Token

Navigate to:

```
Group → Settings → Access Tokens
```

Create a new token with the following configuration:

### Token Configuration

| Setting            | Value |
|--------------------|--------|
| **Name**           | `TERRAFORM_BOT` |
| **Expiration date**| **1 year** from the creation date |
| **Role**           | `Maintainer` |
| **Scopes**         | `api`, `read_repository`, `write_repository`, `read_registry` |

::: warning 💡 Token Lifetime
The token is intentionally limited to **1 year validity** and must be renewed after expiration.
:::

## Store the Token in CI/CD Variables

After creating the token:

1. Copy the token value (it is shown only once).
2. Navigate to:

```
Infrastructure Project → Settings → CI/CD → Variables
```

3. Add a new variable:

| Key               | Value            | Protected | Masked |
|-------------------|-----------------|-----------|--------|
| `TF_PASSWORD`   | *(token value)* | ✅        | ✅     |

> This ensures that Terraform commands like `terraform init`, `plan`, and `apply` run with the proper credentials.

---

## Usage in the Pipeline

The token is provided to the CI/CD pipeline via the environment variable:

```yaml
variables:
  TF_PASSWORD: $TF_PASSWORD
```

Terraform commands automatically use this variable to authenticate against the GitLab API when performing remote operations.

## Token Renewal

- Expiration: 1 year after creation
- Before expiration:
    - Create a new token
    - Update the `TF_PASSWORD` CI/CD variable
    - Remove the old token

## Summary

- **Token Name:** `TERRAFORM_BOT`
- **Role:** `Maintainer`
- **Scopes:** `api`, `read_repository`, `write_repository`, `read_registry`
- **Validity:** 1 year
- **Pipeline Variable:** `TERRAFORM_BOT`

This setup enables Terraform to:

- Initialize the backend
- Create and update branches for IaC changes
- Push commits if needed
- Access private repositories and container registries
- Run Terraform plans and applies securely