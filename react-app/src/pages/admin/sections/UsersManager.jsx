import React, { useState } from 'react';
import { useUsers } from '../../../hooks/useUsers';
import { saveUsers } from '../../../utils/dataStore';

import { downloadCSV } from '../../../utils/csvExport';

const UsersManager = () => {
  const users = useUsers();
  const [search, setSearch] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [editUser, setEditUser] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });

  const handleDelete = (id) => {
    const updated = users.filter(u => u.id !== id);
    saveUsers(updated);
    setConfirmDelete(null);
  };

  const openEdit = (u) => {
    setEditUser(u);
    setForm({ name: u.name || '', email: u.email || '', phone: u.phone || '', password: '' });
  };

  const handleSave = () => {
    const updated = users.map(u => u.id === editUser.id ? { ...u, name: form.name, email: form.email, phone: form.phone, password: form.password || u.password } : u);
    saveUsers(updated);
    setEditUser(null);
  };

  const filtered = users.filter(u =>
    u.name?.toLowerCase().includes(search.toLowerCase()) ||
    u.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="admin-card">
        <div className="admin-card__header">
          <div>
            <div className="admin-card__title">Users Management</div>
            <div className="admin-card__subtitle">{users.length} registered users from user panel</div>
          </div>
          <div className="admin-search">
            <span>🔍</span>
            <input placeholder="Search by name or email..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div style={{ marginLeft: '0.6rem' }}>
            <button className="admin-btn" onClick={() => downloadCSV(users, 'users.csv')}>Export CSV</button>
          </div>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={6}>
                  <div className="admin-empty">
                    <div className="admin-empty-icon">👥</div>
                    <p>{users.length === 0 ? 'No registered users yet. Users appear when someone registers on /login.' : 'No users match your search.'}</p>
                  </div>
                </td></tr>
              ) : filtered.map((u, i) => (
                <tr key={u.id}>
                  <td style={{ color: '#94a3b8', fontSize: '0.8rem' }}>{i + 1}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{
                        width: 36, height: 36, borderRadius: '50%',
                        background: `hsl(${(u.id * 47) % 360}, 60%, 70%)`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '0.8rem', fontWeight: 700, color: '#fff', flexShrink: 0
                      }}>
                        {(u.name || 'U')[0].toUpperCase()}
                      </div>
                      <div>
                        <div className="admin-table__name">{u.name || '—'}</div>
                        <div className="admin-table__sub">ID: #{u.id}</div>
                      </div>
                    </div>
                  </td>
                  <td><span style={{ color: '#475569', fontSize: '0.85rem' }}>{u.email}</span></td>
                  <td><span style={{ color: '#64748b', fontSize: '0.85rem' }}>{u.phone || '—'}</span></td>
                  <td><span className="admin-badge admin-badge--green">● Active</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="admin-btn admin-btn--outline admin-btn--sm" onClick={() => openEdit(u)}>✏️ Edit</button>
                      <button className="admin-btn admin-btn--danger admin-btn--sm" onClick={() => setConfirmDelete(u)}>
                        🗑️ Remove
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {confirmDelete && (
        <div className="admin-modal-overlay" onClick={e => e.target === e.currentTarget && setConfirmDelete(null)}>
          <div className="admin-confirm">
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>⚠️</div>
            <h3>Remove User?</h3>
            <p>Are you sure you want to remove <strong>"{confirmDelete.name}"</strong>? They will no longer be able to log in.</p>
            <div className="admin-confirm-btns">
              <button className="admin-btn admin-btn--outline" onClick={() => setConfirmDelete(null)}>Cancel</button>
              <button className="admin-btn admin-btn--danger" onClick={() => handleDelete(confirmDelete.id)}>Yes, Remove</button>
            </div>
          </div>
        </div>
      )}

      {editUser && (
        <div className="admin-modal-overlay" onClick={e => e.target === e.currentTarget && setEditUser(null)}>
          <div className="admin-modal" style={{ maxWidth: '520px' }}>
            <div className="admin-modal__header">
              <div className="admin-modal__title">Edit User</div>
              <button className="admin-modal__close" onClick={() => setEditUser(null)}>✕</button>
            </div>
            <div className="admin-modal__body">
              <div className="admin-form">
                <div className="admin-form-group">
                  <label className="admin-form-label">Name</label>
                  <input className="admin-form-input" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                </div>
                <div className="admin-form-group">
                  <label className="admin-form-label">Email</label>
                  <input className="admin-form-input" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
                </div>
                <div className="admin-form-group">
                  <label className="admin-form-label">Phone</label>
                  <input className="admin-form-input" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
                </div>
                <div className="admin-form-group">
                  <label className="admin-form-label">Password (leave blank to keep)</label>
                  <input className="admin-form-input" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} />
                </div>
              </div>
            </div>
            <div className="admin-modal__footer">
              <button className="admin-btn admin-btn--outline" onClick={() => setEditUser(null)}>Cancel</button>
              <button className="admin-btn admin-btn--gold" onClick={handleSave}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UsersManager;
