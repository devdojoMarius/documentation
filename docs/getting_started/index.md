# DevDojo

**DevDojo** is a platform designed to support students and self-motivated learners in improving their programming skills
through interactive coding tasks.
It is language-agnostic – meaning any number of programming languages can be added and compilers can be implemented
flexibly.

This documentation provides everything you need to understand, maintain, and further develop DevDojo – both from a
technical perspective and as a system administrator.

## Where to find the Architecture Decision Records?

The DevDojo team maintains **Architecture Decision Records** (ADRs) in the project wiki.
These records explain the reasons behind key technical decisions.

## Technology Stack

Below is an overview of the technologies used throughout the DevDojo system:

| **Layer**             | **Technology**                                                                                                                                                                                                              |
|-----------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Frontend              | ![React](https://img.shields.io/badge/React-19.2.3-61DAFB?logo=react) ![Vite](https://img.shields.io/badge/Vite-6.2.2-9135FF?logo=vite) ![Typescript](https://img.shields.io/badge/TypeScript-5.7.2-3178C6?logo=typescript) |
| Backend               | ![Java](https://img.shields.io/badge/Java-21-CC0200) ![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.4.2-6DB33F?logo=springboot) ![Maven](https://img.shields.io/badge/Maven-4.0.0-C71A36?logo=apache-maven)    |
| Compiler Interface    | ![Java](https://img.shields.io/badge/Java-21-CC0200) + Language-specific logic                                                                                                                                              |
| Communication         | ![GraphQL](https://img.shields.io/badge/GraphQL-E10098?logo=graphql) ![RabbitMQ](https://img.shields.io/badge/RabbitMQ-FF6600?logo=rabbitmq&logoColor=white) ![REST](https://img.shields.io/badge/REST-grey)                |
| Database              | ![Postgres](https://img.shields.io/badge/Postgres-42.7.8-4169E1?logo=postgresql)                                                                                                                                            |
| Caching               | ![Redis](https://img.shields.io/badge/Redis-7-FF4438?logo=redis)                                                                                                                                                            |
| Containerization      | ![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)                                                                                                                                           |
| CI/CD                 | ![GitLab CI](https://img.shields.io/badge/GitLab%20CI-FC6D26?logo=gitlab&logoColor=white)                                                                                                                                   |
| Hosting/Orchestration | Self-hosted (Docker-based setup)                                                                                                                                                                                            |


## Required Skills

To effectively contribute to or maintain the DevDojo system, different roles require specific technical skills:

- **System Administrator**: Needs a solid understanding of **Docker** and **container orchestration**,
  as most services (including the compiler and core backend) are containerized.
- **Frontend Developer**: Should be familiar with **React**, **Vite**, and **TypeScript**,
  as the frontend is built with these modern web technologies to ensure performance and developer experience.
- **Backend Developer**
  Must have experience with **Java**, **Maven** and **Spring Boot**. The backend is modularized into multiple packages,
  so knowledge of multi-module Maven projects is beneficial.
- **Compiler Contributor**
  Requires some knowledge of **Java** for integration, as well as deep familiarity with the **programming language**
  that is to be implemented (e.g., Python, C++, etc.). Each new language requires a custom compiler adapter.
