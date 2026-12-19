# ⚠️ Known Issues

> This section lists currently known bugs, limitations and unstable features.

| 🐞 **Issue Title:**    | Markdown render error                                                             |
|------------------------|-----------------------------------------------------------------------------------|
| **Description:**       | Markdown in the Task creation returns an error.                                   |
| **Affected Versions:** | current                                                                           |
| **Environment:**       | Browser                                                                           |
| **Impact:**            | 🟩 Low                                                                            |
| **Status:**            | ❌ Open                                                                            |

| 🐞 **Issue Title:**    | Pipeline test errors                                                           |
|------------------------|--------------------------------------------------------------------------------|
| **Description:**       | **test-core** job throws errors due to docker in docker issue.                 |
| **Affected Versions:** | current                                                                        |
| **Environment:**       | Pipeline                                                                       |
| **Impact:**            | 🟩 Low                                                                         |
| **Status:**            | ❌ Open                                                                         |


| 🐞 **Issue Title:** | Docker version incompatibility with terraform kreuzwerker provider for postgres volume                                                                                                                    |
|------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Description:** | Creating Postgres volumes using the Kreuzwerker Terraform provider fails when using `docker:latest` or version 18. Due to limited provider documentation, only Docker version 15 is currently functional. |
| **Affected Versions:** | Docker Images > v15 (e.g., v18, latest)                                                                                                                                                                   |
| **Environment:** | Terraform / Kreuzwerker Docker Provider / Postgres Resource                                                                                                                                               |
| **Impact:** | 🟨 Medium                                                                                                                                                                                                 |
| **Status:** | ❌ Open                                                                                                                                                                                                    |




<!--
## Template:

| 🐞 **Issue Title:**    | "Title"                                                                 |
|------------------------|-------------------------------------------------------------------------|
| **Description:**       | Briefly describe the problem.                                           |
| **Affected Versions:** | e.g. v1.2.0 – v1.3.1                                                    |
| **Environment:**       | OS / Browser / Runtime (if applicable)                                  |
| **Impact:**            | 🟩 Low <br/> 🟨 Medium <br/> 🟥 High                                     |
| **Status:**            | ❌ Open <br/> ⏳ In Progress <br/> 📅 Planned <br/> ✅Fixed in vX.X.X  |
-->

