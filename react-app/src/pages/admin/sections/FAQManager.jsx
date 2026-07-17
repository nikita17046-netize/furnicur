import React, { useState, useEffect } from 'react';
import { getFAQs, saveFAQs, getCategories } from '../../../utils/dataStore';

const FAQManager = () => {
  const [faqs, setFaqs] = useState([]);
  const [categories, setCategories] = useState([]);
  
  const [showModal, setShowModal] = useState(false);
  const [editFaq, setEditFaq] = useState(null);
  const [form, setForm] = useState({ id: '', question: '', answer: '', category: '' });
  
  const [confirmDelete, setConfirmDelete] = useState(null);

  useEffect(() => {
    const loadData = () => {
      setFaqs(getFAQs());
      setCategories(getCategories());
    };
    loadData();
    window.addEventListener('rannade-data-update', loadData);
    return () => window.removeEventListener('rannade-data-update', loadData);
  }, []);

  const openAdd = () => {
    setEditFaq(null);
    setForm({ id: '', question: '', answer: '', category: categories[0]?.label || 'General' });
    setShowModal(true);
  };

  const openEdit = (faq) => {
    setEditFaq(faq);
    setForm({ ...faq });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.question.trim() || !form.answer.trim()) return alert("Question and Answer are required");
    
    let updated;
    if (editFaq) {
      updated = faqs.map(f => f.id === editFaq.id ? { ...f, ...form } : f);
    } else {
      const newId = `faq${Date.now()}`;
      updated = [...faqs, { ...form, id: newId }];
    }
    
    saveFAQs(updated);
    setShowModal(false);
  };

  const handleDelete = () => {
    if (!confirmDelete) return;
    const updated = faqs.filter(f => f.id !== confirmDelete.id);
    saveFAQs(updated);
    setConfirmDelete(null);
  };

  return (
    <div className="admin-section">
      <div className="admin-header-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h2>Manage FAQs</h2>
          <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Add, edit or delete Frequently Asked Questions</p>
        </div>
        <button className="admin-btn admin-btn--gold" onClick={openAdd}>
          ＋ Add FAQ
        </button>
      </div>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th style={{ width: '40%' }}>Question</th>
              <th>Category</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {faqs.length === 0 ? (
              <tr><td colSpan={3}><div className="admin-empty">No FAQs found</div></td></tr>
            ) : faqs.map(f => (
              <tr key={f.id}>
                <td><strong>{f.question}</strong></td>
                <td><span className="admin-badge admin-badge--blue">{f.category}</span></td>
                <td>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="admin-btn admin-btn--outline admin-btn--sm" onClick={() => openEdit(f)}>✏️ Edit</button>
                    <button className="admin-btn admin-btn--danger admin-btn--sm" onClick={() => setConfirmDelete(f)}>🗑️ Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="admin-modal-overlay" onClick={e => e.target === e.currentTarget && setShowModal(false)}>
          <div className="admin-modal" style={{ maxWidth: '600px' }}>
            <div className="admin-modal__header">
              <div className="admin-modal__title">{editFaq ? '✏️ Edit FAQ' : '➕ Add FAQ'}</div>
              <button className="admin-modal__close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <div className="admin-modal__body">
              <div className="admin-form">
                <div className="admin-form-group">
                  <label className="admin-form-label">Category *</label>
                  <select className="admin-form-select" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                    <option value="General">General</option>
                    <option value="Products">Products</option>
                    <option value="Shipping & Delivery">Shipping & Delivery</option>
                    <option value="Payments & Orders">Payments & Orders</option>
                    <option value="Services & Installation">Services & Installation</option>
                  </select>
                  <small style={{ color: '#64748b', display: 'block', marginTop: '0.25rem' }}>These are standard FAQ categories.</small>
                </div>
                <div className="admin-form-group">
                  <label className="admin-form-label">Question *</label>
                  <input className="admin-form-input" value={form.question} onChange={e => setForm({ ...form, question: e.target.value })} placeholder="e.g. Do you offer international shipping?" />
                </div>
                <div className="admin-form-group">
                  <label className="admin-form-label">Answer *</label>
                  <textarea className="admin-form-textarea" style={{ height: '120px' }} value={form.answer} onChange={e => setForm({ ...form, answer: e.target.value })} placeholder="Write the answer here..." />
                </div>
              </div>
            </div>
            <div className="admin-modal__footer">
              <button className="admin-btn admin-btn--outline" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="admin-btn admin-btn--gold" onClick={handleSave}>
                {editFaq ? '💾 Save Changes' : '➕ Add FAQ'}
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmDelete && (
        <div className="admin-modal-overlay" onClick={e => e.target === e.currentTarget && setConfirmDelete(null)}>
          <div className="admin-confirm">
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🗑️</div>
            <h3>Delete FAQ?</h3>
            <p>Are you sure you want to delete this question? This cannot be undone.</p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '1.5rem' }}>
              <button className="admin-btn admin-btn--outline" onClick={() => setConfirmDelete(null)}>Cancel</button>
              <button className="admin-btn admin-btn--danger" onClick={handleDelete}>Yes, Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FAQManager;
