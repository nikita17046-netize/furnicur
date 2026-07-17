import React, { useState, useEffect } from 'react';
import { useAdminProducts } from '../../../hooks/useProducts';
import { saveProducts, getCategories } from '../../../utils/dataStore';
import { toINR } from '../../../utils/currency';

const emptyForm = {
  name: '', category: 'furniture', price: '', description: '',
  image1: '', image2: '', image3: '', image4: '',
  spec1: '', spec2: '', spec3: '', spec4: '',
  sku: '', stock: '', dimensions: '', featured: false,
};

const ProductsManager = () => {
  const products = useAdminProducts();
  const [localProducts, setLocalProducts] = useState(products);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [filterCat, setFilterCat] = useState('all');

  useEffect(() => {
    setCategories(getCategories());
  }, []);

  React.useEffect(() => {
    setLocalProducts(products);
  }, [products]);

  const persistProducts = (nextProducts) => {
    setLocalProducts(nextProducts);
    saveProducts(nextProducts);
  };

  const openAdd = () => {
    setEditProduct(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEdit = (p) => {
    setEditProduct(p);
    setForm({
      name: p.name, category: p.category, price: String(p.price),
      description: p.description || '',
      image1: p.images?.[0] || '', image2: p.images?.[1] || '',
      image3: p.images?.[2] || '', image4: p.images?.[3] || '',
      spec1: p.specs?.[0] || '', spec2: p.specs?.[1] || '',
      spec3: p.specs?.[2] || '', spec4: p.specs?.[3] || '',
    });
    setShowModal(true);
  };

  const handleSave = () => {
    const images = [form.image1, form.image2, form.image3, form.image4].filter(Boolean);
    const specs = [form.spec1, form.spec2, form.spec3, form.spec4].filter(Boolean);
    if (!form.name || !form.price) return alert('Name and price are required.');

    if (editProduct) {
      persistProducts(localProducts.map(p =>
        p.id === editProduct.id
          ? { ...p, name: form.name, category: form.category, price: Number(form.price), description: form.description, images, specs }
          : p
      ));
    } else {
      const newId = Math.max(...localProducts.map(p => p.id), 0) + 1;
      persistProducts([...localProducts, {
        id: newId, name: form.name, category: form.category,
        price: Number(form.price), description: form.description, images, specs,
        sku: form.sku || '', stock: Number(form.stock) || 0, dimensions: form.dimensions || '', featured: !!form.featured,
        createdAt: Date.now(),
      }]);
    }
    setShowModal(false);
  };

  const handleDelete = (id) => {
    persistProducts(localProducts.filter(p => p.id !== id));
    setConfirmDelete(null);
  };

  const filtered = localProducts.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = filterCat === 'all' || p.category === filterCat;
    return matchSearch && matchCat;
  });

  return (
    <div>
      <div className="admin-card">
        <div className="admin-card__header">
          <div>
            <div className="admin-card__title">Products Management</div>
            <div className="admin-card__subtitle">{localProducts.length} total products (synced with store)</div>
          </div>
          <div className="admin-toolbar">
            <div className="admin-search">
              <span>🔍</span>
              <input placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <select
              className="admin-form-input"
              style={{ padding: '0.5rem 0.8rem', fontSize: '0.82rem' }}
              value={filterCat}
              onChange={e => setFilterCat(e.target.value)}
            >
              <option value="all">All Categories</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
            <button className="admin-btn admin-btn--gold" onClick={openAdd}>
              ＋ Add Product
            </button>
            <button className="admin-btn" onClick={() => {
              import('../../../utils/csvExport').then(m => m.downloadCSV(localProducts, 'products.csv'));
            }} style={{ marginLeft: '0.6rem' }}>Export CSV</button>
          </div>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Images</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={5}><div className="admin-empty"><div className="admin-empty-icon">📦</div><p>No products found</p></div></td></tr>
              ) : filtered.map(p => (
                <tr key={p.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      {p.images?.[0] && (
                        <img
                          src={`${p.images[0]}?auto=compress&cs=tinysrgb&w=80`}
                          alt={p.name}
                          className="admin-table__img"
                        />
                      )}
                      <div>
                        <div className="admin-table__name">{p.name}</div>
                        <div className="admin-table__sub">ID: #{p.id}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="admin-badge admin-badge--blue" style={{ textTransform: 'capitalize' }}>{p.category}</span>
                  </td>
                  <td><strong style={{ color: '#0f172a', fontSize: '1rem' }}>{toINR(p.price)}</strong></td>
                  <td><span style={{ color: '#94a3b8', fontSize: '0.82rem' }}>{p.images?.length || 0} images</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="admin-btn admin-btn--outline admin-btn--sm" onClick={() => openEdit(p)}>✏️ Edit</button>
                      <button className="admin-btn admin-btn--danger admin-btn--sm" onClick={() => setConfirmDelete(p)}>🗑️ Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="admin-modal-overlay" onClick={e => e.target === e.currentTarget && setShowModal(false)}>
          <div className="admin-modal">
            <div className="admin-modal__header">
              <div className="admin-modal__title">{editProduct ? '✏️ Edit Product' : '➕ Add New Product'}</div>
              <button className="admin-modal__close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <div className="admin-modal__body">
              <div className="admin-form">
                <div className="admin-form-row">
                  <div className="admin-form-group">
                    <label className="admin-form-label">Product Name *</label>
                    <input className="admin-form-input" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="e.g. Modern Sofa" />
                  </div>
                  <div className="admin-form-group">
                    <label className="admin-form-label">Category *</label>
                    <select className="admin-form-select" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                      {categories.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                    </select>
                  </div>
                </div>
                <div className="admin-form-row">
                  <div className="admin-form-group">
                    <label className="admin-form-label">SKU</label>
                    <input className="admin-form-input" value={form.sku} onChange={e => setForm(f => ({ ...f, sku: e.target.value }))} placeholder="Stock keeping unit" />
                  </div>
                  <div className="admin-form-group">
                    <label className="admin-form-label">Stock</label>
                    <input type="number" className="admin-form-input" value={form.stock} onChange={e => setForm(f => ({ ...f, stock: e.target.value }))} placeholder="0" />
                  </div>
                </div>
                <div className="admin-form-row">
                  <div className="admin-form-group">
                    <label className="admin-form-label">Dimensions</label>
                    <input className="admin-form-input" value={form.dimensions} onChange={e => setForm(f => ({ ...f, dimensions: e.target.value }))} placeholder='e.g. 84"W x 35"D x 30"H' />
                  </div>
                  <div className="admin-form-group">
                    <label className="admin-form-label">Featured</label>
                    <input type="checkbox" checked={!!form.featured} onChange={e => setForm(f => ({ ...f, featured: e.target.checked }))} />
                  </div>
                </div>
                <div className="admin-form-group">
                  <label className="admin-form-label">Price (USD) *</label>
                  <input type="number" className="admin-form-input" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} placeholder="e.g. 499" />
                </div>
                <div className="admin-form-group">
                  <label className="admin-form-label">Description</label>
                  <textarea className="admin-form-textarea" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Product description..." />
                </div>
                <div>
                  <label className="admin-form-label" style={{ marginBottom: '0.6rem', display: 'block' }}>Images (Paste URL or Upload)</label>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    {['image1','image2','image3','image4'].map((key, i) => (
                      <div key={key} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        {form[key] && form[key].length > 5 && (
                           <img src={form[key]} alt="preview" style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px', border: '1px solid #ddd' }} />
                        )}
                        <input style={{ flex: 1 }} className="admin-form-input" value={form[key] && form[key].length > 100 ? '[PC Image Uploaded]' : form[key] || ''} onChange={e => {
                          if (e.target.value !== '[PC Image Uploaded]') {
                            setForm(f => ({ ...f, [key]: e.target.value }));
                          }
                        }} placeholder={`Image ${i+1} URL`} />
                        <label htmlFor={`upload-${key}`} className="admin-btn admin-btn--outline admin-btn--sm" style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', margin: 0 }}>
                          Upload PC Image
                        </label>
                        <input id={`upload-${key}`} type="file" accept="image/*" style={{ display: 'none' }} onChange={(e) => {
                          const file = e.target.files[0];
                          if (!file) return;
                          const reader = new FileReader();
                          reader.onload = (event) => {
                            const img = new Image();
                            img.onload = () => {
                              const canvas = document.createElement('canvas');
                              const MAX_WIDTH = 800;
                              let scaleSize = 1;
                              if (img.width > MAX_WIDTH) scaleSize = MAX_WIDTH / img.width;
                              canvas.width = img.width * scaleSize;
                              canvas.height = img.height * scaleSize;
                              const ctx = canvas.getContext('2d');
                              ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                              setForm(f => ({ ...f, [key]: canvas.toDataURL('image/jpeg', 0.8) }));
                            };
                            img.src = event.target.result;
                          };
                          reader.readAsDataURL(file);
                          // Reset input so same file can be uploaded again if needed
                          e.target.value = '';
                        }} />
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="admin-form-label" style={{ marginBottom: '0.6rem', display: 'block' }}>Specifications (up to 4)</label>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    {['spec1','spec2','spec3','spec4'].map((key, i) => (
                      <input key={key} className="admin-form-input" value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} placeholder={`Spec ${i+1} e.g. Material: Oak Wood`} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="admin-modal__footer">
              <button className="admin-btn admin-btn--outline" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="admin-btn admin-btn--gold" onClick={handleSave}>
                {editProduct ? '💾 Save Changes' : '➕ Add Product'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirm Delete */}
      {confirmDelete && (
        <div className="admin-modal-overlay" onClick={e => e.target === e.currentTarget && setConfirmDelete(null)}>
          <div className="admin-confirm">
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🗑️</div>
            <h3>Delete Product?</h3>
            <p>Are you sure you want to delete <strong>"{confirmDelete.name}"</strong>? This action cannot be undone.</p>
            <div className="admin-confirm-btns">
              <button className="admin-btn admin-btn--outline" onClick={() => setConfirmDelete(null)}>Cancel</button>
              <button className="admin-btn admin-btn--danger" onClick={() => handleDelete(confirmDelete.id)}>Yes, Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductsManager;
