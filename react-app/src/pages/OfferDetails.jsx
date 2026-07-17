import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getProducts } from '../utils/dataStore';
import { toINR } from '../utils/currency';

const OfferDetails = () => {
  const { offerId } = useParams();
  const navigate = useNavigate();
  const [offerProducts, setOfferProducts] = useState([]);
  const [offerDetails, setOfferDetails] = useState({ title: '', description: '', bg: '' });

  useEffect(() => {
    window.scrollTo(0, 0);
    const allProducts = getProducts();
    let targetOfferText = '';
    let details = { title: '', description: '', bg: '' };

    if (offerId === '20-off') {
      targetOfferText = '20% OFF';
      details = {
        title: '20% OFF on Premium Furniture',
        description: 'Upgrade your space with our premium furniture collection, now at an exclusive 20% discount. Limited stock available!',
        bg: "url('https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=1600')"
      };
    } else if (offerId === 'flat-15-off') {
      targetOfferText = 'FLAT 15% OFF';
      details = {
        title: 'FLAT 15% OFF on Surfaces & Tiles',
        description: 'Elevate your interiors with authentic imported marble and premium tiles at a flat 15% off. Use Code: MARBLE15',
        bg: "url('https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=1600')"
      };
    } else if (offerId === 'free-install') {
      targetOfferText = 'FREE INSTALL & ₹5000 OFF';
      details = {
        title: 'FREE INSTALL & ₹5000 OFF on Bath Fixtures',
        description: 'Turn your bathroom into a spa-like retreat. Buy now and get free professional installation along with ₹5000 off!',
        bg: "url('https://images.pexels.com/photos/1918291/pexels-photo-1918291.jpeg?auto=compress&cs=tinysrgb&w=1600')"
      };
    } else if (offerId === 'buy-2-get-1') {
      targetOfferText = 'BUY 2 GET 1 (33% OFF)';
      details = {
        title: 'BUY 2 GET 1 on Decor',
        description: 'Mix and match our exquisite decor pieces. Pick any 3 and get 33% off equivalent applied at checkout!',
        bg: "url('https://images.pexels.com/photos/1085023/pexels-photo-1085023.jpeg?auto=compress&cs=tinysrgb&w=1600')"
      };
    } else {
      navigate('/offers');
      return;
    }

    setOfferDetails(details);
    
    // Filter products that belong to this specific offer
    const filtered = allProducts.filter(p => p.offer && p.offer.offerText === targetOfferText);
    setOfferProducts(filtered);

  }, [offerId, navigate]);

  return (
    <main style={{ minHeight: '80vh', backgroundColor: '#fafafa' }}>
      {/* Offer Banner */}
      <section style={{ 
        position: 'relative', 
        height: '400px', 
        backgroundImage: offerDetails.bg, 
        backgroundSize: 'cover', 
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '0 20px'
      }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.6)' }}></div>
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '800px', color: '#fff', animation: 'fadeIn 0.8s ease' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1rem', letterSpacing: '1px' }}>{offerDetails.title}</h1>
          <p style={{ fontSize: '1.2rem', lineHeight: '1.6', opacity: 0.9 }}>{offerDetails.description}</p>
        </div>
      </section>

      {/* Offer Products Grid */}
      <section style={{ padding: '5rem 5vw' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2rem', color: '#111' }}>Included Products ({offerProducts.length})</h2>
          <Link to="/" style={{ color: '#666', textDecoration: 'none', fontWeight: 600 }}>&larr; Back to Home</Link>
        </div>

        {offerProducts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: '#666' }}>No products found for this offer.</div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '2.5rem'
          }}>
            {offerProducts.map(product => (
              <div key={product.id} style={{
                background: '#fff',
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: '0 10px 30px rgba(0,0,0,0.06)',
                transition: 'transform 0.3s ease',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                {product.offer && (
                  <div style={{
                    position: 'absolute',
                    top: '12px',
                    left: '12px',
                    background: '#d32f2f',
                    color: '#fff',
                    padding: '6px 12px',
                    borderRadius: '4px',
                    fontSize: '0.8rem',
                    fontWeight: 'bold',
                    zIndex: 2,
                    boxShadow: '0 4px 10px rgba(211,47,47,0.3)',
                    maxWidth: 'calc(100% - 24px)',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis'
                  }}>
                    {product.offer.offerText}
                  </div>
                )}
                
                <div style={{ height: '240px', overflow: 'hidden' }}>
                  <img 
                    src={product.images[0]} 
                    alt={product.name} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  />
                </div>
                
                <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: '#888', letterSpacing: '1px', marginBottom: '0.5rem' }}>{product.category}</span>
                  <h3 style={{ fontSize: '1.25rem', color: '#111', marginBottom: '0.8rem', fontWeight: 600 }}>{product.name}</h3>
                  <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '1.5rem', flex: 1, minHeight: '40px' }}>{product.offer?.description || product.description}</p>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: 'auto' }}>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ textDecoration: 'line-through', color: '#999', fontSize: '0.9rem' }}>
                        {toINR(product.offer.originalPrice)}
                      </span>
                      <span style={{ color: '#111', fontWeight: 800, fontSize: '1.4rem' }}>
                        {toINR(product.offer.discountPrice)}
                      </span>
                    </div>
                    <Link to={`/product-details?id=${product.id}`} className="add-to-cart-btn" style={{ textDecoration: 'none', padding: '0.8rem', fontSize: '1rem', borderRadius: '6px', textAlign: 'center', width: '100%', display: 'block' }}>View Details</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
};

export default OfferDetails;
