# Flyway

## What is Flyway?

[Flyway](https://flywaydb.org/) is an open-source database migration tool that handles version control for your database schema. It executes a series of versioned SQL scripts in a controlled and repeatable way.

It is widely adopted due to its simplicity, reliability, and compatibility with most relational databases. In **DevDojo**, we use Flyway to manage schema changes for the **PostgreSQL** database.

## Why do we use Flyway?

- **Version control for schema changes** – Each migration script (e.g., ``V1__init.sql``, ``V2__add_column.sql``) is tracked and executed only once.

- **Automation** – Migrations can run automatically as part of the CI/CD pipeline or manually via Docker.

- **Consistency** – All environments (development, staging, production) can apply the same migrations reliably.

- **Collaboration** – Team members can safely contribute schema changes using new scripts without modifying existing ones.

## Where are the migration scripts?

The service repository stores SQL migration scripts in this directory.

> 📁 `backend/service-logic/src/main/resources/db/migration`

## How to run Flyway migrations with Docker

You can use Flyway’s official Docker image without installing anything locally.

### Requirements

- Access to your PostgreSQL database 
- The migration scripts cloned from the GitLab repository
- Docker installed on your system
- Set `FLYWAY_USER` and `FLYWAY_PASSWORD` in your local environment before running either example.

### Example command

```shell
docker run --rm \
  -v "$PWD/backend/service-logic/src/main/resources/db/migration:/flyway/sql" \
  -e FLYWAY_USER -e FLYWAY_PASSWORD \
  flyway/flyway \
  -url="jdbc:postgresql://<HOST>:<PORT>/<DB_NAME>" \
  migrate
```

### Example with local PostgreSQL

```shell
docker run --rm \
  -v "$PWD/backend/service-logic/src/main/resources/db/migration:/flyway/sql" \
  -e FLYWAY_USER -e FLYWAY_PASSWORD \
  --network host \
  flyway/flyway \
  -url=jdbc:postgresql://localhost:5432/devdojo \
  migrate
```

### Explanation

- `-v ...:/flyway/sql`: Mounts your local folder containing SQL files into the container
- `-url`: JDBC connection string to your database
- `-e` passes the database credentials from your shell to the container.
- `migrate`: Tells Flyway to apply all pending migrations

## Best Practices

- Create new migration files using the pattern `V{number}__{description}.sql`
- Never change existing migration files once committed
- Always review and test migrations locally before merging to the main branch
