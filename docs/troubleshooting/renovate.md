# Renovate Troubleshooting

## Troubleshooting: Authentication Failure (401 – invalid_token)

**Process**:  
A scheduled GitLab CI pipeline runs Renovate using the official Docker image:

```bash
renovate "$CI_PROJECT_PATH"
```

Renovate authenticates against the GitLab API using the `RENOVATE_TOKEN` CI/CD variable.


## Issue

The pipeline fails with the following error:

```bash
DEBUG: GET https://gitlab.example.com/api/v4/user = (code=ERR_NON_2XX_3XX_RESPONSE, statusCode=401)

"error": "invalid_token",
"error_description": "Token is expired. You can either do re-authorization or token refresh."

FATAL: Initialization error
"errorMessage": "Authentication failure"

ERROR: Job failed: exit code 1
```


## Root Cause

The failure occurs when:

- No valid Renovate API token is configured
- The configured `RENOVATE_TOKEN` is expired
- Too many Renovate jobs are triggered at the same time
- GitLab rate limiting is reached for unauthenticated API calls

If no valid token is provided, Renovate falls back to unauthenticated requests, which are heavily rate-limited.  
When multiple scheduled Renovate jobs run simultaneously, the GitLab API rejects the requests with `401 Unauthorized`.


## Solution

### 1. Ensure a Valid Token Is Configured

Verify that:

- A valid Group Access Token exists
- The token is stored in CI/CD as `RENOVATE_TOKEN`
- The token includes the required scopes:
    - `api`
    - `read_repository`
    - `write_repository`
    - `read_registry`
- The token has not expired (validity: 1 year)

If expired:

1. Create a new token
2. Update the `RENOVATE_TOKEN` CI/CD variable
3. Remove the old token


### 2. Stagger Renovate Schedules

If multiple repositories run Renovate at the same time, stagger the schedules to reduce API pressure.

Example:

Original schedule:

```bash
0 2 * * *
```

Shifted by 4 hours:

```bash
0 22 * * *
```

This reduces concurrent API calls and prevents rate limiting.


### 3. Manual Execution (Workaround)

If the issue occurs:

- Trigger the pipeline manually after some time
- Ensure no other Renovate jobs are currently running

Manual execution typically succeeds once API rate limits reset.


## Summary

This issue is caused by:

- Missing or expired `RENOVATE_TOKEN`
- Too many concurrent Renovate executions
- GitLab API rate limiting

Mitigation:

- Maintain a valid API token
- Stagger Renovate schedules by several hours
- Run manually if rate limits are temporarily exceeded
