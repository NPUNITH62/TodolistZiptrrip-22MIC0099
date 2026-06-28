import React from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import TodosPage from './pages/TodosPage';
import TodoDetailPage from './pages/TodoDetailPage';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span>✅</span> TodoApp
      </div>
      <div className="navbar-links">
        <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>
          All Todos
        </NavLink>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<TodosPage />} />
        <Route path="/todo/:id" element={<TodoDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}
