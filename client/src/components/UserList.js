// ─────────────────────────────────────────────────────────────────────────────
// client/src/components/UserList.js
//
// Renders the list of users fetched from the backend.
//
// Props:
//   users     — array of user objects from MongoDB
//   onEdit    — called with a user object when the Edit button is clicked
//   onDelete  — called with a user's _id when the Delete button is clicked
//   loading   — shows a loading state while the first fetch is in-flight
// ─────────────────────────────────────────────────────────────────────────────

import React from 'react';

export default function UserList({ users, onEdit, onDelete, loading }) {
  if (loading) return <p style={styles.msg}>Loading users…</p>;
  if (users.length === 0) return <p style={styles.msg}>No users yet. Add one above!</p>;

  return (
    <div>
      <h2 style={styles.heading}>👥  Users ({users.length})</h2>
      <table style={styles.table}>
        <thead>
          <tr>
            {['Name', 'Email', 'Age', 'Created', 'Actions'].map((h) => (
              <th key={h} style={styles.th}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id} style={styles.tr}>
              <td style={styles.td}>{user.name}</td>
              <td style={styles.td}>{user.email}</td>
              <td style={styles.td}>{user.age ?? '—'}</td>
              <td style={styles.td}>{new Date(user.createdAt).toLocaleDateString()}</td>
              <td style={styles.td}>
                <button style={styles.btnEdit}   onClick={() => onEdit(user)}>Edit</button>
                <button style={styles.btnDelete} onClick={() => onDelete(user._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ── Inline styles ─────────────────────────────────────────────────────────────
const styles = {
  heading:   { fontSize: '1.1rem', marginBottom: '0.75rem' },
  msg:       { color: '#6c757d', fontStyle: 'italic' },
  table:     { width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' },
  th:        { textAlign: 'left', padding: '0.6rem 0.8rem', background: '#0078d4', color: '#fff' },
  tr:        { borderBottom: '1px solid #dee2e6' },
  td:        { padding: '0.6rem 0.8rem' },
  btnEdit:   { marginRight: 6, padding: '0.3rem 0.8rem', background: '#17a2b8', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' },
  btnDelete: { padding: '0.3rem 0.8rem', background: '#dc3545', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' },
};
