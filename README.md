# DevDojo Documentation

This repository contains the **official documentation** for the DevDojo project.

## 📝 Docs as Code

The documentation is maintained using a *Docs-as-Code* approach. This means:

- Documentation is versioned alongside the code.
- All contributions are made through Git (e.g., Merge Requests).
- The content is written in Markdown and lives directly in the repository (`/docs` folder or root, depending on structure).

## 🚀 CI/CD Deployment

On every commit or merge to the `main` branch, the documentation is automatically:

1. Built using GitLab CI/CD.
2. Deployed to GitLab Pages.

To preview the documentation locally, run `npm ci` followed by `npm run docs:dev` and open the URL printed in your terminal.

## 🛠️ Contributing

To contribute:

1. Fork or branch this repository.
2. Edit or add Markdown files.
3. Submit a Merge Request to `main`.

Once merged, the pipeline will automatically publish the updated version.

---

Maintained by the DevDojo Team
