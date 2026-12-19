# Deploying Locally

The infrastructure repository has evolved historically and contains multiple deployment scenarios.

## Repository Structure

- **`backend-development/`**  
  This folder contains all necessary components for backend development. It allows the frontend to be developed independently by mocking or simulating the backend services.

- **`full/`**  
  This setup is intended to run with all containers, offering the most complete integration scenario.

## Flyway Service

Use the database username and password from your local `setup_environment` configuration.

```yaml
command: >
  -connectRetries=10
  -url=jdbc:postgresql://host.docker.internal:5432/postgres
  -user=${POSTGRES_USER}
  -password=${POSTGRES_PASSWORD}
  -schemas=devdojo
```

## Core Service

Set the same credentials in the Spring service:

```yaml
SPRING_DATASOURCE_USERNAME: ${POSTGRES_USER}
SPRING_DATASOURCE_PASSWORD: ${POSTGRES_PASSWORD}
```

::: warning ⚠️ Unencrypted Setup

All communication within this development setup is **unencrypted**. This includes traffic between services (the backend, the database, and the frontend).

The reason for this is:

- Proper TLS termination and certificate management in a local environment is **non-trivial**.
- Adding a secure reverse proxy (like Traefik or NGINX with Let's Encrypt integration) and managing SSL certificates dynamically would significantly increase the complexity of the setup.
- Given the limited scope and timeframe of this semester, this level of infrastructure hardening was **intentionally postponed**.

**This setup is intended for local development purposes only and must not be used in production environments as-is.**

The infrastructure will be extended in the **next semester**, where:

- Full encryption and secure communication will be introduced,
- The deployment will be refactored using **Terraform**, and
- Infrastructure state will be managed centrally via Git repositories and updated via **Pull Requests**.

This will enable a more production-grade, auditable, and maintainable deployment workflow.

:::
