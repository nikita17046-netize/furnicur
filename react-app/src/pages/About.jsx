import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <main>
      <div className="page-hero">
        <h1 data-animate="fade-up">About Us</h1>
        <p data-animate="fade-up" data-delay="100">Our story, our mission, our craft.</p>
      </div>

      <section className="video-text-section" data-animate="fade-up">
        <div className="video-text-container">
          <img 
            src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1600" 
            alt="Interior Background" 
            className="video-bg mask-zoom-effect" 
          />
          <svg className="video-text-mask" width="100%" height="100%">
            <defs>
              <mask id="text-mask">
                <rect width="100%" height="100%" fill="white" />
                <text x="50%" y="50%" textAnchor="middle" dominantBaseline="central" fontSize="11vw" fontWeight="900" fontFamily="'Inter', sans-serif" letterSpacing="0.05em" fill="black">RANNADE</text>
              </mask>
            </defs>
            <rect width="100%" height="100%" fill="#f5f0eb" mask="url(#text-mask)" />
          </svg>
        </div>
      </section>

      {/* HERITAGE - SPLIT SECTION */}
      <section className="about-split-section">
        <div className="about-split-content">
          <div className="section-line" data-animate="fade-right"></div>
          <h2 data-animate="fade-up" data-delay="100">Our Heritage & Craft</h2>
          <p data-animate="fade-up" data-delay="200">
            Founded in 2010, Rannade Buildmart was born from a simple vision: to bridge the gap between architectural imagination and structural reality. We source only the finest steel, cement, exquisite tiles, and premium marble.
          </p>
          <p data-animate="fade-up" data-delay="300">
            What began as a small regional supplier has rapidly grown into a trusted name with a presence across 25+ states in India. We serve thousands of leading architects, top-tier builders, and discerning homeowners who refuse to compromise on quality.
          </p>
          <div className="signature" data-animate="fade-up" data-delay="400">
            - The Rannade Team
          </div>
        </div>
        <div className="about-split-images">
          <img 
            src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800" 
            alt="Premium Interior" 
            className="img-primary" 
            data-animate="fade-left" 
            data-delay="200" 
          />
          <img 
            src="https://images.pexels.com/photos/209315/pexels-photo-209315.jpeg?auto=compress&cs=tinysrgb&w=600" 
            alt="Luxury Architecture" 
            className="img-secondary" 
            data-animate="fade-up" 
            data-delay="400" 
          />
        </div>
      </section>

      {/* CORE VALUES - GRID SECTION */}
      <section className="values-section">
        <div className="section-header text-center">
          <h2 data-animate="fade-up">Our Core Pillars</h2>
          <p data-animate="fade-up" data-delay="100">The foundation upon which every Rannade project is built.</p>
        </div>
        <div className="values-grid">
          <div className="value-card" data-animate="fade-up" data-delay="200">
            <div className="value-icon">&#128315;</div>
            <h3>Uncompromising Quality</h3>
            <p>Every slab of marble and ton of steel passes through rigorous 5-stage quality testing before it reaches you.</p>
          </div>
          <div className="value-card" data-animate="fade-up" data-delay="300">
            <div className="value-icon">&#128176;</div>
            <h3>Transparent Pricing</h3>
            <p>Honest quotes with zero hidden fees. We believe trust is built on absolute financial transparency.</p>
          </div>
          <div className="value-card" data-animate="fade-up" data-delay="400">
            <div className="value-icon">&#128666;</div>
            <h3>Pan-India Logistics</h3>
            <p>Our massive fleet ensures safe, on-time delivery across 25+ states, keeping your projects on schedule.</p>
          </div>
          <div className="value-card" data-animate="fade-up" data-delay="500">
            <div className="value-icon">&#129309;</div>
            <h3>Dedicated Support</h3>
            <p>Our expert materials consultants are available 7 days a week to guide your architectural selections.</p>
          </div>
        </div>
      </section>

      {/* INFRASTRUCTURE - DARK SECTION */}
      <section className="infrastructure-section">
        <div className="infra-content">
          <div className="section-line light" data-animate="fade-right"></div>
          <h2 data-animate="fade-up">World-Class Infrastructure</h2>
          <p data-animate="fade-up" data-delay="100">
            With over 500,000 sq.ft of highly automated warehousing and dedicated display centers, our inventory capacity is unmatched. We maintain robust stockpiles of premium materials to ensure that even the most massive commercial projects experience zero supply bottlenecks.
          </p>
          <ul className="animated-list light">
            <li data-animate="fade-up" data-delay="200">Automated inventory tracking for precise stock levels</li>
            <li data-animate="fade-up" data-delay="300">Climate-controlled zones for sensitive architectural finishes</li>
            <li data-animate="fade-up" data-delay="400">Integrated loading bays for rapid dispatch</li>
          </ul>
        </div>
      </section>

      {/* STATS STRIP WITH PARALLAX BG */}
      <section className="stats-strip parallax-bg" data-animate="fade-in">
        <div className="stats-overlay"></div>
        <div className="stat"><h3 className="counter" data-target="500">0</h3><p>Premium Products</p></div>
        <div className="stat"><h3 className="counter" data-target="15">0</h3><p>Years Legacy</p></div>
        <div className="stat"><h3 className="counter" data-target="10000">0</h3><p>Happy Clients</p></div>
        <div className="stat"><h3 className="counter" data-target="25">0</h3><p>States Served</p></div>
      </section>
    </main>
  );
};

export default About;
