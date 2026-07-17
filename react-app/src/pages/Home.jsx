import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { useHomeLogic } from '../hooks/useHomeLogic';
import useCounters from '../hooks/useCounters';
import { defaultFAQs } from '../data/faqsData';
import { getCategories, getQuestions, saveQuestions, getReviews } from '../utils/dataStore';
import { AuthContext } from '../context/AuthContext';
import './FAQ.css';

const Home = () => {
  useHomeLogic();
  useCounters();

  // FAQs State
  const { user } = useContext(AuthContext);

  const [reviews, setReviews] = useState([]);
  const [faqs, setFaqs] = useState(() => {
    const stored = localStorage.getItem('rannade_faqs');
    return stored ? JSON.parse(stored) : defaultFAQs;
  });

  const [activeFaqId, setActiveFaqId] = useState(null);
  
  const [askFormData, setAskFormData] = useState({ question: '', category: 'General' });
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    localStorage.setItem('rannade_faqs', JSON.stringify(faqs));
  }, [faqs]);

  useEffect(() => {
    setCategories(getCategories());
    setReviews(getReviews());
  }, []);

  const getHomepageFAQs = () => {
    const homepageFaqs = [];
    categories.forEach(cat => {
      const found = faqs.find(f => f.category === cat.label);
      if (found) {
        homepageFaqs.push(found);
      }
    });
    return homepageFaqs;
  };

  const handleAskSubmit = (e) => {
    e.preventDefault();
    if (!user) {
      alert("Please login or register to ask a question.");
      return;
    }
    if (!askFormData.question.trim()) return;

    const newQuestion = {
      id: Date.now(),
      userId: user.email,
      userName: user.name || user.email,
      question: askFormData.question,
      category: askFormData.category,
      date: new Date().toLocaleDateString(),
      status: 'pending',
      reply: null
    };

    const currentQuestions = getQuestions();
    saveQuestions([...currentQuestions, newQuestion]);
    setAskFormData({ question: '', category: 'General' });
    alert("Your question has been submitted! You'll receive a notification when an admin replies.");
  };



  return (
    <main>
      {/* Hero Slider */}
      <section className="hero-slider" id="heroSlider">
        {/* Slide 1 */}
        <div className="slide active">
          <div className="slide-bg slide-bg-1"></div>
          <div className="slide-overlay"></div>
          <div className="slide-content">
            <div className="slide-tag">Collection 01</div>
            <h1 className="slide-title">
              <span className="word">Spaces</span>
              <span className="word">You'll</span>
              <span className="word highlight">Love</span>
            </h1>
            <p className="slide-desc">Channel your space with an epitome of practicality and opulence that adds a dramatic element.</p>
            <Link to="/products" className="slide-btn">Explore Collection <span>&#8599;</span></Link>
          </div>
        </div>

        {/* Slide 2 */}
        <div className="slide">
          <div className="slide-bg slide-bg-2"></div>
          <div className="slide-overlay"></div>
          <div className="slide-content">
            <div className="slide-tag">Collection 02</div>
            <h1 className="slide-title">
              <span className="word">Timeless</span>
              <span className="word highlight">Marble</span>
              <span className="word">Elegance</span>
            </h1>
            <p className="slide-desc">Bringing architectural vision to life — surfaces that stand the test of time.</p>
            <Link to="/products#marble" className="slide-btn">View Marble <span>&#8599;</span></Link>
          </div>
        </div>

        {/* Slide 3 */}
        <div className="slide">
          <div className="slide-bg slide-bg-3"></div>
          <div className="slide-overlay"></div>
          <div className="slide-content">
            <div className="slide-tag">Collection 03</div>
            <h1 className="slide-title">
              <span className="word">Premium</span>
              <span className="word highlight">Tiles</span>
              <span className="word">&amp; Surfaces</span>
            </h1>
            <p className="slide-desc">Ceramic, vitrified, and stone-effect tiles — crafted for every interior style.</p>
            <Link to="/products#tiles" className="slide-btn">View Tiles <span>&#8599;</span></Link>
          </div>
        </div>

        {/* Slide 4 */}
        <div className="slide">
          <div className="slide-bg slide-bg-4"></div>
          <div className="slide-overlay"></div>
          <div className="slide-content">
            <div className="slide-tag">Collection 04</div>
            <h1 className="slide-title">
              <span className="word">Luxury</span>
              <span className="word highlight">Furniture</span>
              <span className="word">Redefined</span>
            </h1>
            <p className="slide-desc">Premium sofas, chairs and décor — crafted for spaces that deserve the finest.</p>
            <Link to="/products" className="slide-btn">View Furniture <span>&#8599;</span></Link>
          </div>
        </div>

        {/* Controls */}
        <button className="slider-arrow next" id="sliderNext">&#8594;</button>
        <button className="slider-arrow prev" id="sliderPrev">&#8592;</button>
        <div className="slider-dots" id="sliderDots"></div>

        {/* Slide counter */}
        <div className="slide-counter" id="slideCounter">01 / 04</div>
      </section>

      {/* Special Offers Section (Scroller) */}
      <section className="offers-section" id="offers">
        <div className="offers-header" data-animate="fade-up">
          <div className="section-line"></div>
          <h2>Limited Product <span className="highlight">Offers</span></h2>
          <p>Exclusive deals on our selected premium pieces. Grab them before they're gone!</p>
        </div>
        
        <div className="offers-scroller-wrap" data-animate="fade-up">
          <div className="offers-scroller">
            
            {/* Track 1 */}
            <div className="offers-track">
              {/* Card 1 */}
              <div className="offer-card">
                <div className="offer-bg" style={{ backgroundImage: "url('https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=600')" }}></div>
                <div className="offer-overlay"></div>
                <div className="offer-content">
                  <span className="offer-badge pulse-anim">20% OFF</span>
                  <h3>Velvet Lounge Sofa</h3>
                  <p>Premium comfort with limited stock available.</p>
                  <div className="offer-timer">Only 3 Left in Stock</div>
                  <Link to="/offer/20-off" className="offer-btn">Claim Offer &#8594;</Link>
                </div>
              </div>
              {/* Card 2 */}
              <div className="offer-card">
                <div className="offer-bg" style={{ backgroundImage: "url('https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=600')" }}></div>
                <div className="offer-overlay"></div>
                <div className="offer-content">
                  <span className="offer-badge shine-anim" style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>FLAT 15% OFF</span>
                  <h3>Italian Marble Slab</h3>
                  <p>Elevate your surfaces with authentic imported marble.</p>
                  <div className="offer-code">Code: <strong>MARBLE15</strong></div>
                  <Link to="/offer/flat-15-off" className="offer-btn">Claim Offer &#8594;</Link>
                </div>
              </div>
              {/* Card 3 */}
              <div className="offer-card">
                <div className="offer-bg" style={{ backgroundImage: "url('https://images.pexels.com/photos/1918291/pexels-photo-1918291.jpeg?auto=compress&cs=tinysrgb&w=600')" }}></div>
                <div className="offer-overlay"></div>
                <div className="offer-content">
                  <span className="offer-badge bounce-anim">FREE INSTALL</span>
                  <h3>Premium Bathtub</h3>
                  <p>Buy now and get free professional installation.</p>
                  <div className="offer-timer">Ends This Weekend</div>
                  <Link to="/offer/free-install" className="offer-btn">Claim Offer &#8594;</Link>
                </div>
              </div>
              {/* Card 4 */}
              <div className="offer-card">
                <div className="offer-bg" style={{ backgroundImage: "url('https://images.pexels.com/photos/1148955/pexels-photo-1148955.jpeg?auto=compress&cs=tinysrgb&w=600')" }}></div>
                <div className="offer-overlay"></div>
                <div className="offer-content">
                  <span className="offer-badge pulse-anim">BUY 2 GET 1</span>
                  <h3>Minimalist Dining Chair</h3>
                  <p>Perfect for modern dining setups.</p>
                  <div className="offer-code">Auto-applied</div>
                  <Link to="/offer/buy-2-get-1" className="offer-btn">Claim Offer &#8594;</Link>
                </div>
              </div>
            </div>

            {/* Track 2 (Duplicate for Infinite Scroll) */}
            <div className="offers-track">
              {/* Card 1 */}
              <div className="offer-card">
                <div className="offer-bg" style={{ backgroundImage: "url('https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=600')" }}></div>
                <div className="offer-overlay"></div>
                <div className="offer-content">
                  <span className="offer-badge pulse-anim">20% OFF</span>
                  <h3>Velvet Lounge Sofa</h3>
                  <p>Premium comfort with limited stock available.</p>
                  <div className="offer-timer">Only 3 Left in Stock</div>
                  <Link to="/offer/20-off" className="offer-btn">Claim Offer &#8594;</Link>
                </div>
              </div>
              {/* Card 2 */}
              <div className="offer-card">
                <div className="offer-bg" style={{ backgroundImage: "url('https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=600')" }}></div>
                <div className="offer-overlay"></div>
                <div className="offer-content">
                  <span className="offer-badge shine-anim" style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>FLAT 15% OFF</span>
                  <h3>Italian Marble Slab</h3>
                  <p>Elevate your surfaces with authentic imported marble.</p>
                  <div className="offer-code">Code: <strong>MARBLE15</strong></div>
                  <Link to="/offer/flat-15-off" className="offer-btn">Claim Offer &#8594;</Link>
                </div>
              </div>
              {/* Card 3 */}
              <div className="offer-card">
                <div className="offer-bg" style={{ backgroundImage: "url('https://images.pexels.com/photos/1918291/pexels-photo-1918291.jpeg?auto=compress&cs=tinysrgb&w=600')" }}></div>
                <div className="offer-overlay"></div>
                <div className="offer-content">
                  <span className="offer-badge bounce-anim">FREE INSTALL</span>
                  <h3>Premium Bathtub</h3>
                  <p>Buy now and get free professional installation.</p>
                  <div className="offer-timer">Ends This Weekend</div>
                  <Link to="/offer/free-install" className="offer-btn">Claim Offer &#8594;</Link>
                </div>
              </div>
              {/* Card 4 */}
              <div className="offer-card">
                <div className="offer-bg" style={{ backgroundImage: "url('https://images.pexels.com/photos/1148955/pexels-photo-1148955.jpeg?auto=compress&cs=tinysrgb&w=600')" }}></div>
                <div className="offer-overlay"></div>
                <div className="offer-content">
                  <span className="offer-badge pulse-anim">BUY 2 GET 1</span>
                  <h3>Minimalist Dining Chair</h3>
                  <p>Perfect for modern dining setups.</p>
                  <div className="offer-code">Auto-applied</div>
                  <Link to="/offer/buy-2-get-1" className="offer-btn">Claim Offer &#8594;</Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="image-gallery-section" id="projects">
        <h2 className="gallery-title" data-animate="fade-up">Our Projects</h2>
        <div className="accordion-gallery" id="accordionGallery">
          
          <div className="accordion-panel active" style={{ backgroundImage: "url('https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200')" }}>
            <div className="panel-overlay"></div>
            <div className="panel-content">
              <h3>Levels Collection</h3>
              <p>A subtle blend of natural textures in Digi Matt surfaces, these pieces add a vibrant appeal to your space with their distinctive looks.</p>
              <Link to="/products" className="panel-icon" style={{ textDecoration: 'none' }}>&#8599;</Link>
            </div>
          </div>
          
          <div className="accordion-panel" style={{ backgroundImage: "url('https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1200')" }}>
            <div className="panel-overlay"></div>
            <div className="panel-content">
              <h3>Modern Comfort</h3>
              <p>Experience the ultimate relaxation with premium upholstery and ergonomic designs for contemporary living.</p>
              <Link to="/products" className="panel-icon" style={{ textDecoration: 'none' }}>&#8599;</Link>
            </div>
          </div>

          <div className="accordion-panel" style={{ backgroundImage: "url('https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=1200')" }}>
            <div className="panel-overlay"></div>
            <div className="panel-content">
              <h3>Minimalist Dining</h3>
              <p>Curated dining setups featuring marble countertops and luxurious seating for intimate gatherings.</p>
              <Link to="/products" className="panel-icon" style={{ textDecoration: 'none' }}>&#8599;</Link>
            </div>
          </div>

          <div className="accordion-panel" style={{ backgroundImage: "url('https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=1200')" }}>
            <div className="panel-overlay"></div>
            <div className="panel-content">
              <h3>Corporate Elegance</h3>
              <p>Redefining workspace aesthetics with high-end finishes and structural brilliance.</p>
              <Link to="/products" className="panel-icon" style={{ textDecoration: 'none' }}>&#8599;</Link>
            </div>
          </div>

          <div className="accordion-panel" style={{ backgroundImage: "url('https://images.pexels.com/photos/1918291/pexels-photo-1918291.jpeg?auto=compress&cs=tinysrgb&w=1200')" }}>
            <div className="panel-overlay"></div>
            <div className="panel-content">
              <h3>Serene Baths</h3>
              <p>Turn everyday routines into spa-like experiences with our premium bath fixtures and tiles.</p>
              <Link to="/products" className="panel-icon" style={{ textDecoration: 'none' }}>&#8599;</Link>
            </div>
          </div>

          <div className="accordion-panel" style={{ backgroundImage: "url('https://images.pexels.com/photos/1080696/pexels-photo-1080696.jpeg?auto=compress&cs=tinysrgb&w=1200')" }}>
            <div className="panel-overlay"></div>
            <div className="panel-content">
              <h3>Classic Woods</h3>
              <p>Bring nature indoors with our vast selection of engineered and solid wood flooring solutions.</p>
              <Link to="/products" className="panel-icon" style={{ textDecoration: 'none' }}>&#8599;</Link>
            </div>
          </div>

          <div className="accordion-panel" style={{ backgroundImage: "url('https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=1200')" }}>
            <div className="panel-overlay"></div>
            <div className="panel-content">
              <h3>Urban Living</h3>
              <p>Maximizing space and style in modern apartments through intelligent material selection.</p>
              <Link to="/products" className="panel-icon" style={{ textDecoration: 'none' }}>&#8599;</Link>
            </div>
          </div>

        </div>
      </section>

      {/* Products Filter Section */}
      <section className="products-filter-section" id="products-grid-section">
        <div className="products-toolbar" data-animate="fade-up">
          <div className="toolbar-title">product</div>
          <div className="toolbar-controls">
            <div className="toolbar-item">
              <button className="toolbar-filter-btn">
                <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none"><line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line><line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line><line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line><line x1="1" y1="14" x2="7" y2="14"></line><line x1="9" y1="8" x2="15" y2="8"></line><line x1="17" y1="16" x2="23" y2="16"></line></svg>
                Filters
              </button>
            </div>
            <div className="toolbar-item">
              <select className="toolbar-select" id="categorySort">
                <option value="all">Sort by All</option>
                {categories.map((cat, idx) => (
                  <option key={cat.id} value={cat.id}>{cat.label}</option>
                ))}
              </select>
            </div>
            <div className="toolbar-item">
              <select className="toolbar-select" id="nameSort">
                <option value="default">Sort by Names</option>
                <option value="az">A to Z</option>
                <option value="za">Z to A</option>
              </select>
            </div>
            <div className="toolbar-item search-item">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="#888" strokeWidth="2" fill="none"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              <input type="text" className="toolbar-search" id="productSearch" placeholder="Search..." />
            </div>
          </div>
        </div>

        <div className="products-grid" id="productsGrid">
          <div className="product-card" data-category="furniture">
            <div className="product-img" style={{ backgroundImage: "url('https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=600')" }}></div>
            <div className="product-info">
              <span className="product-tag">Furniture</span>
              <h3>Velvet Lounge Sofa</h3>
            </div>
          </div>
          <div className="product-card" data-category="surfaces">
            <div className="product-img" style={{ backgroundImage: "url('https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=600')" }}></div>
            <div className="product-info">
              <span className="product-tag">Surfaces & Tiles</span>
              <h3>Italian Marble Slab</h3>
            </div>
          </div>
          <div className="product-card" data-category="decor">
            <div className="product-img" style={{ backgroundImage: "url('https://images.pexels.com/photos/1090638/pexels-photo-1090638.jpeg?auto=compress&cs=tinysrgb&w=600')" }}></div>
            <div className="product-info">
              <span className="product-tag">Decor</span>
              <h3>Modern Art Vase</h3>
            </div>
          </div>
          <div className="product-card" data-category="bath">
            <div className="product-img" style={{ backgroundImage: "url('https://images.pexels.com/photos/1918291/pexels-photo-1918291.jpeg?auto=compress&cs=tinysrgb&w=600')" }}></div>
            <div className="product-info">
              <span className="product-tag">Bath</span>
              <h3>Premium Bathtub</h3>
            </div>
          </div>
          <div className="product-card" data-category="furniture">
            <div className="product-img" style={{ backgroundImage: "url('https://images.pexels.com/photos/1148955/pexels-photo-1148955.jpeg?auto=compress&cs=tinysrgb&w=600')" }}></div>
            <div className="product-info">
              <span className="product-tag">Furniture</span>
              <h3>Minimalist Dining Chair</h3>
            </div>
          </div>
          <div className="product-card" data-category="surfaces">
            <div className="product-img" style={{ backgroundImage: "url('https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=600')" }}></div>
            <div className="product-info">
              <span className="product-tag">Surfaces & Tiles</span>
              <h3>Matte Slate Finish</h3>
            </div>
          </div>
          <div className="product-card" data-category="decor">
            <div className="product-img" style={{ backgroundImage: "url('https://images.pexels.com/photos/112811/pexels-photo-112811.jpeg?auto=compress&cs=tinysrgb&w=600')" }}></div>
            <div className="product-info">
              <span className="product-tag">Decor</span>
              <h3>Geometric Wall Clock</h3>
            </div>
          </div>
          <div className="product-card" data-category="bath">
            <div className="product-img" style={{ backgroundImage: "url('https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg?auto=compress&cs=tinysrgb&w=600')" }}></div>
            <div className="product-info">
              <span className="product-tag">Bath</span>
              <h3>Premium Sink</h3>
            </div>
          </div>
          {/* Products loaded dynamically via JS */}
        </div>

        <div className="view-more-container">
          <button className="view-more-btn" id="viewMoreBtn">View All Products</button>
        </div>
      </section>

      {/* Dynamic Surfaces Section */}
      <section className="dynamic-surfaces" id="surfaces-section">
        <div className="surfaces-bg" id="surfacesBg" style={{ backgroundImage: "url('https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1600')" }}></div>
        <div className="surfaces-overlay"></div>
        
        <div className="surfaces-content-wrapper">
          <div className="surfaces-content" data-animate="fade-right">
            <h2 className="surfaces-title">Efficient <span className="accent-text">Surfaces</span></h2>
            <p className="surfaces-desc">Elevate your space with a distinctive look that exudes personality and charm. The dynamic appeal introduces movement and energy, creating an enticing atmosphere that captures attention. This visual drama not only enhances aesthetic appeal but also leaves a lasting impression.</p>
            <a href="#" className="surfaces-btn">EXPLORE MORE <span className="arrow">&#8594;</span></a>
          </div>
        </div>

        <div className="surfaces-thumbnails-container" data-animate="fade-up">
          <div className="surfaces-thumbnails" id="surfacesThumbnails">
            <div className="surface-thumb active" data-label="Matt" data-title="Elegant <span class='accent-text'>Halls</span>" data-desc="Elevate your living spaces with a distinctive look that exudes personality and charm. The dynamic appeal introduces movement and energy, perfect for entertaining guests." data-bg="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1600" style={{ backgroundImage: "url('https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=300')" }}></div>
            <div className="surface-thumb" data-label="Glossy" data-title="Modern <span class='accent-text'>Kitchens</span>" data-desc="Elevate your culinary space with distinctive countertops and sleek finishes that bring both functionality and charm to the heart of your home." data-bg="https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=1600" style={{ backgroundImage: "url('https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=300')" }}></div>
            <div className="surface-thumb" data-label="Wood" data-title="Cozy <span class='accent-text'>Bedrooms</span>" data-desc="Transform your personal sanctuary with warm, comforting textures that exude personality and leave a lasting impression of tranquility." data-bg="https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1600" style={{ backgroundImage: "url('https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=300')" }}></div>
            <div className="surface-thumb" data-label="Rustic" data-title="Refined <span class='accent-text'>Dining</span>" data-desc="Set the perfect mood for every meal with sophisticated finishes and visual drama that capture attention and elevate your dining experience." data-bg="https://images.pexels.com/photos/1080696/pexels-photo-1080696.jpeg?auto=compress&cs=tinysrgb&w=1600" style={{ backgroundImage: "url('https://images.pexels.com/photos/1080696/pexels-photo-1080696.jpeg?auto=compress&cs=tinysrgb&w=300')" }}></div>
            <div className="surface-thumb" data-label="Marble" data-title="Serene <span class='accent-text'>Baths</span>" data-desc="Turn your bathroom into a spa-like retreat with water-resistant, beautifully textured surfaces that combine luxury with everyday practicality." data-bg="https://images.pexels.com/photos/1918291/pexels-photo-1918291.jpeg?auto=compress&cs=tinysrgb&w=1600" style={{ backgroundImage: "url('https://images.pexels.com/photos/1918291/pexels-photo-1918291.jpeg?auto=compress&cs=tinysrgb&w=300')" }}></div>
            <div className="surface-thumb" data-label="Slate" data-title="Professional <span class='accent-text'>Spaces</span>" data-desc="Inspire productivity with clean lines and premium materials that reflect success, offering an aesthetic appeal tailored for modern workspaces." data-bg="https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=1600" style={{ backgroundImage: "url('https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=300')" }}></div>
            <div className="surface-thumb" data-label="Metallic" data-title="Urban <span class='accent-text'>Living</span>" data-desc="Experience the best of city life with metallic textures and modern finishes that add a sophisticated, industrial edge to your interiors." data-bg="https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=1600" style={{ backgroundImage: "url('https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=300')" }}></div>
            <div className="surface-thumb" data-label="Ceramic" data-title="Classic <span class='accent-text'>Ceramics</span>" data-desc="Embrace timeless beauty with our meticulously crafted ceramic collections, perfect for creating clean, elegant spaces anywhere in your home." data-bg="https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=1600" style={{ backgroundImage: "url('https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=300')" }}></div>
            <div className="surface-thumb" data-label="Stone" data-title="Natural <span class='accent-text'>Stone</span>" data-desc="Connect with nature through our robust stone surfaces, designed to withstand the test of time while offering unparalleled organic style." data-bg="https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg?auto=compress&cs=tinysrgb&w=1600" style={{ backgroundImage: "url('https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg?auto=compress&cs=tinysrgb&w=300')" }}></div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="vision-section" id="vision">
        <div className="vision-text" data-animate="fade-right">
          <div className="section-line"></div>
          <h2>Bringing Architectural Vision to your Space!</h2>
          <p>With the highest quality of finish and look, our pieces of innovation add an engaging vibe to your space, bringing together refined aesthetics, lasting durability, and design that stands the test of time.</p>
        </div>
      </section>

      {/* Product Carousel */}
      <section className="carousel-section">
        <div className="carousel-track" id="carouselTrack">
          <div className="carousel-card" data-animate="fade-up" data-delay="0">
            <div className="card-img" style={{ background: "linear-gradient(135deg,#1a1a1a,#3a3a3a)" }}>
              <div className="card-overlay">
                <h3>Marble+ Series</h3>
                <p>Including a wide range of surfaces, these dynamic pieces are crafted to ensure that beauty dwells dynamically in your space.</p>
                <Link to="/products#marble" className="card-arrow">&#8599;</Link>
              </div>
            </div>
          </div>
          <div className="carousel-card" data-animate="fade-up" data-delay="100">
            <div className="card-img" style={{ background: "linear-gradient(135deg,#2d4a3e,#1a2e25)" }}>
              <div className="card-overlay">
                <h3>Ceramic Pro</h3>
                <p>Precision-crafted ceramic tiles with lasting finish for walls and floors in any environment.</p>
                <Link to="/products#tiles" className="card-arrow">&#8599;</Link>
              </div>
            </div>
          </div>
          <div className="carousel-card" data-animate="fade-up" data-delay="200">
            <div className="card-img" style={{ background: "linear-gradient(135deg,#4a3728,#2e2018)" }}>
              <div className="card-overlay">
                <h3>Vitrified Elite</h3>
                <p>High-strength vitrified tiles with a glass-like finish — zero porosity, maximum durability.</p>
                <Link to="/products#tiles" className="card-arrow">&#8599;</Link>
              </div>
            </div>
          </div>
          <div className="carousel-card" data-animate="fade-up" data-delay="300">
            <div className="card-img" style={{ background: "linear-gradient(135deg,#1e1e3a,#2d2d5a)" }}>
              <div className="card-overlay">
                <h3>Steel Structure</h3>
                <p>Industrial-grade steel for modern construction — robust, sleek, and ready for any scale.</p>
                <Link to="/products#steel" className="card-arrow">&#8599;</Link>
              </div>
            </div>
          </div>
          <div className="carousel-card" data-animate="fade-up" data-delay="400">
            <div className="card-img" style={{ background: "linear-gradient(135deg,#3a3a2a,#5a5a3a)" }}>
              <div className="card-overlay">
                <h3>Premium Cement</h3>
                <p>High-performance cement solutions for foundations that last generations.</p>
                <Link to="/products#cement" className="card-arrow">&#8599;</Link>
              </div>
            </div>
          </div>
        </div>
        <div className="carousel-nav">
          <button className="car-btn" id="carPrev">&#8592;</button>
          <button className="car-btn" id="carNext">&#8594;</button>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="stats-strip" data-animate="fade-up">
        <div className="stat">
          <h3 className="counter" data-target="500">0</h3>
          <p>Products</p>
        </div>
        <div className="stat">
          <h3 className="counter" data-target="15">0</h3>
          <p>Years Experience</p>
        </div>
        <div className="stat">
          <h3 className="counter" data-target="10000">0</h3>
          <p>Happy Clients</p>
        </div>
        <div className="stat">
          <h3 className="counter" data-target="25">0</h3>
          <p>States Served</p>
        </div>
      </section>

      {/* Why Us */}
      <section className="why-section">
        <div className="why-text" data-animate="fade-right">
          <div className="section-line"></div>
          <h2>Why Choose Rannade Buildmart?</h2>
          <p>From raw material to finished surface — we control quality at every step.</p>
        </div>
        <div className="why-grid">
          <div className="why-card" data-animate="fade-up" data-delay="0">
            <div className="why-icon">&#9679;</div>
            <h4>Premium Quality</h4>
            <p>Every product passes rigorous quality checks before reaching you.</p>
          </div>
          <div className="why-card" data-animate="fade-up" data-delay="100">
            <div className="why-icon">&#9679;</div>
            <h4>Wide Range</h4>
            <p>500+ products across steel, cement, tiles, and marble categories.</p>
          </div>
          <div className="why-card" data-animate="fade-up" data-delay="200">
            <div className="why-icon">&#9679;</div>
            <h4>Pan India Delivery</h4>
            <p>Serving 25+ states with fast and reliable logistics.</p>
          </div>
          <div className="why-card" data-animate="fade-up" data-delay="300">
            <div className="why-icon">&#9679;</div>
            <h4>Expert Support</h4>
            <p>Our team helps you pick the right material for every project.</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section" id="faqs">
        <div className="faq-container">
          <div className="faq-title-area" data-animate="fade-up">
            <h2>Frequently Asked Questions</h2>
            <p>Find answers to common questions about our products, deliveries, and services.</p>
          </div>

          <div className="faq-list">
            {getHomepageFAQs().map(faq => (
              <div 
                key={faq.id} 
                className="faq-item" 
                onClick={() => setActiveFaqId(activeFaqId === faq.id ? null : faq.id)}
                data-animate="fade-up"
              >
                <span className="faq-category-tag">{faq.category}</span>
                <div className="faq-question">
                  <span>{faq.question}</span>
                  <span className="faq-toggle-icon">
                    {activeFaqId === faq.id ? '−' : '+'}
                  </span>
                </div>
                {activeFaqId === faq.id && (
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="faq-actions" data-animate="fade-up">
            <Link to="/faqs" className="view-all-faqs-btn" style={{ textDecoration: 'none', display: 'inline-block' }}>
              View All FAQs
            </Link>
          </div>

          {/* Ask Question Form */}
          <div className="ask-question-container" data-animate="fade-up">
            <h3>Have a Different Question?</h3>
            <p>Ask us directly and our admin will answer it.</p>
            
            {user ? (
              <form onSubmit={handleAskSubmit} className="ask-form">
                <div className="ask-form-group">
                  <label>Your Name</label>
                  <input type="text" className="ask-input" value={user.name || user.email} disabled />
                </div>
                <div className="ask-form-group">
                  <label htmlFor="question-category">Select Category</label>
                  <select 
                    id="question-category"
                    className="ask-select"
                    value={askFormData.category}
                    onChange={(e) => setAskFormData({ ...askFormData, category: e.target.value })}
                  >
                    {categories.map((cat, idx) => (
                      <option key={cat.id} value={cat.label}>{cat.label}</option>
                    ))}
                  </select>
                </div>
                <div className="ask-form-group full-width">
                  <label htmlFor="user-question">Your Question</label>
                  <textarea 
                    id="user-question"
                    className="ask-textarea" 
                    placeholder="Type your question here..." 
                    rows="4" 
                    value={askFormData.question}
                    onChange={(e) => setAskFormData({ ...askFormData, question: e.target.value })}
                    required
                  ></textarea>
                </div>
                <button type="submit" className="ask-submit-btn">Submit Question</button>
              </form>
            ) : (
              <div style={{ background: '#f8fafc', padding: '2rem', textAlign: 'center', borderRadius: '8px', border: '1px solid #e2e8f0', marginTop: '1.5rem' }}>
                <p style={{ margin: '0 0 1rem 0', color: '#64748b' }}>You must be logged in to ask a question and receive replies.</p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                  <Link to="/login" className="btn-primary" style={{ padding: '0.6rem 1.5rem', borderRadius: '6px' }}>Log In</Link>
                  <Link to="/signup" className="btn-outline" style={{ padding: '0.6rem 1.5rem', borderRadius: '6px' }}>Register</Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Reviews / Testimonials Section */}
      <section className="reviews-section" id="reviews">
        <div className="reviews-container">
          <div className="reviews-title-area" data-animate="fade-up">
            <span className="reviews-subtitle">Testimonials</span>
            <h2>What Our Clients Say</h2>
            <p>Read inspiring stories and feedback from architects, builders, and homeowners who trust our premium products.</p>
          </div>

          <div className="reviews-grid">
            {[
              ...reviews.map(r => ({
                name: r.customer,
                role: "Verified Buyer",
                rating: r.rating,
                text: r.comment,
                avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(r.customer)}&background=random`
              })),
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
              }
            ].slice(0, 6).map((review, idx) => (
              <div 
                key={idx} 
                className="review-card" 
                data-animate="fade-up" 
                data-delay={idx * 100}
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

          <div className="reviews-actions" style={{ display: 'flex', justifyContent: 'center', marginTop: '3.5rem' }} data-animate="fade-up">
            <Link to="/reviews" className="view-all-faqs-btn" style={{ textDecoration: 'none', display: 'inline-block' }}>
              View All Reviews
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
