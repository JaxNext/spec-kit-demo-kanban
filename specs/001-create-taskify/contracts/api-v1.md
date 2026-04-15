# API Contract: Taskify Core v1 (REST)

## Base URL: `/api/v1`

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/users` | `GET` | List all predefined users. |
| `/projects` | `GET` | List all sample projects. |
| `/projects/{id}` | `GET` | Get project details including members and tasks. |
| `/tasks` | `POST` | Create a new task. |
| `/tasks/{id}` | `PATCH` | Update task status, title, or assignee. |
| `/tasks/{id}` | `DELETE` | Delete a task. |
| `/tasks/{id}/comments` | `POST` | Post a new comment. |
| `/tasks/{id}/comments/{cid}` | `PATCH` | Edit own comment. |
| `/tasks/{id}/comments/{cid}` | `DELETE` | Delete own comment. |
| `/notifications` | `GET` | Get notifications for the active user. |

## Data Schemas

### Task Object
```json
{
  "id": "uuid",
  "title": "Implement auth",
  "status": "TODO",
  "assignee": { "id": "uuid", "name": "Bob" },
  "projectId": "uuid"
}
```

### Comment Object
```json
{
  "id": "uuid",
  "text": "Fixed the bug",
  "authorId": "uuid",
  "createdAt": "iso-date"
}
```

## Error Codes
- `400 Bad Request`: Input validation failed (Zod).
- `403 Forbidden`: Attempting to edit/delete a comment owned by another user.
- `404 Not Found`: Entity not found.
