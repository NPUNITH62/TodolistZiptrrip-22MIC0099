# 📝 Todo Application

A full-stack Todo application built with **React** (multi-page frontend) and **Node.js + Express** (REST API backend), with file-based persistence.

---

## 🚀 Features

### Frontend (React)
- **Page 1 — Todos List (`/`)**: View, add, edit, delete, and filter todos
- **Page 2 — Todo Detail (`/todo/:id`)**: View full details of a single todo via query param
- Priority levels: High / Medium / Low with colour-coded badges
- Overdue detection with visual warnings
- Search bar to filter todos by title/description
- Filter tabs: All, Active, Done, High Priority
- Stats dashboard (Total / Active / Completed / High Priority)
- Toast notifications for all actions
- Edit modal with form validation
- Fully responsive design

### Backend (Node.js + Express)
- Full **CRUD REST API** for todos
- File-based persistence (`data/todos.json`) — no database setup required
- CORS enabled for local frontend dev
- UUID-based IDs for each todo
- Auto-tracked `createdAt` and `updatedAt` timestamps

---

## 📁 Project Structure

```
todo-app/
├── backend/
│   ├── server.js          # Express app & all API routes
│   ├── package.json
│   └── data/
│       └── todos.json     # Persistent file storage
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js         # Router + Navbar
│   │   ├── index.js
│   │   ├── index.css      # All styles
│   │   ├── api.js         # Fetch helpers for API calls
│   │   └── pages/
│   │       ├── TodosPage.js       # Page 1: Todo list
│   │       └── TodoDetailPage.js  # Page 2: Single todo
│   └── package.json
├── README.md
├── API.md
└── FEATURES.md
```

---

## ⚙️ Setup & Running

### Prerequisites
- Node.js v16+
- npm

### 1. Start the Backend
```bash
cd backend
npm install
npm start
# Runs on http://localhost:5000
```

### 2. Start the Frontend
```bash
cd frontend
npm install
npm start
# Runs on http://localhost:3000
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6 |
| Backend | Node.js, Express 4 |
| Persistence | File-based (`todos.json`) |
| Styling | Pure CSS (CSS variables, no library) |
| IDs | UUID v4 |

---

## 📄 Documentation

- [API Reference](./API.md) — all endpoints with request/response examples
- [Features Guide](./FEATURES.md) — detailed feature walkthrough
