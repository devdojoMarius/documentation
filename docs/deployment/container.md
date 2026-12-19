# GitLab Container Management 

## Overview

This document outlines the container build, versioning, and cleanup strategy used in the GitLab group DevDojo.
It ensures that every change to the codebase is reflected in a reproducible and maintainable Docker image, supporting both development and production workflows.

## Container Build & Tagging Workflow

### 1. Push or Merge to main

Whenever a commit is pushed or merged into the main branch:

- A **Docker image** is built using the current **Maven version** from the project (`pom.xml`).
- This image is pushed to the GitLab Container Registry with the tag latest:

```shell
registry.example.com/group/project:latest
```

- The latest tag always reflects the most recent **stable** production-ready image.

### 2. Push to development

On every commit to the development branch (or merge into it):

- A Docker image is built and tagged using the short Git **commit hash**:

```shell
dev-{commit_hash}
```

Example:

```shell
registry.example.com/group/project:dev-abc1234
```

- These images are meant for testing and preview environments.
- They are automatically deleted after 14 days using GitLab’s built-in container registry cleanup policy.

## Automatic Cleanup

GitLab’s Container Registry Cleanup Policy is configured to:

- Automatically remove all tags matching `dev-*` that are older than 14 days.
- Keep the **latest** tag permanently.
- Reduce unnecessary storage and cleanup outdated development images.

## Security & Access

- Docker images are stored in GitLab’s private registry and are only accessible to authorized project members.
- The CI/CD pipeline authenticates via built-in GitLab CI tokens. 
- Sensitive data (e.g., secrets, credentials) must not be embedded in the image and should instead be injected at 
- runtime using environment variables or GitLab CI secrets.

## Pulling Images

Replace `registry.example.com` and `group/project` with the registry host and image path shown in your GitLab project.
Authenticate before pulling an image.

```bash
docker login registry.example.com
```

You will be prompted for your GitLab credentials or a personal access token with appropriate permissions.
After authentication, you can pull any image you have access to, for example:

```bash
docker pull registry.example.com/group/project:latest
```
