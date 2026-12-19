# Renovate Bot – GitLab Token Setup

This guide explains how to create a Group Access Token for Renovate in GitLab and configure it for use in your CI/CD pipeline.

## Create a Group Access Token

Navigate to:

```
Group → Settings → Access Tokens
```

Create a new token with the following configuration:

### Token Configuration

| Setting            | Value |
|--------------------|--------|
| **Name**           | `RENOVATE_BOT` |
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
Group or Project → Settings → CI/CD → Variables
```

3. Add a new variable:

| Key               | Value            | Protected | Masked |
|-------------------|-----------------|-----------|--------|
| `RENOVATE_TOKEN`  | *(token value)* | ✅        | ✅     |


## Usage in the Pipeline

The token is provided to the CI/CD pipeline via the environment variable:

```yaml
variables:
  RENOVATE_TOKEN: $RENOVATE_TOKEN
```

Renovate automatically uses this variable to authenticate against the GitLab API.

## Token Renewal

- Expiration: 1 year after creation
- Before expiration:
    - Create a new token
    - Update the `RENOVATE_TOKEN` CI/CD variable
    - Remove the old token

## Summary

- **Token Name:** `RENOVATE_BOT`
- **Role:** `Maintainer`
- **Scopes:** `api`, `read_repository`, `write_repository`, `read_registry`
- **Validity:** 1 year
- **Pipeline Variable:** `RENOVATE_TOKEN`

This setup enables Renovate to:

- Create branches
- Push commits
- Open merge requests
- Perform auto-merge
- Update dependencies
- Access private container registries  