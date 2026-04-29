# Conversation Session Service

NestJS + MongoDB backend for managing conversation sessions and immutable events.

## Setup Instructions

1. Install dependencies:

```bash
npm install
```

2. Copy environment file:

```bash
cp .env.example .env
```

3. Ensure MongoDB is running locally (or update `MONGODB_URI` in `.env`).

## Run the Project

Development mode:

```bash
npm run start:dev
```

Production build:

```bash
npm run build
npm run start:prod
```

Default API base URL: `http://localhost:3000/api/v1`

## Swagger (OpenAPI)

Swagger UI is available at:

- `http://localhost:3000/api-docs`
- `http://127.0.0.1:3000/api-docs`

## API Endpoints

### 1) Create or Upsert Session

`POST /api/v1/sessions`

Request body example:

```json
{
  "sessionId": "s-1001",
  "status": "initiated",
  "language": "en",
  "startedAt": "2026-04-27T15:00:00.000Z",
  "metadata": {
    "source": "ivr"
  }
}
```

### 2) Add Event to Session

`POST /api/v1/sessions/:sessionId/events`

Request body example:

```json
{
  "eventId": "e-1",
  "type": "user_speech",
  "payload": {
    "text": "Hello"
  },
  "timestamp": "2026-04-27T15:00:03.000Z"
}
```

### 3) Get Session with Events

`GET /api/v1/sessions/:sessionId?offset=0&limit=50&includeTotal=true`

- Events are sorted by `timestamp` ascending (tie-breaker `_id`)
- Supports pagination via `offset` + `limit`

### 4) Get All Events for a Session

`GET /api/v1/sessions/:sessionId/events`

Returns all events for the given session, ordered by `timestamp` ascending (tie-breaker `_id`).

### 5) Get Event Detail by Session and Event ID

`GET /api/v1/sessions/:sessionId/events/:eventId`

Returns one event document. If session or event does not exist, returns `404`.

### 6) Complete Session

`POST /api/v1/sessions/:sessionId/complete`

## Module Structure

- `routing` module: versioned route layer (`/api/v1/...`)
- `sessions` module: session creation, read (with paginated events), completion
- `events` module: event write + event read endpoints and event data access

## Assumptions Made

- `sessionId` is globally unique and provided by upstream systems.
- `eventId` is unique only within a session (composite uniqueness).
- For duplicate event inserts:
  - same `eventId` + same content => idempotent success (existing event returned)
  - same `eventId` + different content => `409 Conflict`
- `startedAt` and event `timestamp` are provided by the caller and validated as ISO dates.

## Notes

- This implementation focuses on correctness, idempotency, and readability.
- See `DESIGN.md` for concurrency behavior, indexing, and scaling rationale.
