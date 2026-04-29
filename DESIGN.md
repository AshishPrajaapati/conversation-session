# DESIGN

## 1) How did you ensure idempotency?

I handled idempotency mostly at the database boundary, then reinforced it in service logic.

- For `POST /api/v1/sessions`, `sessionId` has a unique index. I try to insert first; if Mongo returns duplicate key (`11000`), I fetch and return the existing session. So duplicate requests return the same logical result.
- For `POST /api/v1/sessions/:sessionId/events`, I use a composite unique index on `(sessionId, eventId)`. If a duplicate arrives, I fetch the existing event:
  - if payload/type/timestamp match, I treat it as idempotent success;
  - if content differs, I return `409 Conflict`.
- For `POST /api/v1/sessions/:sessionId/complete`, the update is conditional (`status != completed`), so calling it multiple times keeps the outcome stable.

## 2) How does your design behave under concurrent requests?

I assume concurrent writes are normal and rely on MongoDB uniqueness constraints as the source of truth.

- If two requests race to create the same session/event, one write wins and the other gets duplicate key. The loser path reads existing data and returns a deterministic response.
- That means no duplicate session rows and no duplicate events for the same `(sessionId, eventId)`.
- For completion, concurrent calls can race on timing, but they converge to the same final state: `completed` with `endedAt` set.

## 3) What MongoDB indexes did you choose and why?

I kept indexes focused on required API paths:

- `ConversationSession`
  - unique index on `sessionId` for idempotent upsert behavior and fast lookup
  - index on `status` for operational filtering (for example, if we later query active/completed sessions)
- `ConversationEvent`
  - unique composite index on `(sessionId, eventId)` for duplicate prevention
  - index on `(sessionId, timestamp, _id)` to support sorted, paginated event reads per session

## 4) How would you scale this system for millions of sessions per day?

If volume grows to millions/day, I would scale in stages:

- partition by `sessionId` (or hashed `sessionId`) to spread write load
- run multiple stateless Nest instances behind a load balancer with proper connection pooling
- move from offset pagination to cursor pagination for large event streams
- archive older completed data to colder storage with retention rules
- add stronger observability (latency, error rates, DB saturation) and edge rate-limiting/backpressure

## 5) What did you intentionally keep out of scope, and why?

I kept the scope tight to prioritize correctness of core behavior:

- auth/authz: excluded by assignment
- background jobs/queues: excluded by assignment
- distributed transactions and cross-service ordering guarantees: beyond current single-service scope
- full CI/CD pipeline and exhaustive tests: useful in production, but not essential for demonstrating core decisions here
- broader platform features (advanced filtering/versioning strategy): intentionally avoided to keep the solution readable and focused
