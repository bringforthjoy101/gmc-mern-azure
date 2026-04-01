// ─────────────────────────────────────────────────────────────────────────────
// client/src/App.js
//
// Root component — orchestrates state and wires UserForm + UserList together.
//
// Data flow:
//   mount → fetchUsers() → setUsers(data)
//   add   → createUser() → fetchUsers()
//   edit  → setEditing(user) → UserForm pre-fills → updateUser() → fetchUsers()
//   delete → deleteUser(id) → fetchUsers()
//
// All API calls go through src/api.js which uses relative /api/* URLs —
// transparently proxied in dev and natively resolved on Azure in production.
// ─────────────────────────────────────────────────────────────────────────────

import React, { useState, useEffect, useCallback } from 'react';
import UserForm from './components/UserForm';
import UserList from './components/UserList';
import { getUsers, createUser, updateUser, deleteUser } from './api';

export default function App() {
  const [users,   setUsers]   = useState([]);
  const [editing, setEditing] = useState(null);    // user object being edited, or null
  const [loading, setLoading] = useState(true);
  const [saving,  setSaving]  = useState(false);
  const [error,   setError]   = useState('');

  // ── Fetch all users ────────────────────────────────────────────────────────
  const fetchUsers = useCallback(async () => {
    try {
      setError('');
      const res = await getUsers();
      setUsers(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Load on mount
  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  // ── Create or update ───────────────────────────────────────────────────────
  const handleSubmit = async (payload) => {
    setSaving(true);
    setError('');
    try {
      if (editing) {
        await updateUser(editing._id, payload);
        setEditing(null);
      } else {
        await createUser(payload);
      }
      await fetchUsers();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // ── Delete ─────────────────────────────────────────────────────────────────
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this user?')) return;
    setError('');
    try {
      await deleteUser(id);
      await fetchUsers();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={styles.page}>
      {/* ── Header ── */}
      <header style={styles.header}>
        <h1 style={styles.logo}>🌐 GMC MERN App</h1>
        <span style={styles.badge}>Hosted on Azure</span>
      </header>

      <main style={styles.main}>
        {/* Error banner */}
        {error && <div style={styles.error}>⚠️ {error}</div>}

        {/* Add / Edit form */}
        <UserForm
          initial={editing}
          onSubmit={handleSubmit}
          onCancel={() => setEditing(null)}
          loading={saving}
        />

        {/* User table */}
        <UserList
          users={users}
          onEdit={setEditing}
          onDelete={handleDelete}
          loading={loading}
        />
      </main>

      <footer style={styles.footer}>
        MERN stack · Express · MongoDB Atlas · React · Microsoft Azure
      </footer>
    </div>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────
const styles = {
  page:   { fontFamily: "'Segoe UI', sans-serif", minHeight: '100vh', background: '#f0f4f8' },
  header: { background: '#0078d4', color: '#fff', padding: '1rem 2rem', display: 'flex', alignItems: 'center', gap: '1rem' },
  logo:   { margin: 0, fontSize: '1.4rem' },
  badge:  { background: '#005a9e', padding: '0.25rem 0.75rem', borderRadius: 20, fontSize: '0.8rem' },
  main:   { maxWidth: 900, margin: '2rem auto', padding: '0 1rem' },
  error:  { background: '#f8d7da', color: '#721c24', padding: '0.75rem 1rem', borderRadius: 6, marginBottom: '1rem' },
  footer: { textAlign: 'center', padding: '1.5rem', color: '#6c757d', fontSize: '0.8rem', marginTop: '3rem' },
};
