import React, { useState, useEffect } from 'react';
import { getAdminProducts, saveProducts } from '../../../utils/dataStore';
import { toINR } from '../../../utils/currency';

const OffersManager = () => {
  const [products, setProducts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  
  const [formData, setFormData] = useState({
    productId: '',
    originalPrice: '',
    discountPrice: '',
    offerText: '',
    description: '',
    isActive: true
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setProducts(getAdminProducts());
  };

  const handleOpenModal = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        productId: product.id,
        originalPrice: product.offer.originalPrice,
        discountPrice: product.offer.discountPrice,
        offerText: product.offer.offerText,
        description: product.offer.description,
        isActive: product.offer.isActive !== false
      });
    } else {
      setEditingProduct(null);
      setFormData({
        productId: '',
        originalPrice: '',
        discountPrice: '',
        offerText: '',
        description: '',
        isActive: true
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.productId) {
      alert("Please select a product");
      return;
    }

    const updatedProducts = products.map(p => {
      if (p.id.toString() === formData.productId.toString()) {
        return {
          ...p,
          offer: {
            originalPrice: Number(formData.originalPrice),
            discountPrice: Number(formData.discountPrice),
            offerText: formData.offerText,
            description: formData.description,
            isActive: formData.isActive
          }
        };
      }
      return p;
    });

    saveProducts(updatedProducts);
    setProducts(updatedProducts);
    handleCloseModal();
  };

  const handleDelete = (productId) => {
    if (window.confirm('Are you sure you want to remove the offer from this product?')) {
      const updatedProducts = products.map(p => {
        if (p.id === productId) {
          const newP = { ...p };
          delete newP.offer;
          return newP;
        }
        return p;
      });
      saveProducts(updatedProducts);
      setProducts(updatedProducts);
    }
  };

  const offerProducts = products.filter(p => p.offer);
  const availableProducts = products.filter(p => !p.offer);

  return (
    <div className="admin-section fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', color: '#111' }}>Active Offers</h2>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <span style={{ background: '#e0e7ff', color: '#4338ca', padding: '0.5rem 1rem', borderRadius: '20px', fontWeight: 600, fontSize: '0.9rem' }}>
            {offerProducts.length} Offers Active
          </span>
          <button className="admin-btn" onClick={() => handleOpenModal()} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span>+ Add Offer</span>
          </button>
        </div>
      </div>

      {offerProducts.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem', background: '#fff', borderRadius: '12px', border: '1px solid #eaeaea' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🏷️</div>
          <h3 style={{ color: '#444', marginBottom: '0.5rem' }}>No Active Offers</h3>
          <p style={{ color: '#888' }}>There are currently no products with active offers.</p>
        </div>
      ) : (
        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Original Price</th>
                <th>Discount Price</th>
                <th>Offer Details</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {offerProducts.map(product => (
                <tr key={product.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <img 
                        src={product.images && product.images[0] ? product.images[0] : ''} 
                        alt={product.name} 
                        style={{ width: '40px', height: '40px', borderRadius: '6px', objectFit: 'cover' }}
                      />
                      <span style={{ fontWeight: 600 }}>{product.name}</span>
                    </div>
                  </td>
                  <td style={{ color: '#888', textDecoration: 'line-through' }}>{toINR(product.offer.originalPrice)}</td>
                  <td style={{ fontWeight: 700, color: '#111' }}>{toINR(product.offer.discountPrice)}</td>
                  <td>
                    <div>
                      <span style={{ background: '#dcfce7', color: '#166534', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 600, display: 'inline-block', marginBottom: '0.3rem' }}>
                        {product.offer.offerText}
                      </span>
                      <div style={{ fontSize: '0.85rem', color: '#666' }}>{product.offer.description}</div>
                    </div>
                  </td>
                  <td>
                    <span className={`admin-badge ${product.offer.isActive !== false ? 'admin-badge--green' : 'admin-badge--red'}`}>
                      {product.offer.isActive !== false ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="action-btn edit" onClick={() => handleOpenModal(product)} aria-label="Edit">
                        ✎
                      </button>
                      <button className="action-btn delete" onClick={() => handleDelete(product.id)} aria-label="Delete">
                        🗑
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {isModalOpen && (
        <div className="admin-modal-overlay">
          <div className="admin-modal" style={{ maxWidth: '580px' }}>
            <div className="admin-modal__header">
              <h3 className="admin-modal__title">{editingProduct ? 'Edit Offer' : 'Add New Offer'}</h3>
              <button className="admin-modal__close" onClick={handleCloseModal}>×</button>
            </div>
            
            <form onSubmit={handleSubmit} className="admin-form">
              <div className="admin-modal__body" style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                <div className="admin-form-group">
                  <label className="admin-form-label">Select Product</label>
                  <select 
                    className="admin-form-select"
                    value={formData.productId} 
                    onChange={e => {
                      const pid = e.target.value;
                      const prod = products.find(p => p.id.toString() === pid);
                      setFormData({
                        ...formData,
                        productId: pid,
                        originalPrice: prod ? prod.price : formData.originalPrice
                      });
                    }}
                    required
                    disabled={editingProduct !== null}
                  >
                    <option value="">-- Choose a Product --</option>
                    {editingProduct && (
                      <option value={editingProduct.id}>{editingProduct.name}</option>
                    )}
                    {!editingProduct && availableProducts.map(p => (
                      <option key={p.id} value={p.id}>{p.name} (Current: {toINR(p.price)})</option>
                    ))}
                  </select>
                </div>

                <div className="admin-form-row">
                  <div className="admin-form-group">
                    <label className="admin-form-label">Original Price (₹)</label>
                    <input 
                      type="number" 
                      className="admin-form-input"
                      value={formData.originalPrice} 
                      onChange={e => setFormData({...formData, originalPrice: e.target.value})} 
                      required 
                    />
                  </div>
                  <div className="admin-form-group">
                    <label className="admin-form-label">Discount Price (₹)</label>
                    <input 
                      type="number" 
                      className="admin-form-input"
                      value={formData.discountPrice} 
                      onChange={e => setFormData({...formData, discountPrice: e.target.value})} 
                      required 
                    />
                  </div>
                </div>

                <div className="admin-form-group">
                  <label className="admin-form-label">Offer Text Badge (e.g. "20% OFF")</label>
                  <input 
                    type="text" 
                    className="admin-form-input"
                    value={formData.offerText} 
                    onChange={e => setFormData({...formData, offerText: e.target.value})} 
                    required 
                    placeholder="e.g. FLAT 15% OFF"
                  />
                </div>

                <div className="admin-form-group">
                  <label className="admin-form-label">Offer Description</label>
                  <input 
                    type="text" 
                    className="admin-form-input"
                    value={formData.description} 
                    onChange={e => setFormData({...formData, description: e.target.value})} 
                    required 
                    placeholder="Short detail about the offer"
                  />
                </div>

                <div className="admin-form-group" style={{ flexDirection: 'row', alignItems: 'center', gap: '0.5rem' }}>
                  <input 
                    type="checkbox" 
                    id="isActive"
                    checked={formData.isActive}
                    onChange={e => setFormData({...formData, isActive: e.target.checked})}
                    style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                  />
                  <label htmlFor="isActive" className="admin-form-label" style={{ margin: 0, cursor: 'pointer' }}>Offer is Active (Show on Store)</label>
                </div>
              </div>

              <div className="admin-modal__footer">
                <button type="button" className="admin-btn admin-btn--outline" onClick={handleCloseModal}>Cancel</button>
                <button type="submit" className="admin-btn admin-btn--primary">
                  {editingProduct ? 'Update Offer' : 'Add Offer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default OffersManager;
