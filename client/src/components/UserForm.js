// ─────────────────────────────────────────────────────────────────────────────
// client/src/components/UserForm.js
//
// A controlled form used for both CREATING and EDITING users.
//
// Props:
//   initial   — pre-populate fields when editing (defaults to empty)
//   onSubmit  — called with { name, email, age } on form submission
//   onCancel  — called when the user clicks Cancel (only shown in edit mode)
//   loading   — disables submit button while a request is in-flight
// ─────────────────────────────────────────────────────────────────────────────

import React, { useState, useEffect } from 'react';

const EMPTY = { name: '', email: '', age: '' };

export default function UserForm({ initial, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState(EMPTY);

  // When `initial` changes (switching from add → edit mode), reset the form
  useEffect(() => {
    setForm(initial ? { name: initial.name, email: initial.email, age: initial.age ?? '' } : EMPTY);
  }, [initial]);

  // Generic change handler — works for all inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Convert age to number before passing up (or omit if blank)
    const payload = { name: form.name, email: form.email };
    if (form.age !== '') payload.age = Number(form.age);
    onSubmit(payload);
  };

  const isEditing = Boolean(initial);

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h2 style={styles.title}>{isEditing ? '✏️  Edit User' : '➕  Add User'}</h2>

      <label style={styles.label}>Name</label>
      <input
        style={styles.input}
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Full name"
        required
      />

      <label style={styles.label}>Email</label>
      <input
        style={styles.input}
        name="email"
        type="email"
        value={form.email}
        onChange={handleChange}
        placeholder="email@example.com"
        required
      />

      <label style={styles.label}>Age (optional)</label>
      <input
        style={styles.input}
        name="age"
        type="number"
        min="0"
        value={form.age}
        onChange={handleChange}
        placeholder="e.g. 28"
      />

      <div style={styles.actions}>
        <button style={styles.btnPrimary} type="submit" disabled={loading}>
          {loading ? 'Saving…' : isEditing ? 'Update' : 'Add User'}
        </button>
        {isEditing && (
          <button style={styles.btnSecondary} type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

// ── Inline styles (no external CSS dependency) ────────────────────────────────
const styles = {
  form:        { background: '#f8f9fa', borderRadius: 8, padding: '1.5rem', marginBottom: '2rem', maxWidth: 420 },
  title:       { marginTop: 0, fontSize: '1.1rem' },
  label:       { display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 4, marginTop: 12 },
  input:       { width: '100%', padding: '0.5rem', borderRadius: 4, border: '1px solid #ced4da', fontSize: '0.95rem', boxSizing: 'border-box' },
  actions:     { display: 'flex', gap: 8, marginTop: '1rem' },
  btnPrimary:  { padding: '0.5rem 1.2rem', background: '#0078d4', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer', fontWeight: 600 },
  btnSecondary:{ padding: '0.5rem 1.2rem', background: '#6c757d', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' },
};
