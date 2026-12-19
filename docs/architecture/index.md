# System Architecture Overview

## Modular Backend-centric Architecture

The system follows a **modular, backend-centric architecture** designed for scalability, real-time interaction, and
asynchronous processing.

- A **web-based React frontend** communicates with the backend primarily via **GraphQL** for queries and mutations.
- For real-time updates (e.g. task progress, compilation results), the frontend establishes a **WebSocket connection
  using STOMP**.
- A central **Spring Boot backend** acts as the core of the system, handling business logic, authorization, task
  orchestration, and message routing.

## Communication & Messaging

- **WebSocket/STOMP** is used for real-time client updates.
- The backend uses a **STOMP Broker Relay backed by RabbitMQ** to enable scalable, multi-instance WebSocket messaging.
- **RabbitMQ (AMQP)** is also used for asynchronous task processing, especially for offloading code compilation and
  execution.

## Compiler Execution

- Code compilation and test execution are handled by **isolated compiler worker services**.
- The backend publishes compile jobs to **RabbitMQ**, which are consumed by compiler workers.
- Compilation results are sent back asynchronously and forwarded to clients via WebSocket events.

## Security

- Authentication and authorization are handled using **JWTs**.
- JWT validation is applied consistently across **HTTP (GraphQL)** and **WebSocket/STOMP** connections.
- User identities and roles are resolved through **LDAP integration**, and propagated into the Spring Security context.

## Persistence & Caching

- **PostgreSQL** serves as the primary persistence layer, storing users, tasks, submissions, progress, and results via *
  *JPA/Hibernate**.
- **Redis** is used as a high-performance auxiliary store for:
    - caching frequently accessed data,
    - tracking task progress and intermediate state,
    - rate limiting and short-lived session-related data.

## Design Decisions

- An object storage solution (e.g. MinIO) was evaluated for storing code artifacts and compilation data.
  However, this approach was intentionally **discarded** in favor of storing all relevant data directly in PostgreSQL.
- This decision reduced system complexity and operational overhead, while leveraging PostgreSQL as a reliable, unified
  data store.

Overall, the architecture cleanly separates concerns between **request handling, real-time messaging, asynchronous
processing, and persistence**, while remaining flexible enough to scale horizontally across backend and worker
instances.

## Architecture Overview

```mermaid
flowchart TB
  %% ======================
  %% Frontend
  %% ======================
  FE[React Frontend<br/>JWT Auth<br/>STOMP over WebSocket]

  %% ======================
  %% Backend Core
  %% ======================
  BE[Spring Boot Backend]

  GQL[GraphQL API]
  WS[WebSocket / STOMP<br/>/ws]

  %% ======================
  %% Security
  %% ======================
  JWT[JWT Security<br/>HTTP + STOMP]
  LDAP[LDAP Authentication]

  %% ======================
  %% Messaging
  %% ======================
  RMQ[(RabbitMQ)]
  STOMP[STOMP Relay<br/>port 61613]
  AMQP[AMQP Queues<br/>port 5672]

  %% ======================
  %% Compiler
  %% ======================
  COMP[Compiler Worker<br/>isolated runtime]

  %% ======================
  %% Persistence
  %% ======================
  PG[(PostgreSQL<br/>JPA / Hibernate)]
  REDIS[(Redis<br/>Cache / Progress / RateLimit)]

  %% ======================
  %% Connections
  %% ======================
  FE -->|HTTP + JWT| GQL
  FE -->|WebSocket + STOMP| WS

  GQL --> BE
  WS --> BE

  BE --> JWT
  JWT --> LDAP

  BE -->|STOMP Broker Relay| STOMP
  STOMP --> RMQ
  RMQ --> STOMP
  STOMP --> BE

  BE -->|publish compile job| AMQP
  AMQP --> COMP
  COMP -->|compile result| AMQP
  AMQP --> BE

  BE --> PG
  BE --> REDIS

```

## Flow diagramm

```mermaid
sequenceDiagram
  autonumber

  participant FE as Frontend
  participant GQL as GraphQL API
  participant WS as WebSocket/STOMP
  participant BE as Spring Backend
  participant RMQ as RabbitMQ
  participant COMP as Compiler
  participant DB as PostgreSQL
  participant REDIS as Redis

  %% === Load Task ===
  FE ->> GQL: getNextTask(userId, languageId)
  GQL ->> BE: validate JWT
  BE ->> DB: load task + progress
  BE ->> REDIS: cache progress
  BE -->> GQL: Task DTO
  GQL -->> FE: Task

  %% === Submit Solution ===
  FE ->> GQL: submitSolution(code)
  GQL ->> BE: validate JWT
  BE ->> DB: store submission
  BE ->> RMQ: publish compile task (AMQP)

  %% === Compiler ===
  RMQ ->> COMP: compile + run tests
  COMP ->> RMQ: send results

  %% === Result handling ===
  RMQ ->> BE: consume compile result
  BE ->> DB: persist result
  BE ->> REDIS: update progress
  BE ->> WS: send STOMP update (/topic/task)

  %% === Frontend update ===
  WS -->> FE: test results / progress
```
