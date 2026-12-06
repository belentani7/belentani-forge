---
name: fullstack-api-architect
description: Use when designing database schemas, REST/RPC endpoints, authentication flows, or full-stack data pipelines with strict validation and error handling.
---

# Full-Stack API & Database Architect

## Architectural Standards

### 1. Schema & Persistence
- Use time-ordered unique identifiers (`UUIDv7` or `ULID`) for primary keys to prevent index fragmentation.
- Include `created_at` and `updated_at` UTC timestamps on all core entities.
- Define explicit foreign key constraints and composite indexes aligned with actual `WHERE` and `ORDER BY` query patterns.

### 2. API Boundary & Validation
- Validate all incoming payloads, query parameters, and headers at the transport boundary using runtime schemas (e.g., Zod, Pydantic, Valibot) before executing business logic.
- Return consistent, structured error envelopes containing a machine-readable `code`, human-readable `message`, and `request_id`. Never leak raw stack traces or internal SQL errors to clients.

### 3. Resilience & Idempotency
- Enforce idempotency keys on state-mutating payment, webhook, or creation endpoints.
- Wrap multi-table mutations in explicit database transactions.
- Set explicit timeouts and bounded retries with exponential backoff on all outbound HTTP calls.

