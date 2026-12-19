# Documentation of the SOLID Principles

The backend architecture follows the **SOLID principles** in order to improve maintainability, extensibility, and testability.  
These principles are reflected in the backend structure, particularly through the separation of **Controller, Service, Repository, and Entity layers**.

The basic architecture is structured as follows:

```mermaid
flowchart TD
A["GraphQL Controller"] --> B["Service Layer"]
B --> C["Repository Layer"]
C --> D["Database Entity"]
```

Each layer has a clearly defined responsibility and communicates through **interfaces and well-defined data types**.

## Single Responsibility Principle

A class should have **only one single responsibility**.  
Responsibilities are clearly separated across different layers.

### Controller

The controller is responsible exclusively for handling **GraphQL requests**.

Example:

```java
@QueryMapping("users")
public List<UserEntity> users() {
return this.userService.getUsers();
}
```

Responsibilities of the controller:

- defining GraphQL queries and mutations
- evaluating security annotations
- invoking service methods
- providing data for the GraphQL schema

The controller contains **no business logic**.

### Service Layer

The service layer contains the **business logic of the application**.

Example:

```java
if (this.userRepository.existsByDisplayName(createUser.displayName())) {
throw new AlreadyExistsException(createUser.displayName());
}
```

Typical responsibilities of the service:

- business rules
- validation
- error handling
- caching
- coordination of repository calls

The service layer has **no knowledge of GraphQL annotations**.

### Repository Layer

Repositories encapsulate **database access**.

Example:

```java
Optional<UserEntity> findByAuthId(String authId);
```

Repositories contain **no business logic**, but only methods for accessing persisted data.

### Entity Layer

Entities represent **persisted database objects**.

Example:

```java
@Entity
@Table(name = "users")
public final class UserEntity
```

The entity only describes:

- data structure
- JPA mapping
- validation rules

## Open Closed Principle

Software should be **open for extension**, but **closed for modification**.  
Services are defined through **interfaces**.

Example:

```java
public interface IUserService
```

The implementation is provided through:

```java
public abstract class AbstractUserService implements IUserService
```

This allows additional implementations to be created without modifying existing code.

Possible extensions include:

- MockUserService for testing
- specialized admin services
- alternative data sources

The controller only knows the interface:

```java
private final IUserService userService;
```

## Liskov Substitution Principle (LSP)

Subclasses must be usable **without altering the correctness of the program** in place of their base class.

Controllers work against **interfaces rather than concrete implementations**.

Example:

```java
private final IUserService userService;
```

This allows any implementation of `IUserService` to be used.

Example structure:

```mermaid
flowchart BT
A["UserService (Spring Bean)"] --> B["AbstractUserService"]
B --> C["IUserService"]
```

All implementations can therefore be used interchangeably.

## Interface Segregation Principle

Interfaces should be **small and specific**.  
The application uses several specialized interfaces.

Examples:

- `IUserService`
- `IUserController`
- `IUser`

### Example: IUser Interface

```java
public interface IUser {

    String authId();

    String email();

    String displayName();

    UserRole ldapRole();

    UserRole applicationRole();

    boolean active();

    Date lastLogin();

}
```

This interface describes only the properties of a user.

This ensures that domain models remain independent of concrete implementations.

## Dependency Inversion Principle

High-level modules should **not depend on low-level modules**, but instead depend on **abstractions**.

The controller depends on the service **interface**.

```java
private final IUserService userService;
```

The service, in turn, depends on a **repository**.

```java
private final UserRepository userRepository;
```

Concrete implementations are provided through **Spring Dependency Injection**.

This results in loose coupling between components.

## Using Records as Input DTOs

**Java Records** are used to transfer input data.

Example:

```java
record UpdateUser(
String userId,
String email,
String displayName,
UserRole applicationRole,
boolean active,
Date lastLogin,
boolean profilePublic
)
```

Records are used as **Data Transfer Objects (DTOs)** between the controller and the service.

### Advantages

Records provide several advantages:

- immutable data structures
- reduced boilerplate code
- clear method signatures
- simple serialization
- safe parameter passing
- direct processing with the GraphQL interface

This prevents the need for methods with very large parameter lists.