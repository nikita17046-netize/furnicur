import React, { useState, useEffect } from 'react';
import { getContactMessages, saveContactMessages } from '../../../utils/dataStore';

const ContactManager = () => {
  const [messages, setMessages] = useState([]);
  const [viewMessage, setViewMessage] = useState(null);
  const [replyText, setReplyText] = useState('');

  useEffect(() => {
    const loadData = () => {
      setMessages(getContactMessages());
    };
    loadData();
    window.addEventListener('rannade-data-update', loadData);
    return () => window.removeEventListener('rannade-data-update', loadData);
  }, []);

  const handleDelete = (id, e) => {
    if (e) e.stopPropagation();
    if (!window.confirm("Are you sure you want to delete this message?")) return;
    const updated = messages.filter(m => m.id !== id);
    saveContactMessages(updated);
    if (viewMessage && viewMessage.id === id) {
      setViewMessage(null);
      setReplyText('');
    }
  };

  const handleMarkRead = (id, e) => {
    if (e) e.stopPropagation();
    const updated = messages.map(m => m.id === id ? { ...m, read: true } : m);
    saveContactMessages(updated);
  };

  const handleSendReply = () => {
    if (!replyText.trim()) return alert("Please enter a reply.");
    const updated = messages.map(m => {
      if (m.id === viewMessage.id) {
        return {
          ...m,
          reply: replyText,
          repliedAt: Date.now(),
          readByUser: false
        };
      }
      return m;
    });
    saveContactMessages(updated);
    setViewMessage(updated.find(m => m.id === viewMessage.id));
    setReplyText('');
    alert("Reply sent to user!");
  };

  return (
    <div className="admin-section">
      <div className="admin-header-row" style={{ marginBottom: '1.5rem' }}>
        <h2>Contact Messages</h2>
        <p style={{ color: '#64748b', fontSize: '0.9rem' }}>View and manage messages from the Contact Us page</p>
      </div>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Name</th>
              <th>Email</th>
              <th>Subject</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {messages.length === 0 ? (
              <tr><td colSpan={6}><div className="admin-empty">No messages received yet.</div></td></tr>
            ) : messages.sort((a, b) => b.timestamp - a.timestamp).map(msg => (
              <tr key={msg.id} style={{ backgroundColor: msg.read ? 'transparent' : '#f0f9ff', cursor: 'pointer' }} onClick={() => { setViewMessage(msg); if (!msg.read) handleMarkRead(msg.id); }}>
                <td>{new Date(msg.timestamp).toLocaleDateString()}</td>
                <td><strong>{msg.name}</strong></td>
                <td>{msg.email}</td>
                <td>{msg.subject}</td>
                <td>
                  {msg.reply ? (
                    <span className="admin-badge admin-badge--blue">Replied</span>
                  ) : (
                    <span className={`admin-badge ${msg.read ? 'admin-badge--gray' : 'admin-badge--green'}`}>
                      {msg.read ? 'Read' : 'New'}
                    </span>
                  )}
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="admin-btn admin-btn--outline admin-btn--sm" onClick={(e) => { e.stopPropagation(); setViewMessage(msg); if (!msg.read) handleMarkRead(msg.id); }}>View</button>
                    <button className="admin-btn admin-btn--danger admin-btn--sm" onClick={(e) => handleDelete(msg.id, e)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {viewMessage && (
        <div className="admin-modal-overlay" onClick={e => e.target === e.currentTarget && setViewMessage(null)}>
          <div className="admin-modal" style={{ maxWidth: '600px' }}>
            <div className="admin-modal__header">
              <div className="admin-modal__title">Message Details</div>
              <button className="admin-modal__close" onClick={() => { setViewMessage(null); setReplyText(''); }}>✕</button>
            </div>
            <div className="admin-modal__body">
              <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <strong>From: {viewMessage.name}</strong>
                  <span style={{ color: '#64748b' }}>{new Date(viewMessage.timestamp).toLocaleString()}</span>
                </div>
                <div style={{ marginBottom: '1rem', color: '#3b82f6' }}>
                  <a href={`mailto:${viewMessage.email}`} style={{ textDecoration: 'none', color: 'inherit' }}>✉️ {viewMessage.email}</a>
                </div>
                <div style={{ fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '1rem', paddingBottom: '0.5rem', borderBottom: '1px solid #e2e8f0' }}>
                  Subject: {viewMessage.subject}
                </div>
                <div style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6', color: '#334155' }}>
                  {viewMessage.message}
                </div>
              </div>
              
              {/* Reply Section */}
              <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '1.5rem' }}>
                <h4 style={{ marginBottom: '0.5rem', color: '#0f172a' }}>Reply to User</h4>
                {viewMessage.reply && (
                  <div style={{ background: '#f0fdfa', padding: '1rem', borderRadius: '8px', marginBottom: '1rem', border: '1px solid #ccfbf1' }}>
                    <div style={{ fontSize: '0.85rem', color: '#0d9488', marginBottom: '0.25rem', fontWeight: 'bold' }}>
                      Replied on {new Date(viewMessage.repliedAt).toLocaleString()}
                    </div>
                    <div style={{ color: '#0f172a' }}>{viewMessage.reply}</div>
                  </div>
                )}
                
                <textarea
                  className="admin-form-textarea"
                  placeholder="Type your reply here..."
                  style={{ height: '100px', background: 'white', marginBottom: '1rem' }}
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                />
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button 
                    className="admin-btn admin-btn--gold"
                    onClick={handleSendReply}
                  >
                    {viewMessage.reply ? "Update Reply" : "Send Reply"}
                  </button>
                </div>
              </div>
            </div>
            <div className="admin-modal__footer">
              <button className="admin-btn admin-btn--danger" onClick={() => handleDelete(viewMessage.id)}>Delete Message</button>
              <button className="admin-btn admin-btn--outline" onClick={() => { setViewMessage(null); setReplyText(''); }}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactManager;
