import React, { useState, useEffect } from 'react';
import { getReviews, deleteReview } from '../../../utils/dataStore';

const ReviewsManager = () => {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    loadReviews();
    window.addEventListener('rannade-data-update', loadReviews);
    return () => window.removeEventListener('rannade-data-update', loadReviews);
  }, []);

  const loadReviews = () => {
    setReviews(getReviews());
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      deleteReview(id);
      loadReviews();
    }
  };

  return (
    <div className="admin-section">
      <div className="admin-table-container">
        {reviews.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: '#666' }}>
            No reviews submitted yet.
          </div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Customer</th>
                <th>Rating</th>
                <th>Comment</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reviews.map((rev) => (
                <tr key={rev.id}>
                  <td>{rev.date}</td>
                  <td>{rev.customer}<br/><small style={{ color: '#666' }}>{rev.userId}</small></td>
                  <td>
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <span key={i} style={{ color: '#fbbf24' }}>&#9733;</span>
                    ))}
                  </td>
                  <td style={{ maxWidth: '300px', whiteSpace: 'normal' }}>{rev.comment}</td>
                  <td style={{ textAlign: 'right' }}>
                    <button 
                      onClick={() => handleDelete(rev.id)}
                      className="admin-btn"
                      style={{ background: '#fef2f2', color: '#ef4444', border: '1px solid #fecaca', padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ReviewsManager;
