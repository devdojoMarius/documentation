# Dependency Management

## Purpose
This guide defines how DevDojo is maintained in production and how automated dependency management 
(via [Renovate Bot](../deployment/renovate.md)) is integrated into the overall maintenance strategy.

> **The goal is:**
> - Stable operation
> - High security level
> - Controlled dependency updates
> - Predictable releases
> - Full traceability of changes


## Maintenance Philosophy
DevDojo follows these core principles:

- ✅ Automation over manual work
- ✅ Security-first approach
- ✅ Reproducible deployments
- ✅ Mandatory reviews
- ✅ Documentation-driven changes
- ✅ CI-enforced quality gates

Renovate is part of the **preventive maintenance** strategy, not a replacement for review or testing.


## Maintenance Areas

### Regular Maintenance

**Responsibilities:**
- Review dependency updates (via Renovate PRs)
- Review performance metrics

**Key Attention Points:**
- Breaking changes in major upgrades
- Deprecated libraries
- Security advisories
- Dependency conflicts


## Dependency Management Strategy (Renovate Integration)

Renovate is integrated into the maintenance workflow as follows:

#### Branch Strategy

- Renovate creates separate branches per dependency (or grouped updates if configured).
- No direct commits to main/master.
- Protected branches enforce CI success.


#### Pull Request Handling

**Each Renovate PR must:**

- Pass CI pipeline
- Pass tests
- Be reviewed by at least one developer for the dev branch / two for the main branch
- Be manually merged (no blind auto-merge for major updates)


#### Update Classification Policy

| Update Type | Handling Strategy                             |
|-------------|-----------------------------------------------|
| Patch       | Can be auto-merged if CI passes               |
| Minor       | Requires review                               |
| Major       | Manual testing required + release note review |



### Security Maintenance
Renovate helps reduce exposure time for vulnerabilities.

**Additional actions are required:**
- Monitor CVEs actively.
- Prioritize security-related PRs.
- Maintain dependency scanning (e.g., via CI security jobs).
- Track time-to-fix for vulnerabilities.

:warning:
Important: Do not delay security updates unnecessarily.


## CI/CD Requirements
**The CI pipeline must include:**
- Build step
- Unit tests
- Integration tests
- Linting
- Static code analysis
- Dependency vulnerability scan


## Recommended Monthly Maintenance Checklist

### Security
- All security PRs merged
- No high-risk vulnerabilities open
- Roles & permissions reviewed

### Dependencies
- No outdated critical dependencies
- Major updates evaluated
- Deprecated packages replaced

### Documentation
- Changelog updated
- Architecture documentation aligned

