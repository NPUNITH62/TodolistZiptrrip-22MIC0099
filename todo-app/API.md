# 📡 API Reference

Base URL: `http://localhost:5000/api`

---

## Todo Object

```json
{
  "id": "uuid-v4-string",
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "priority": "high",
  "dueDate": "2025-06-30",
  "completed": false,
  "createdAt": "2025-06-25T10:00:00.000Z",
  "updatedAt": "2025-06-25T10:00:00.000Z"
}
```

| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Unique UUID |
| `title` | string | Required |
| `description` | string | Optional detail |
| `priority` | `"high"` / `"medium"` / `"low"` | Default: `"medium"` |
| `dueDate` | `"YYYY-MM-DD"` or null | Optional |
| `completed` | boolean | Default: `false` |
| `createdAt` | ISO string | Auto-set |
| `updatedAt` | ISO string | Auto-updated |

---

## Endpoints

### GET /api/todos
Returns all todos.

**Response `200`:**
```json
[
  { "id": "...", "title": "...", ... }
]
```

---

### GET /api/todos/:id
Returns a single todo by ID.

**Response `200`:**
```json
{ "id": "abc123", "title": "Buy groceries", ... }
```

**Response `404`:**
```json
{ "error": "Todo not found" }
```

---

### POST /api/todos
Creates a new todo.

**Request Body:**
```json
{
  "title": "Buy groceries",
  "description": "Milk, eggs",
  "priority": "high",
  "dueDate": "2025-06-30"
}
```

**Response `201`:**
```json
{ "id": "new-uuid", "title": "Buy groceries", "completed": false, ... }
```

**Response `400`:**
```json
{ "error": "Title is required" }
```

---

### PUT /api/todos/:id
Updates fields of an existing todo. All fields are optional.

**Request Body (any combination):**
```json
{
  "title": "Updated title",
  "completed": true,
  "priority": "low"
}
```

**Response `200`:**
```json
{ "id": "abc123", "title": "Updated title", "completed": true, ... }
```

---

### DELETE /api/todos/:id
Deletes a todo permanently.

**Response `200`:**
```json
{ "message": "Todo deleted successfully" }
```

**Response `404`:**
```json
{ "error": "Todo not found" }
```

---

## Error Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad request (validation failed) |
| 404 | Todo not found |
| 500 | Server error |
