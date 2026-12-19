# GraphQL and REST Usage in DevDojo

The **DevDojo Core backend** supports both **GraphQL** and **REST** interfaces — each serving a specific purpose within the system architecture.

## Why GraphQL?

GraphQL is used for the **main API layer**, particularly when querying or mutating domain data (e.g., users, tasks, results). It enables:

- **Flexible data shaping**: Clients can request exactly the data they need — no more, no less.
- **Efficient frontend development**: With evolving frontend needs and different views, GraphQL provides a scalable and adaptable interface.
- **Single endpoint simplicity**: All queries and mutations are served through a unified endpoint, which simplifies API consumption and versioning.

This approach is particularly powerful in a platform like DevDojo, where frontend views may frequently vary depending on user roles (students, tutors, admins).

## Why REST?

REST is used specifically for transferring code files and large payloads (e.g., source code submissions or compilation results), because:

- **Minimal overhead**: REST avoids complex serialization/mapping logic that would be required for binary/code data in GraphQL.
- **Simple and reliable for file transfers**: REST endpoints make it straightforward to POST or GET large or unstructured data.
- **Separation of concerns**: While GraphQL handles structured data and relationships, REST is a better fit for isolated tasks like file uploads.

This hybrid approach gives us the **best of both worlds** — rich and flexible data access via GraphQL, and efficient, low-complexity data transmission via REST.
