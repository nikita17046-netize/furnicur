import React, { useState, useEffect } from 'react';
import { getCategories, saveCategories, getProducts, getProductSalesMap, getOrders } from '../../../utils/dataStore';

const CategoriesManager = () => {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [salesMap, setSalesMap] = useState({});
  const [orders, setOrders] = useState([]);
  
  const [showModal, setShowModal] = useState(false);
  const [editCat, setEditCat] = useState(null);
  const [form, setForm] = useState({ id: '', label: '' });
  
  const [confirmDelete, setConfirmDelete] = useState(null);

  useEffect(() => {
    const loadData = () => {
      setCategories(getCategories());
      setProducts(getProducts());
      setSalesMap(getProductSalesMap());
      setOrders(getOrders());
    };
    loadData();
    window.addEventListener('rannade-data-update', loadData);
    return () => window.removeEventListener('rannade-data-update', loadData);
  }, []);

  const openAdd = () => {
    setEditCat(null);
    setForm({ id: '', label: '' });
    setShowModal(true);
  };

  const openEdit = (cat) => {
    setEditCat(cat);
    setForm({ ...cat });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.label.trim()) return alert("Category Name is required");
    
    let id = form.id;
    if (!id) {
      id = form.label.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    }

    let updated;
    if (editCat) {
      updated = categories.map(c => c.id === editCat.id ? { ...c, label: form.label } : c);
    } else {
      if (categories.find(c => c.id === id)) {
        return alert("Category with this name already exists");
      }
      updated = [...categories, { id, label: form.label }];
    }
    
    saveCategories(updated);
    setShowModal(false);
  };

  const handleDelete = () => {
    if (!confirmDelete) return;
    const updated = categories.filter(c => c.id !== confirmDelete.id);
    saveCategories(updated);
    setConfirmDelete(null);
  };

  const getCategoryStats = (catId) => {
    const catProducts = products.filter(p => p.category === catId);
    let totalSalesQty = 0;
    let totalRevenue = 0;
    
    catProducts.forEach(p => {
      totalSalesQty += (salesMap[p.id] || 0);
    });

    orders.forEach(order => {
      if (order.status !== 'Cancelled') {
        order.items.forEach(item => {
          const product = products.find(p => p.id === item.productId);
          if (product && product.category === catId) {
            totalRevenue += (item.price * item.quantity);
          }
        });
      }
    });

    return { productCount: catProducts.length, totalSalesQty, totalRevenue };
  };

  return (
    <div className="admin-section">
      <div className="admin-header-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h2>Manage Categories</h2>
          <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Add, edit or delete product categories</p>
        </div>
        <button className="admin-btn admin-btn--gold" onClick={openAdd}>
          ＋ Add Category
        </button>
      </div>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Category Name</th>
              <th>Category ID</th>
              <th>Products</th>
              <th>Total Sales</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.length === 0 ? (
              <tr><td colSpan={5}><div className="admin-empty">No categories found</div></td></tr>
            ) : categories.map(c => {
              const stats = getCategoryStats(c.id);
              return (
                <tr key={c.id}>
                  <td><strong>{c.label}</strong></td>
                  <td><code>{c.id}</code></td>
                  <td>{stats.productCount}</td>
                  <td>{stats.totalSalesQty} units</td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="admin-btn admin-btn--outline admin-btn--sm" onClick={() => openEdit(c)}>✏️ Edit</button>
                      <button className="admin-btn admin-btn--danger admin-btn--sm" onClick={() => setConfirmDelete(c)}>🗑️ Delete</button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="admin-modal-overlay" onClick={e => e.target === e.currentTarget && setShowModal(false)}>
          <div className="admin-modal" style={{ maxWidth: '400px' }}>
            <div className="admin-modal__header">
              <div className="admin-modal__title">{editCat ? '✏️ Edit Category' : '➕ Add Category'}</div>
              <button className="admin-modal__close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <div className="admin-modal__body">
              <div className="admin-form">
                <div className="admin-form-group">
                  <label className="admin-form-label">Category Name *</label>
                  <input className="admin-form-input" value={form.label} onChange={e => setForm({ ...form, label: e.target.value })} placeholder="e.g. Living Room" />
                </div>
              </div>
            </div>
            <div className="admin-modal__footer">
              <button className="admin-btn admin-btn--outline" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="admin-btn admin-btn--gold" onClick={handleSave}>
                {editCat ? '💾 Save Changes' : '➕ Add Category'}
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmDelete && (() => {
        const stats = getCategoryStats(confirmDelete.id);
        return (
          <div className="admin-modal-overlay" onClick={e => e.target === e.currentTarget && setConfirmDelete(null)}>
            <div className="admin-confirm" style={{ textAlign: 'left', padding: '2rem' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem', textAlign: 'center' }}>⚠️</div>
              <h3 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Delete Category?</h3>
              
              <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
                <p style={{ margin: '0 0 0.5rem 0' }}><strong>Category:</strong> {confirmDelete.label}</p>
                <p style={{ margin: '0 0 0.5rem 0', color: '#ef4444' }}><strong>Total Products inside:</strong> {stats.productCount}</p>
                <p style={{ margin: 0, color: '#10b981' }}><strong>Total Sales from these products:</strong> {stats.totalSalesQty} units</p>
              </div>

              <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '1.5rem', textAlign: 'center' }}>
                Are you sure you want to delete this category? The products inside will no longer belong to a valid category.
              </p>

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <button className="admin-btn admin-btn--outline" onClick={() => setConfirmDelete(null)}>Cancel</button>
                <button className="admin-btn admin-btn--danger" onClick={handleDelete}>Yes, Delete</button>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};

export default CategoriesManager;
