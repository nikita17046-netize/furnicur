import React from 'react';
import { Link } from 'react-router-dom';
import './FAQ.css';

const ReviewsPage = () => {
  const allReviews = [
    {
      name: "Rajesh Mehta",
      role: "Lead Architect, Mehta & Partners",
      rating: 5,
      text: "Outstanding quality! The Carrara marble slabs we ordered for our luxury villa projects were absolutely flawless. Their cutting and custom polishing services are top-notch.",
      avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg"
    },
    {
      name: "Priya Sharma",
      role: "Premium Homeowner",
      rating: 5,
      text: "Rannade Buildmart transformed our living room. Their premium teakwood dining table is a masterclass in craftsmanship and durability. Highly recommended for luxury designs!",
      avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg"
    },
    {
      name: "Vikram Malhotra",
      role: "Director, Malhotra Builders",
      rating: 5,
      text: "We sourced over 10,000 sq ft of ceramic onyx floor tiles for our corporate office tower. The shipment arrived perfectly packaged on time. Zero transit damage!",
      avatar: "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg"
    },
    {
      name: "Aisha Sen",
      role: "Interior Designer, Studio Lux",
      rating: 5,
      text: "Their design consultation helped us pick the perfect combination of minimalist furniture and bathroom soaking tubs. Absolute luxury and fantastic post-purchase care.",
      avatar: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg"
    },
    {
      name: "Amit Patel",
      role: "Project Manager, Landmark Developers",
      rating: 5,
      text: "For high-grade structural steel and premium grade cement, Rannade is our go-to partner. Their wholesale pricing combined with rapid delivery makes them unbeatable.",
      avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg"
    },
    {
      name: "Neha Kapoor",
      role: "Villa Owner, Goa",
      rating: 5,
      text: "The abstract wall arts and custom-fit sofas are outstanding! They have added a distinct character and sophisticated warmth to my beach villa. Love the detail in the woodwork.",
      avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg"
    }
  ];

  return (
    <main className="faqs-page-container">
      <div className="faqs-hero" style={{ background: 'linear-gradient(135deg, #f7f4ee 0%, #ecdcc0 100%)' }}>
        <div className="faqs-hero-content">
          <div className="back-home-wrapper" data-animate="fade-up">
            <Link to="/" className="back-home-link">
              <span className="arrow-left">&larr;</span> Back to Home
            </Link>
          </div>
          <span className="faqs-subtitle">Testimonials</span>
          <h1>Client Testimonials</h1>
          <p>Discover how we help architects, builders, and design enthusiasts realize their vision with high-end building supplies and furniture.</p>
        </div>
      </div>

      <div className="reviews-container" style={{ marginTop: '4rem', padding: '0 2rem' }}>
        <div className="reviews-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
          {allReviews.map((review, idx) => (
            <div 
              key={idx} 
              className="review-card"
              style={{ animation: 'faqFadeIn 0.5s ease both', animationDelay: `${idx * 100}ms` }}
            >
              <div className="review-rating">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <span key={i} className="star">&#9733;</span>
                ))}
              </div>
              <p className="review-text">"{review.text}"</p>
              <div className="review-user-info">
                <img src={review.avatar} alt={review.name} className="review-avatar" />
                <div className="review-user-text">
                  <h4>{review.name}</h4>
                  <span>{review.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default ReviewsPage;
