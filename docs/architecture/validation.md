# Validation with Bean Validation

Input data is validated using **Jakarta Bean Validation**.

Example:

```java
@NotBlank
@Email
@Size(max = Constants.EMAIL_LENGTH)
String email
```

Validation is automatically triggered through:

```java
@Validated
```

in the service layer.

If the provided input does not satisfy the defined constraints, a **ValidationException** is automatically thrown.

This ensures that invalid input is detected early before any business logic or database operations are executed.

---

# Advantages of this Architecture

Applying the SOLID principles provides several benefits:

- clear separation of responsibilities
- improved testability
- reduced coupling between components
- higher maintainability
- easier extensibility

This architecture enables a stable and maintainable backend structure that can be extended over time.