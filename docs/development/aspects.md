# Aspects

The application leverages **Aspect-Oriented Programming (AOP)** to enforce cross-cutting concerns such as **security** and **rate limiting**. 
These concerns are declaratively applied through custom annotations, resulting in cleaner and more maintainable code.

## Security Aspects

Security in the application is enforced using annotations that ensure only authorized users can execute specific methods. 

Two commonly used security annotations are:

### `@RoleRequired`

Restricts method access based on the user's role.

**Example:**

```java
@RoleRequired(role = UserRole.ADMIN)
@Override
public List<HeartbeatEntity> getHeartbeats() {
  ...
}
```

In this example, only users with the `ADMIN` role are allowed to invoke the `getHeartbeats()` method.

## `@SelfRequired`

Ensures that a user can only access their own data unless they possess a specified bypass role (e.g., admin).

**Example:**

```java
@SelfRequired(bypassRole = UserRole.ADMIN, field = "#q.userId()")
@Override
public int getUserRank(@P("q") final GetUserRank getUserRank) {
  ...
}
```

In this example:

- A user can only retrieve their own rank (`getUserRank()`).
- Admins (`ADMIN` role) can bypass this restriction and retrieve the rank of any user.

The `field` expression uses SpEL (Spring Expression Language) to extract the user ID from the parameter.

For details on the role hierarchy and capabilities, see:

> [User Roles](/architecture/user_roles.html#defined-roles)

## Rate Limiting Aspect

The application uses the `@RateLimited` annotation to control how frequently a user can perform specific actions.
 This prevents abuse and protects system resources.

How it works:

- Each rate-limited action is assigned a **bucket**, uniquely identified per user or context.
- Tokens are added to the bucket at a defined **refill rate** (in milliseconds).
- Each request consumes a token.
- If no tokens are available, the request is blocked or rejected.

**Example:**

```java
@RateLimited(
    bucket = "#{'rate-code-' + T(de.hdm.devdojo.logic.security.SecurityUtils).localThreadClient().userId()}",
    refillDurationMillis = 1000,
    totalTokens = 1)
@PostMapping("/exercises")
@ResponseBody
@Override
public ResponseEntity<IProcessCodeResponse> processCode(@RequestBody final String payload,
                                                        @RequestParam(value = "taskId") final UUID taskId) {
  ...
}                                                        
```

In this example:

- The bucket is scoped per user via their user ID.
- Only one request per second is allowed for this endpoint (`refillDurationMillis = 1000` and `totalTokens = 1`).
- This is particularly useful for endpoints that trigger CPU-intensive tasks (e.g., code compilation).

## Benefits of Using Aspects

- **Separation of concerns**: Business logic is clean and free of boilerplate.
- **Consistency**: Security and rate-limiting rules are applied uniformly.
- **Flexibility**: Easy to adjust rules via annotation parameters or configuration.
