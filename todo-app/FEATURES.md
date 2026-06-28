# ✨ Features Guide

## Page 1 — Todos List (`/`)

### Stats Dashboard
Four live-updating cards at the top show:
- **Total**: all todos ever created
- **Active**: incomplete todos
- **Completed**: done todos
- **High Priority**: unfinished high-priority items

### Search
Full-text search bar filters todos by **title** or **description** in real-time (no submit needed).

### Filter Tabs
| Tab | Shows |
|-----|-------|
| All | Every todo |
| Active | Incomplete todos only |
| Done | Completed todos only |
| 🔴 High Priority | Incomplete high-priority todos |

### Sorting
Todos are auto-sorted:
1. Incomplete before completed
2. High → Medium → Low priority within each group

### Todo Card
Each card shows:
- Checkbox (click to toggle complete/incomplete)
- Title (struck through when completed)
- Description preview (first 80 chars)
- Priority badge (colour coded)
- Due date (red with ⚠️ if overdue)
- Edit and Delete action buttons

Clicking the card body (not the buttons) navigates to the **Detail Page**.

### Add Todo (Modal)
Click **+ Add Todo** to open a modal form with:
- Title (required)
- Description (optional)
- Priority: High / Medium / Low
- Due Date (date picker)

### Edit Todo (Modal)
Click ✏️ on any card to open the same modal pre-filled with existing data.

### Delete Todo
Click 🗑️ on any card. A browser confirm dialog prevents accidental deletion.

### Toast Notifications
Brief bottom-right notifications confirm: created, updated, deleted actions.

---

## Page 2 — Todo Detail (`/todo/:id`)

Navigate here by clicking a todo card, or directly via URL with the todo's UUID.

### What's shown
- Full title (struck through if completed)
- Status badge (In Progress / Completed)
- Overdue warning badge (if applicable)
- Full description text
- Priority badge
- Due Date, Created At, Last Updated, and Todo ID

### Actions available
- **✏️ Edit**: Switches the card to inline edit mode
- **✅ Mark Complete / ↩️ Mark Incomplete**: Toggles status
- **🗑️ Delete**: Deletes and redirects to the list page
- **← Back to All Todos**: Returns to list

### Inline Edit Mode
When editing on the detail page, the card transforms into a form. Cancel reverts without saving.

---

## Data Persistence

All todos are saved to `backend/data/todos.json`. The file is:
- Created automatically if it doesn't exist
- Human-readable JSON format
- Updated on every Create / Update / Delete operation

No database installation required.

---

## CSS Architecture

All styles live in `frontend/src/index.css` using **CSS custom properties** (`--primary`, `--danger`, etc.) for consistent theming. No CSS framework is used — pure vanilla CSS with:
- Flexbox and CSS Grid for layout
- Custom checkbox styling
- Responsive breakpoints at 600px
- Smooth transitions and hover effects
- Toast animation via `@keyframes`
