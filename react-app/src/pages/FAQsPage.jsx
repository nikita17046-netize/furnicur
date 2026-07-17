import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getFAQs } from '../utils/dataStore';
import './FAQ.css';

const FAQsPage = () => {
  const [faqs, setFaqs] = useState([]);
  
  useEffect(() => {
    setFaqs(getFAQs());
  }, []);

  const categories = ['General', 'Products', 'Shipping & Delivery', 'Payments & Orders', 'Services & Installation'];
  const [activeTab, setActiveTab] = useState('General');
  const [activeFaqId, setActiveFaqId] = useState(null);

  return (
    <main className="faqs-page-container">
      <div className="faqs-hero">
        <div className="faqs-hero-content">
          <div className="back-home-wrapper" data-animate="fade-up">
            <Link to="/" className="back-home-link">
              <span className="arrow-left">&larr;</span> Back to Home
            </Link>
          </div>
          <span className="faqs-subtitle" data-animate="fade-up" data-delay="50">Help Center</span>
          <h1 data-animate="fade-up" data-delay="100">Frequently Asked Questions</h1>
          <p data-animate="fade-up" data-delay="200">Find instant answers to your questions about our premium build materials, custom furniture, and logistics.</p>
        </div>
      </div>

      <div className="faqs-content-wrapper">
        <aside className="faqs-sidebar" data-animate="fade-right">
          <h3>Categories</h3>
          <div className="faqs-category-list">
            {categories.map((cat, idx) => (
              <button 
                key={idx}
                className={`faqs-category-btn ${activeTab === cat ? 'active' : ''}`}
                onClick={() => {
                  setActiveTab(cat);
                  setActiveFaqId(null); // Reset open accordion on tab change
                }}
              >
                <span className="category-dot"></span>
                {cat}
              </button>
            ))}
          </div>
        </aside>

        <section className="faqs-main-content" data-animate="fade-left">
          <h2 className="faqs-active-category-title">{activeTab}</h2>
          <div className="faqs-accordion-list">
            {faqs
              .filter(f => f.category === activeTab)
              .map(faq => (
                <div 
                  key={faq.id} 
                  className={`faqs-accordion-item ${activeFaqId === faq.id ? 'open' : ''}`}
                  onClick={() => setActiveFaqId(activeFaqId === faq.id ? null : faq.id)}
                >
                  <div className="faqs-accordion-header">
                    <h4>{faq.question}</h4>
                    <span className="faqs-accordion-icon"></span>
                  </div>
                  <div className="faqs-accordion-body">
                    <div className="faqs-accordion-body-inner">
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                </div>
              ))}
            {faqs.filter(f => f.category === activeTab).length === 0 && (
              <p className="no-faqs-found">No FAQs found in this category yet.</p>
            )}
          </div>
        </section>
      </div>
    </main>
  );
};

export default FAQsPage;
