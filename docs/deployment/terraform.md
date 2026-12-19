# Terraform Infrastructure (DevDojo)

This repository contains the **Terraform configuration** used to provision and manage the DevDojo runtime infrastructure on a remote server using the Docker provider [kreuzwerker/docker](https://registry.terraform.io/providers/kreuzwerker/docker/latest/docs) over SSH.

The setup is fully declarative and reproducible and is designed to be executed via CI/CD pipelines as well as manually from a developer machine.

## Scope of This Repository

This Terraform project manages:

* Docker images (pulled from GitLab registry and locally built images)
* Docker containers for all DevDojo services
* Docker network and volumes
* Reverse proxy and TLS termination via **Caddy**

Terraform connects **directly to the Docker daemon on the target server via SSH**.

## Architecture Overview

### Managed Containers

The following containers are provisioned:

* **devdojo-service** – Core backend service (Spring Boot)
* **devdojo-frontend** – Frontend application
* **Compiler services**

    * Java compiler
    * JavaScript compiler
    * Python compiler
* **PostgreSQL** – Primary database
* **Redis** – Cache and transient data store
* **RabbitMQ** – Message broker for compiler jobs
* **Flyway** – Database migration container
* **Caddy** – Reverse proxy with automatic TLS

All containers are attached to a dedicated Docker network named `devdojo` (needed for Caddy).

## Access & Security Model

### SSH Access

Terraform uses an SSH key to connect to the remote Docker host. Use the deployment account and host assigned to your environment. The following URI illustrates the format.

```text
ssh://deploy@host.example.com:22
```

The workstation or CI runner must be able to reach the SSH service. Keep the actual connection details and private key in the deployment environment. Treat Docker access as privileged.

## Compiler Scaling & Restart Policy

Compiler services support horizontal scaling.
Currently, three compiler containers per language (Java, JavaScript, Python) are deployed by default.

The number of instances can be configured via the .tfvars file:

`compiler_count = 3`

Adjusting this value and running terraform apply updates the number of containers per language accordingly.

Additionally, a restart policy has been implemented so
that containers automatically restart in case of failure, improving overall resilience and availability.

## GitLab CI/CD & SSH Keys

### Base64-Encoded SSH Keys

The deployment pipeline reads a Base64-encoded SSH private key from a protected CI/CD variable. It decodes the key before configuring the SSH client. Keep both forms of the key out of the repository and job logs.

### CI/CD Pipeline

This repository uses a GitLab CI/CD pipeline to safely validate, plan, and apply Terraform changes against the target server.

The pipeline is triggered only when files inside the terraform directory change and consists of three stages:

- Validate (tf-validate):

  - Initializes Terraform with a remote GitLab HTTP state backend

  - Checks formatting (terraform fmt -check)

  - Validates the configuration (terraform validate)

- Plan (tf-plan):

  - Creates an execution plan using terraform plan

  - Exports the plan as JSON for GitLab’s Terraform report

  - Stores the plan file (plan.tfplan) as a pipeline artifact

  - Runs for merge requests targeting main and for direct commits to main

- Deploy (tf-apply):

  - Applies the previously generated plan using terraform apply plan.tfplan

  - Runs only on the main branch

Terraform connects to the remote Docker host via SSH, which is prepared inside the pipeline by decoding a Base64-encoded private key and configuring the SSH client before each job.

This setup ensures that:

- Infrastructure changes are reviewed via Terraform plans

- Only validated plans are applied

- The Terraform state is centrally stored and locked via GitLab

## Caddy & TLS Certificate Handling

### Persistent Certificate Storage

Caddy automatically requests TLS certificates. To avoid **rate limiting** during frequent Terraform runs, certificate data is persisted outside the container.

Mount a persistent directory from the host into the Caddy container. This has two benefits.

* It avoids re-issuing certificates on every `terraform destroy` / `apply`
* It helps avoid hitting Let's Encrypt rate limits

**Important:**

Deleting this directory will force Caddy to request new certificates.

## Flyway Migrations

Flyway is executed as a Docker container and is responsible for applying database schema migrations.

Key characteristics:

* Runs after PostgreSQL is available
* Uses environment-based credentials
* Applies migrations to schema `devdojo`

Flyway configuration is fully managed via Terraform.

## Variables & Secrets

All sensitive values are injected via Terraform variables and must be provided externally (e.g. CI/CD variables).

The Terraform configuration expects credentials for the container registry, PostgreSQL, RabbitMQ and Redis, along with a token for each compiler. Supply them through the deployment environment.

All sensitive variables are marked with:

```
sensitive = true
```

They must **never** be committed to the repository.

## Known Limitations / TODOs

* Compiler services are currently instantiated **once per language**

    * Scaling to multiple compiler containers per language is not yet implemented
* Server hardening should be reviewed periodically

    * Terraform has deep access via Docker over SSH

## Terraform State Backend

The Terraform state is stored remotely using a GitLab HTTP backend.

Initialization example:

```
terraform init \
  -backend-config="address=$TF_ADDRESS" \
  -backend-config="lock_address=$TF_ADDRESS/lock" \
  -backend-config="unlock_address=$TF_ADDRESS/lock" \
  -backend-config="username=$TF_USERNAME" \
  -backend-config="password=$TF_PASSWORD" \
  -backend-config="lock_method=POST" \
  -backend-config="unlock_method=DELETE" \
  -backend-config="retry_wait_min=5" \
  -reconfigure
```

**Note on Migration**:
When updating the backend configuration, using the `-migrate-state` flag frequently caused issues, 
specifically failing with the error: `HTTP remote state endpoint requires auth`.

To resolve this, we used the `-reconfigure` flag instead. 
This forces Terraform to ignore any existing local state configuration and initialize the backend fresh with the provided parameters, 
bypassing the authentication loop encountered during migration.

## Troubleshooting

[Troubleshooting](../troubleshooting/terraform.md)