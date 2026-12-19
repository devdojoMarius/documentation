# Terraform Infrastructure Troubleshooting

## SSH connection fails during deployment

The Terraform job may stop before it can connect to the Docker host. In this example, the last command tries to read the host's SSH key.

```text
$ ssh-keyscan "$DEPLOY_HOST" >> ~/.ssh/known_hosts
ERROR: Job failed: exit code 1
```

The runner in this case could not reach the deployment host over SSH.

1. Check that the job uses the correct hostname and SSH port for the target environment.
2. Verify that the runner can resolve the hostname and reach the SSH service.
3. Select a runner with the required network access and retry the job.

Verify the server's host key against a trusted fingerprint before accepting it.
