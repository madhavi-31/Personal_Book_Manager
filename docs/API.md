# Personal Book Manager API

Base URL (local): `http://localhost:5000`

Protected routes require:

```text
Authorization: Bearer <token>
```

## Health

### `GET /api/health`

Public health check.

## Authentication

### `POST /api/auth/register`

```json
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "StrongPass123"
}
```

### `POST /api/auth/login`

```json
{
  "email": "test@example.com",
  "password": "StrongPass123"
}
```

Returns a JWT and safe user fields.

### `POST /api/auth/logout`

Stateless logout acknowledgement. Clients must remove the stored token.

### `GET /api/auth/me`

Protected. Returns the authenticated user.

## Books

Book fields:

- `title`
- `author`
- `tags`
- `status`: `Want to Read`, `Reading`, or `Completed`

### `POST /api/books`

Protected. `owner` is derived from the JWT.

### `GET /api/books`

Protected. Optional:

- `status`
- `tag`
- `search`

Examples:

```text
/api/books?status=Reading
/api/books?tag=fiction
/api/books?search=clean
```

### `GET /api/books/dashboard`

Protected dashboard totals.

### `PATCH /api/books/:id`

Protected. Updates supplied fields, including reading status.

### `PUT /api/books/:id`

Protected alias for update behavior.

### `DELETE /api/books/:id`

Protected.

## Status codes

- `200`: Success
- `201`: Resource created
- `400`: Invalid input or ID
- `401`: Missing/invalid authentication
- `404`: Route or owned resource not found
- `409`: Duplicate resource
- `500`: Server error
