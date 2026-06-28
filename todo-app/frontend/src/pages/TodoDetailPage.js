import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTodo, updateTodo, deleteTodo } from '../api';

export default function TodoDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [todo, setTodo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({});

  useEffect(() => {
    getTodo(id)
      .then(data => { setTodo(data); setForm(data); })
      .catch(() => setError('Todo not found'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleToggle = async () => {
    const updated = await updateTodo(id, { completed: !todo.completed });
    setTodo(updated);
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this todo?')) return;
    await deleteTodo(id);
    navigate('/');
  };

  const handleSave = async () => {
    const updated = await updateTodo(id, {
      title: form.title,
      description: form.description,
      priority: form.priority,
      dueDate: form.dueDate
    });
    setTodo(updated);
    setEditing(false);
  };

  const formatDate = d => d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : '—';
  const formatDateTime = d => d ? new Date(d).toLocaleString('en-IN') : '—';

  const priorityColor = { high: 'var(--danger)', medium: 'var(--warning)', low: 'var(--success)' };
  const isOverdue = todo && !todo.completed && todo.dueDate && new Date(todo.dueDate) < new Date();

  if (loading) return <div className="page"><p style={{ color: 'var(--text-muted)' }}>Loading...</p></div>;
  if (error) return <div className="page"><p style={{ color: 'var(--danger)' }}>{error}</p></div>;

  return (
    <div className="page">
      <div className="detail-back" onClick={() => navigate('/')}>
        ← Back to All Todos
      </div>

      <div className="detail-card">
        {editing ? (
          <>
            <div className="form-group">
              <label className="form-label">Title *</label>
              <input className="form-input" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} autoFocus />
            </div>
            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea className="form-textarea" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Priority</label>
                <select className="form-select" value={form.priority} onChange={e => setForm(f => ({ ...f, priority: e.target.value }))}>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Due Date</label>
                <input className="form-input" type="date" value={form.dueDate || ''} onChange={e => setForm(f => ({ ...f, dueDate: e.target.value }))} />
              </div>
            </div>
            <div className="detail-actions">
              <button className="btn btn-ghost" onClick={() => setEditing(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave}>Save Changes</button>
            </div>
          </>
        ) : (
          <>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
              <h1 className="detail-title" style={{ textDecoration: todo.completed ? 'line-through' : 'none', color: todo.completed ? 'var(--text-muted)' : 'var(--text)' }}>
                {todo.title}
              </h1>
              <span className={`badge badge-${todo.priority}`} style={{ fontSize: '0.85rem', padding: '0.35rem 0.9rem' }}>
                {todo.priority} priority
              </span>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.75rem', flexWrap: 'wrap' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.3rem',
                padding: '0.3rem 0.9rem', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '600',
                background: todo.completed ? '#dcfce7' : '#fef3c7',
                color: todo.completed ? '#16a34a' : '#d97706'
              }}>
                {todo.completed ? '✅ Completed' : '⏳ In Progress'}
              </span>
              {isOverdue && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', padding: '0.3rem 0.9rem', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '600', background: '#fee2e2', color: '#dc2626' }}>
                  ⚠️ Overdue
                </span>
              )}
            </div>

            {todo.description && (
              <div className="detail-section">
                <div className="detail-label">Description</div>
                <div className="detail-value" style={{ whiteSpace: 'pre-wrap', lineHeight: 1.7 }}>{todo.description}</div>
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>
              <div>
                <div className="detail-label">Due Date</div>
                <div className="detail-value" style={{ color: isOverdue ? 'var(--danger)' : 'var(--text)' }}>
                  {formatDate(todo.dueDate)}
                </div>
              </div>
              <div>
                <div className="detail-label">Created At</div>
                <div className="detail-value">{formatDateTime(todo.createdAt)}</div>
              </div>
              <div>
                <div className="detail-label">Last Updated</div>
                <div className="detail-value">{formatDateTime(todo.updatedAt)}</div>
              </div>
              <div>
                <div className="detail-label">Todo ID</div>
                <div className="detail-value" style={{ fontSize: '0.8rem', fontFamily: 'monospace', color: 'var(--text-muted)' }}>{todo.id}</div>
              </div>
            </div>

            <div className="detail-actions">
              <button className="btn btn-ghost" onClick={() => setEditing(true)}>✏️ Edit</button>
              <button
                className={`btn ${todo.completed ? 'btn-ghost' : 'btn-success'}`}
                onClick={handleToggle}
              >
                {todo.completed ? '↩️ Mark Incomplete' : '✅ Mark Complete'}
              </button>
              <button className="btn btn-danger" onClick={handleDelete}>🗑️ Delete</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
