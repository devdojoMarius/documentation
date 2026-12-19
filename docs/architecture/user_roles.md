# User Roles

The application defines a hierarchical set of user roles, each with increasing levels of access and responsibility.
These roles are used to control permissions throughout the system.

## Role Hierarchy

User roles are **cumulative** — a higher role inherits all the permissions of the roles below it.
For example, a `PROFESSOR` has all the access of a `STUDENT`, `USER`, and `GUEST`.

```java
SYSTEM > ADMIN > PROFESSOR > STUDENT > USER > GUEST
```

## Defined Roles

### `GUEST` (level: 0, assignable: true)

**Description**: Represents an unauthenticated visitor.

**Access**: Very limited. Can only access public endpoints or resources.

**Use Case**: Visiting the site before logging in or registering.

### `USER` (level: 1, assignable: true)

**Description**: A registered and authenticated user.

**Access**: Can access user-level functionality such as personal data, settings, or basic submissions.

**Inherits**: All permissions from `GUEST`.

### `STUDENT` (level: 5, assignable: true)

**Description**: A user with student privileges, typically enrolled in courses.

**Access**: Gains access to course content, exercises, and learning progress tracking.

**Inherits**: All permissions from `USER` and `GUEST`.

### `PROFESSOR` (level: 10, assignable: true)

**Description**: Academic staff with access to course and student management features.

**Access**: Can manage courses, view student submissions, and create learning materials.

**Inherits**: All permissions from `STUDENT`, `USER`, and `GUEST`.

### `ADMIN` (level: 100, assignable: true)

**Description**: System administrator with full access.

**Access**: Can manage users, system settings, and monitor system-wide activity.

**Inherits**: All permissions from `PROFESSOR`, `STUDENT`, `USER`, and `GUEST`.

### `SYSTEM` (level: 999, assignable: false)

**Description**: Internal role used by system processes and services.

**Access**: Full, unrestricted access to all actions and data. Not assignable to human users.

**Use Case**: Background jobs, scheduled tasks, or internal service calls.

**Inherits**: All permissions from all roles.

## Role overview

| Role      | Can Access Guest Content | Can Access Student Content | Can Manage Tasks | Can Manage System |
| --------- | ------------------------ | -------------------------- | ---------------- | ----------------- |
| GUEST     | ✅                       | ❌                         | ❌               | ❌                |
| USER      | ✅                       | ❌                         | ❌               | ❌                |
| STUDENT   | ✅                       | ✅                         | ❌               | ❌                |
| PROFESSOR | ✅                       | ✅                         | ✅               | ❌                |
| ADMIN     | ✅                       | ✅                         | ✅               | ✅                |
| SYSTEM    | ✅                       | ✅                         | ✅               | ✅                |
