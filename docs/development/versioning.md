# Versioning & Release Workflow

This page describes the project's versioning and release process.

## Branch Strategy

### `main`

- Always contains the **current stable state**.
- Builds and publishes artifacts (e.g., Maven packages, Docker images) are created **directly from the versions in `pom.xml` and `package.json`**.
- Git tags on `main` are purely **code references** and do **not trigger builds or releases**.

### `development`

- Integration branch for new features, fixes, and changes.
- All changes are first merged into `development` via a **Pull Request (PR)**.
- Serves as a collection point before being merged into `main`.

## Container Versioning

- Development containers (from `development`) use the following pattern:

```text
dev-<hash>
```

Example:

```text
dev-a1b2c3d
```

`<hash>` corresponds to the commit hash of the respective change.

- Production containers (from `main`) use the version defined in `pom.xml` / `package.json`:

```text
<version>
```

Example:

```text
1.4.2
```

## Release Versions (Tags)

- Git tags are **only references to the code base** and do not trigger Maven or Docker releases.
- Tags follow the pattern:

```text
0.0.0
```

Example:

```text
1.4.2
2.0.0
0.9.15
```

## Internal Project Versioning

- Versions in `pom.xml` and `package.json` define the release artifacts.
- Always ensure these files are synchronized before merging into `main`.

::: warning Manual Version Management
Versioning is **not automatically synchronized**.  
Before a release, ensure that both `pom.xml` and `package.json` have the same version.
:::

## Workflow

1. Develop changes in a feature branch
2. Pull Request → `development`
3. Merge into `development`
4. Pull Request → `main`
5. Merge into `main`
6. Build and publish artifacts using the version from `pom.xml` / `package.json`
7. Optionally, create a Git tag as a **code reference** (no build/release triggered)

## Summary

- `development` = Integration branch
- `main` = stable release branch with artifacts built from `pom.xml` / `package.json`
- Development containers = `dev-<hash>`
- Production containers = `<version>` from `pom.xml` / `package.json`
- Git tags = code references only, do not trigger releases

This process ensures that:

- Releases are reproducible and based on declared project versions
- Development builds are clearly identifiable
- Git tags serve as a historical reference, independent of build artifacts