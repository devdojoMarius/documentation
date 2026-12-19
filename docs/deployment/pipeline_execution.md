# Documentation & Rationale for Conditional Execution in CI Pipelines

This document explains the **design decisions behind the conditional execution used in the CI/CD pipelines** of the project.  
The goal of these configurations is to ensure that pipeline jobs run **only when they are relevant**, reducing execution time and infrastructure load.

The following sections describe **why specific rules, stages, and conditions were chosen** in the pipeline configuration files.

## Overall Pipeline Architecture

The project is structured into **three independent CI pipelines** (the documentation pipeline is not included here):

- **Infrastructure Pipeline** (Terraform)
- **Backend Pipeline** (Java / Maven)
- **Frontend Pipeline** (Node.js)

This separation ensures that:

- **Changes in one part of the system do not trigger unnecessary jobs in other pipelines**
- **Pipeline execution is conditional based on branch, merge request, and changed files**
- **Artifacts and reports are shared only when necessary**

By structuring pipelines this way, we achieve **faster builds, clearer responsibilities, and minimal interference** between infrastructure, backend, and frontend development.

## Conditional Execution Based on File Changes

Infrastructure-related jobs are executed only when **Terraform files are modified**.

Example from the infrastructure pipeline:

```yaml
rules:
- changes:
    - terraform/**/*
```

### Rationale

Terraform operations such as `plan` and `apply` are relatively expensive operations and interact with external infrastructure.

Running these jobs for every code change would:

- increase pipeline runtime
- create unnecessary infrastructure checks
- increase resource usage

Restricting the pipeline to the `terraform/` directory ensures that infrastructure jobs are executed **only when infrastructure configuration changes occur**.

## Separation of Validation, Planning, and Deployment

The infrastructure pipeline separates the Terraform workflow into three stages:

- validate
- plan
- deploy

```yaml
stages:
- validate
- plan
- deploy
  ```

### Rationale

This separation reflects the typical Terraform workflow:

**Validation**

```yaml
terraform fmt -check
terraform validate
```

Ensures that configuration files are syntactically correct before any infrastructure operation occurs.

**Plan**

```yaml
terraform plan -out=plan.tfplan
```

Creates an execution plan that describes all infrastructure changes.

**Apply**

```yaml
terraform apply plan.tfplan
```

Applies the previously generated plan.

Separating these stages improves **pipeline transparency** and prevents accidental deployments.

## Merge Request Safety for Infrastructure Changes

Infrastructure changes are evaluated differently depending on the pipeline trigger.

Example:

```yaml
- if: $CI_PIPELINE_SOURCE == "merge_request_event"
  ```

### Rationale

When infrastructure changes are proposed through a **merge request**, the pipeline runs a Terraform `plan`.

This allows developers and reviewers to inspect:

- which resources will be created
- which resources will be modified
- which resources will be deleted

Only after the merge into the **main branch** is the `apply` step executed.

```yaml
- if: $CI_COMMIT_BRANCH == "main"
  ```

This ensures that infrastructure modifications occur **only after code review and approval**.

## Controlled Execution of Renovate Dependency Updates

The Renovate job is intentionally disabled by default.

Example:

```yaml
rules:
- if: '$RUN_RENOVATE == "true"'
```

### Rationale

Renovate automatically proposes dependency updates.  
However, running Renovate on every pipeline execution would generate unnecessary API requests and increase pipeline runtime.

Instead, dependency updates can be triggered **manually by setting the pipeline variable**:

```bash
RUN_RENOVATE=true
```

Additionally, a **scheduled trigger** is configured in GitLab to run Renovate periodically, ensuring dependencies are updated automatically at a controlled interval without relying on manual triggers.

This approach provides:

- controlled dependency updates
- reduced pipeline overhead
- predictable update cycles
- automated maintenance through scheduled runs

## Branch-Based Deployment Strategy

The pipelines distinguish between **development builds** and **release builds** based on the branch.

Example:

```bash
if [[ "$CI_COMMIT_BRANCH" == "development" ]]; then
TAG="dev-${CI_COMMIT_SHORT_SHA}"
else
TAG="$VERSION"
fi
```

### Rationale

The development branch produces **temporary images** that are tagged using the commit hash.

Example:

```
dev-abc1234
```

This allows developers to deploy and test intermediate versions without affecting stable releases.

The **main branch** produces versioned images based on the project version.

Example:

```
1.0.0
latest
```

This strategy ensures:

- reproducible production deployments
- clear separation between development and release artifacts

## Artifact Sharing Between Pipeline Stages

Several pipeline stages rely on artifacts generated by earlier stages.

Example:

```yaml
artifacts:
paths:
- version.txt
```

### Rationale

The version file extracted during the **package stage** is reused during the **docker-deploy stage**.

This prevents inconsistent version calculations between jobs and ensures that:

- the Docker image version
- the Maven artifact version

remain identical.

## Dependency Ordering Between Jobs

Some jobs explicitly declare dependencies on earlier jobs.

Example:

```yaml
needs:
- job: package
  artifacts: true
  ```

### Rationale

This configuration ensures that the deployment stage has access to the artifacts generated during the package stage.

Using `needs` instead of sequential stage execution reduces overall pipeline runtime because independent jobs can still run in parallel.

## Resulting Pipeline Flow

The resulting pipeline flow for the backend services is structured as follows:

```mermaid
flowchart TD
A["Commit"] --> B["Build"]
B --> C["Test"]
C --> D["Package"]
D --> E["Deploy Artifacts"]
E --> F["Docker Image Build"]
F --> G["Push to Registry"]
```

Each stage performs a single well-defined task, which improves:

- pipeline readability
- debugging capabilities
- maintainability

## Summary

The conditional execution mechanisms used in the CI/CD pipelines were introduced to ensure that:

- infrastructure operations run only when necessary
- deployments occur only after review and approval
- dependency updates remain controlled
- build artifacts remain consistent across stages
- development and production builds are clearly separated

This approach results in **efficient, predictable, and maintainable CI/CD workflows** that scale well as the project grows.