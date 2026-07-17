import React, { useState, useEffect } from 'react';
import { getQuestions, saveQuestions, getFAQs, saveFAQs } from '../../../utils/dataStore';

const QuestionsManager = () => {
  const [questions, setQuestions] = useState([]);
  const [replyText, setReplyText] = useState({});

  useEffect(() => {
    const loadData = () => {
      setQuestions(getQuestions());
    };
    loadData();
    window.addEventListener('rannade-data-update', loadData);
    return () => window.removeEventListener('rannade-data-update', loadData);
  }, []);

  const handleReplyChange = (id, text) => {
    setReplyText(prev => ({ ...prev, [id]: text }));
  };

  const handleSendReply = (q, addToFaq) => {
    const reply = replyText[q.id];
    if (!reply || !reply.trim()) {
      return alert("Please enter a reply first.");
    }

    // 1. Update question status
    const updatedQuestions = questions.map(item => {
      if (item.id === q.id) {
        return {
          ...item,
          status: 'answered',
          reply: reply,
          answeredAt: Date.now(),
          addedToFaq: addToFaq,
          readByUser: false
        };
      }
      return item;
    });
    saveQuestions(updatedQuestions);

    // 2. Add to FAQs if requested
    if (addToFaq) {
      const currentFaqs = getFAQs();
      const newFaq = {
        id: `faq${Date.now()}`,
        category: q.category,
        question: q.question,
        answer: reply
      };
      saveFAQs([...currentFaqs, newFaq]);
    }

    // 3. Clear text
    setReplyText(prev => {
      const next = { ...prev };
      delete next[q.id];
      return next;
    });

    alert(addToFaq ? "Reply sent to user and added to FAQs!" : "Reply sent privately to user!");
  };

  const pendingQuestions = questions.filter(q => q.status === 'pending');
  const answeredQuestions = questions.filter(q => q.status === 'answered');

  return (
    <div className="admin-section">
      <div className="admin-header-row" style={{ marginBottom: '1.5rem' }}>
        <h2>User Questions</h2>
        <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Answer questions submitted by logged-in users from the Help Center.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {/* Pending Questions */}
        <div className="admin-card">
          <div className="admin-card__header">
            <div className="admin-card__title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              Pending Questions
              {pendingQuestions.length > 0 && (
                <span style={{ background: '#ef4444', color: 'white', padding: '0.1rem 0.5rem', borderRadius: '99px', fontSize: '0.75rem' }}>
                  {pendingQuestions.length} New
                </span>
              )}
            </div>
          </div>
          <div style={{ padding: '1.5rem' }}>
            {pendingQuestions.length === 0 ? (
              <div className="admin-empty" style={{ margin: 0, padding: '2rem 0' }}>No pending questions to answer.</div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {pendingQuestions.map(q => (
                  <div key={q.id} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                      <div>
                        <strong style={{ fontSize: '1.1rem', color: '#0f172a' }}>{q.userName}</strong>
                        <span style={{ color: '#64748b', fontSize: '0.9rem', marginLeft: '0.5rem' }}>({q.userId})</span>
                      </div>
                      <span style={{ color: '#94a3b8', fontSize: '0.85rem' }}>{q.date}</span>
                    </div>
                    
                    <div style={{ marginBottom: '0.5rem' }}>
                      <span className="admin-badge admin-badge--blue">{q.category}</span>
                    </div>
                    
                    <div style={{ fontSize: '1.05rem', color: '#334155', marginBottom: '1.5rem', lineHeight: 1.5 }}>
                      <strong>Q:</strong> {q.question}
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      <textarea
                        className="admin-form-textarea"
                        placeholder="Type your reply here..."
                        style={{ height: '100px', background: 'white' }}
                        value={replyText[q.id] || ''}
                        onChange={(e) => handleReplyChange(q.id, e.target.value)}
                      />
                      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                        <button 
                          className="admin-btn admin-btn--outline"
                          onClick={() => handleSendReply(q, false)}
                        >
                          ✉️ Reply to User Privately
                        </button>
                        <button 
                          className="admin-btn admin-btn--gold"
                          onClick={() => handleSendReply(q, true)}
                        >
                          📢 Reply & Add to FAQs
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Answered Questions */}
        <div className="admin-card">
          <div className="admin-card__header">
            <div className="admin-card__title">Previously Answered</div>
          </div>
          <div style={{ padding: '1.5rem' }}>
            {answeredQuestions.length === 0 ? (
              <div className="admin-empty" style={{ margin: 0, padding: '2rem 0' }}>No answered questions yet.</div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {answeredQuestions.map(q => (
                  <div key={q.id} style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <div>
                        <strong>{q.userName}</strong> <span style={{ color: '#64748b', fontSize: '0.85rem' }}>({q.userId})</span>
                      </div>
                      <span className="admin-badge admin-badge--green">Answered</span>
                    </div>
                    <p style={{ margin: '0 0 0.5rem 0', color: '#334155' }}><strong>Q:</strong> {q.question}</p>
                    <div style={{ background: '#f8fafc', padding: '0.75rem', borderRadius: '6px', fontSize: '0.9rem', color: '#475569' }}>
                      <strong>Admin Reply:</strong> {q.reply}
                    </div>
                    {q.addedToFaq && (
                      <div style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: '#10b981' }}>
                        ✓ Added to public FAQs
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionsManager;
