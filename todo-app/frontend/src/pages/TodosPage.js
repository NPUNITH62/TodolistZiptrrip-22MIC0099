import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { getTodos, createTodo, updateTodo, deleteTodo } from '../api';

function Toast({ message, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2500);
    return () => clearTimeout(t);
  }, [onDone]);
  return <div className="toast">{message}</div>;
}

function AddEditModal({ todo, onClose, onSave }) {
  const [form, setForm] = useState({
    title: todo?.title || '',
    description: todo?.description || '',
    priority: todo?.priority || 'medium',
    dueDate: todo?.dueDate || ''
  });
  const [error, setError] = useState('');

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async () => {
    if (!form.title.trim()) { setError('Title is required'); return; }
    await onSave(form);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-title">{todo ? 'Edit Todo' : 'New Todo'}</span>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        {error && <p style={{ color: 'var(--danger)', marginBottom: '1rem', fontSize: '0.875rem' }}>{error}</p>}
        <div className="form-group">
          <label className="form-label">Title *</label>
          <input className="form-input" name="title" value={form.title} onChange={handleChange} placeholder="What needs to be done?" autoFocus />
        </div>
        <div className="form-group">
          <label className="form-label">Description</label>
          <textarea className="form-textarea" name="description" value={form.description} onChange={handleChange} placeholder="Add details (optional)" />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label className="form-label">Priority</label>
            <select className="form-select" name="priority" value={form.priority} onChange={handleChange}>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Due Date</label>
            <input className="form-input" type="date" name="dueDate" value={form.dueDate} onChange={handleChange} />
          </div>
        </div>
        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit}>{todo ? 'Save Changes' : 'Add Todo'}</button>
        </div>
      </div>
    </div>
  );
}

export default function TodosPage() {
  const navigate = useNavigate();
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editTodo, setEditTodo] = useState(null);
  const [toast, setToast] = useState('');

  const load = useCallback(async () => {
    try {
      const data = await getTodos();
      setTodos(data);
    } catch { setToast('Failed to load todos'); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleCreate = async (form) => {
    const t = await createTodo(form);
    setTodos(prev => [...prev, t]);
    setToast('Todo created!');
  };

  const handleUpdate = async (form) => {
    const t = await updateTodo(editTodo.id, form);
    setTodos(prev => prev.map(x => x.id === t.id ? t : x));
    setToast('Todo updated!');
    setEditTodo(null);
  };

  const handleToggle = async (todo, e) => {
    e.stopPropagation();
    const t = await updateTodo(todo.id, { completed: !todo.completed });
    setTodos(prev => prev.map(x => x.id === t.id ? t : x));
  };

  const handleDelete = async (todo, e) => {
    e.stopPropagation();
    if (!window.confirm('Delete this todo?')) return;
    await deleteTodo(todo.id);
    setTodos(prev => prev.filter(x => x.id !== todo.id));
    setToast('Todo deleted');
  };

  const filtered = todos
    .filter(t => {
      if (filter === 'active') return !t.completed;
      if (filter === 'completed') return t.completed;
      if (filter === 'high') return t.priority === 'high' && !t.completed;
      return true;
    })
    .filter(t => t.title.toLowerCase().includes(search.toLowerCase()) || t.description.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      const prio = { high: 0, medium: 1, low: 2 };
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
      return prio[a.priority] - prio[b.priority];
    });

  const stats = {
    total: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length,
    high: todos.filter(t => t.priority === 'high' && !t.completed).length
  };

  const priorityBadge = p => <span className={`badge badge-${p}`}>{p}</span>;

  const formatDate = d => d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : null;

  const isOverdue = t => !t.completed && t.dueDate && new Date(t.dueDate) < new Date();

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">📝 My Todos</h1>
        <button className="btn btn-primary" onClick={() => { setEditTodo(null); setShowModal(true); }}>
          + Add Todo
        </button>
      </div>

      <div className="stats-row">
        <div className="stat-card"><div className="stat-number">{stats.total}</div><div className="stat-label">Total</div></div>
        <div className="stat-card"><div className="stat-number" style={{ color: 'var(--warning)' }}>{stats.active}</div><div className="stat-label">Active</div></div>
        <div className="stat-card"><div className="stat-number" style={{ color: 'var(--success)' }}>{stats.completed}</div><div className="stat-label">Completed</div></div>
        <div className="stat-card"><div className="stat-number" style={{ color: 'var(--danger)' }}>{stats.high}</div><div className="stat-label">High Priority</div></div>
      </div>

      <input className="search-bar" placeholder="Search todos..." value={search} onChange={e => setSearch(e.target.value)} />

      <div className="filters">
        {['all', 'active', 'completed', 'high'].map(f => (
          <button key={f} className={`filter-btn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
            {f === 'all' ? 'All' : f === 'active' ? 'Active' : f === 'completed' ? 'Done' : '🔴 High Priority'}
          </button>
        ))}
      </div>

      {loading && <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>Loading...</p>}

      {!loading && filtered.length === 0 && (
        <div className="empty-state">
          <div className="icon">📭</div>
          <h3>No todos here</h3>
          <p>Add your first todo to get started!</p>
        </div>
      )}

      {filtered.map(todo => (
        <div
          key={todo.id}
          className={`todo-item ${todo.completed ? 'completed' : ''}`}
          onClick={() => navigate(`/todo/${todo.id}`)}
        >
          <div
            className={`todo-checkbox ${todo.completed ? 'checked' : ''}`}
            onClick={e => handleToggle(todo, e)}
          >
            {todo.completed && '✓'}
          </div>
          <div className="todo-content">
            <div className="todo-title">{todo.title}</div>
            {todo.description && <div className="todo-desc">{todo.description.slice(0, 80)}{todo.description.length > 80 ? '…' : ''}</div>}
            <div className="todo-meta">
              {priorityBadge(todo.priority)}
              {todo.completed && <span className="badge badge-done">Done</span>}
              {todo.dueDate && (
                <span style={{ fontSize: '0.78rem', color: isOverdue(todo) ? 'var(--danger)' : 'var(--text-muted)' }}>
                  {isOverdue(todo) ? '⚠️ ' : '📅 '}{formatDate(todo.dueDate)}
                </span>
              )}
            </div>
          </div>
          <div className="todo-actions" onClick={e => e.stopPropagation()}>
            <button className="btn btn-ghost btn-sm" onClick={() => { setEditTodo(todo); setShowModal(true); }}>✏️</button>
            <button className="btn btn-danger btn-sm" onClick={e => handleDelete(todo, e)}>🗑️</button>
          </div>
        </div>
      ))}

      {(showModal || editTodo) && (
        <AddEditModal
          todo={editTodo}
          onClose={() => { setShowModal(false); setEditTodo(null); }}
          onSave={editTodo ? handleUpdate : handleCreate}
        />
      )}

      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </div>
  );
}
