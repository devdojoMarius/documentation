# Rate Limiting 

The application implements **rate limiting** to control how frequently users can access certain resources or perform specific actions. 
This protects the system from abuse and ensures fair usage across all users.

Rate limiting is based on **token buckets**, where each user is assigned a bucket that refills over time with tokens. 
A token is required for each request or operation, and when no tokens are available, the request is rejected or delayed.

## GraphQL Rate Limit

Each user is allowed to perform up to **25 GraphQL requests per second**.

While this limit typically has no noticeable impact on regular users, it plays a critical role in 
**thwarting abuse or denial-of-service (DoS) attacks** by restricting rapid, repeated access attempts.

## Compiler Rate Limit

Users are allowed to send **only 1 compilation request per second**.

Compilation involves significant CPU and memory usage. 
This limit is enforced to **protect system resources** and ensure stability when multiple users are active simultaneously.
