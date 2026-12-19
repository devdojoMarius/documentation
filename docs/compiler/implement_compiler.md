# Implementing a New Compiler

DevDojo’s compiler architecture is designed for consistency and ease of extension. All compilers are currently implemented in **Java**,
serving as wrappers that spawn a new process in the actual target language (e.g., Python, C++, etc.).
This approach ensures a unified base across all compilers while avoiding repetitive implementation logic for process
management and communication.

## Compiler Bridge Dependency

To implement a new compiler, you must include the **DevDojo Compile Bridge**, which provides the necessary interfaces and infrastructure.

```xml
<dependency>
  <groupId>de.hdm.devdojo</groupId>
  <artifactId>compile-bridge</artifactId>
  <version>${VERSION}</version>
</dependency>
```

This bridge simplifies the integration and standardizes communication between the compiler wrapper and the DevDojo core system.

## Creating a New Compiler

You need to implement the `ICompiler` interface, which contains the method:

```java
public final class Compiler implements ICompiler {
  List<Result> compileAndRun(final String methodCode, final Object[][] arguments) throws Exception 
}
```

## What the Method Does

- `methodCode`: Contains the source code for the method that needs to be tested.
- `arguments`: A test matrix in the form of `Object[][]`.

Each row in the `arguments` array represents a single test run, and each column contains input values passed to the method.

**Example**

Given the following method:

```java
public int add(int a, int b) {
  return a + b;
}
```

And the test matrix:

```json
[[5, 10], [4, 6]]
```

This results in two test executions:

- Test 1: `a = 5`, `b = 10`
- Test 2: `a = 4`, `b = 6`

The system will evaluate the method using these inputs and collect the results in a standardized format.

## Starting the Compiler Server

Each compiler must run as its own process and be initialized with the following entry point:

```java
public final class Runtime {
  public static void main(final String[] args) throws Exception {
    CompilerContext
      .instance()
      .compiler(new Compiler());

    CompilerServer
      .instance()
      .begin();
  }
}
```

This setup registers your compiler implementation and starts the server loop for receiving and processing compile/run requests.

## Summary

DevDojo's architecture allows for the seamless addition of new programming languages through modular Java-based compiler
wrappers. By standardizing interaction via the compile bridge and test matrix, the platform ensures uniform behavior and scalability 
across all supported languages.
