import React, { useState } from 'react';
import { useOrders } from '../../../hooks/useOrders';
import { updateOrderStatus } from '../../../utils/dataStore';
import { updateOrder } from '../../../utils/dataStore';
import { downloadCSV } from '../../../utils/csvExport';
import { toINR } from '../../../utils/currency';

const STATUS_OPTIONS = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

const statusClass = (s) => {
  if (s === 'Delivered') return 'admin-badge--green';
  if (s === 'Processing') return 'admin-badge--blue';
  if (s === 'Shipped') return 'admin-badge--amber';
  if (s === 'Cancelled') return 'admin-badge--red';
  return 'admin-badge--gray';
};

const OrdersManager = () => {
  const orders = useOrders();
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [editOrder, setEditOrder] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const [viewOrder, setViewOrder] = useState(null);
  const [shipForm, setShipForm] = useState({});

  const filtered = orders.filter(o => {
    const matchSearch =
      o.customer?.toLowerCase().includes(search.toLowerCase()) ||
      o.id?.toLowerCase().includes(search.toLowerCase()) ||
      o.email?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'all' || o.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const handleStatusUpdate = () => {
    updateOrderStatus(editOrder.id, newStatus);
    setEditOrder(null);
  };

  const openView = (o) => {
    setViewOrder(o);
    setShipForm({ ...o.shipping });
  };

  const saveOrderChanges = () => {
    updateOrder(viewOrder.id, { shipping: shipForm });
    setViewOrder(null);
  };

  return (
    <div>
      <div className="admin-card">
        <div className="admin-card__header">
          <div>
            <div className="admin-card__title">Orders Management</div>
            <div className="admin-card__subtitle">{orders.length} real orders from user checkout</div>
          </div>
          <div className="admin-toolbar">
            <div className="admin-search">
              <span>🔍</span>
              <input placeholder="Search orders..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <select
              className="admin-form-input"
              style={{ padding: '0.5rem 0.8rem', fontSize: '0.82rem' }}
              value={filterStatus}
              onChange={e => setFilterStatus(e.target.value)}
            >
              <option value="all">All Status</option>
              {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </div>

        <div style={{ padding: '1rem 1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', borderBottom: '1px solid #f1f5f9' }}>
          {STATUS_OPTIONS.map(s => (
            <div key={s} style={{
              padding: '0.4rem 0.8rem', borderRadius: 8,
              background: '#f8fafc', fontSize: '0.78rem', fontWeight: 600, color: '#475569',
              cursor: 'pointer', border: filterStatus === s ? '1.5px solid #8c7853' : '1.5px solid transparent',
              transition: 'all 0.2s'
            }} onClick={() => setFilterStatus(filterStatus === s ? 'all' : s)}>
              {s} <strong style={{ color: '#0f172a' }}>({orders.filter(o => o.status === s).length})</strong>
            </div>
          ))}
        </div>
        <div style={{ padding: '0.75rem 1.5rem', display: 'flex', justifyContent: 'flex-end', gap: '0.6rem' }}>
          <button className="admin-btn" onClick={() => downloadCSV(orders, 'orders.csv')}>Export CSV</button>
        </div>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Qty</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={8}>
                  <div className="admin-empty">
                    <div className="admin-empty-icon">📋</div>
                    <p>{orders.length === 0 ? 'No orders yet. Orders appear when users complete checkout.' : 'No orders match your search.'}</p>
                  </div>
                </td></tr>
              ) : filtered.map(o => (
                <tr key={o.id}>
                  <td><span style={{ fontFamily: 'monospace', fontWeight: 700, color: '#0f172a', fontSize: '0.82rem' }}>{o.id}</span></td>
                  <td>
                    <div className="admin-table__name">{o.customer}</div>
                    <div className="admin-table__sub">{o.email}</div>
                  </td>
                  <td><span style={{ color: '#64748b', fontSize: '0.85rem' }}>{o.product}</span></td>
                  <td><span style={{ fontWeight: 600, color: '#0f172a' }}>×{o.qty}</span></td>
                  <td><strong style={{ color: '#0f172a' }}>{toINR(o.amount)}</strong></td>
                  <td><span style={{ color: '#94a3b8', fontSize: '0.82rem' }}>{o.date}</span></td>
                  <td><span className={`admin-badge ${statusClass(o.status)}`}>{o.status}</span></td>
                  <td>
                    <button
                      className="admin-btn admin-btn--outline admin-btn--sm"
                      onClick={() => { setEditOrder(o); setNewStatus(o.status); }}
                    >
                      ✏️ Status
                    </button>
                    <button className="admin-btn admin-btn--outline admin-btn--sm" onClick={() => openView(o)} style={{ marginLeft: '0.4rem' }}>🔍 View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {editOrder && (
        <div className="admin-modal-overlay" onClick={e => e.target === e.currentTarget && setEditOrder(null)}>
          <div className="admin-modal" style={{ maxWidth: '420px' }}>
            <div className="admin-modal__header">
              <div className="admin-modal__title">Update Order Status</div>
              <button className="admin-modal__close" onClick={() => setEditOrder(null)}>✕</button>
            </div>
            <div className="admin-modal__body">
              <div style={{ marginBottom: '1.2rem', padding: '1rem', background: '#f8fafc', borderRadius: 12 }}>
                <div style={{ fontSize: '0.78rem', color: '#94a3b8', marginBottom: '0.25rem' }}>Order</div>
                <div style={{ fontWeight: 700, fontFamily: 'monospace', color: '#0f172a', fontSize: '1rem' }}>{editOrder.id}</div>
                <div style={{ fontSize: '0.85rem', color: '#475569', marginTop: '0.25rem' }}>{editOrder.customer} — {editOrder.product}</div>
              </div>
              <div className="admin-form-group">
                <label className="admin-form-label">New Status</label>
                <select className="admin-form-select" value={newStatus} onChange={e => setNewStatus(e.target.value)}>
                  {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <div className="admin-modal__footer">
              <button className="admin-btn admin-btn--outline" onClick={() => setEditOrder(null)}>Cancel</button>
              <button className="admin-btn admin-btn--gold" onClick={handleStatusUpdate}>💾 Update Status</button>
            </div>
          </div>
        </div>
      )}

      {viewOrder && (
        <div className="admin-modal-overlay" onClick={e => e.target === e.currentTarget && setViewOrder(null)}>
          <div className="admin-modal" style={{ maxWidth: '640px' }}>
            <div className="admin-modal__header">
              <div className="admin-modal__title">Order Details — {viewOrder.id}</div>
              <button className="admin-modal__close" onClick={() => setViewOrder(null)}>✕</button>
            </div>
            <div className="admin-modal__body">
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <div style={{ flex: 1, minWidth: 260 }}>
                  <h4>Customer</h4>
                  <div style={{ fontWeight: 700 }}>{viewOrder.customer}</div>
                  <div style={{ color: '#64748b' }}>{viewOrder.email}</div>
                  <div style={{ color: '#64748b' }}>{viewOrder.phone}</div>
                  <h4 style={{ marginTop: '1rem' }}>Items</h4>
                  <div style={{ color: '#475569' }}>{viewOrder.product}</div>
                </div>
                <div style={{ flex: 1, minWidth: 260 }}>
                  <h4>Shipping</h4>
                  <div className="admin-form-group">
                    <label className="admin-form-label">Address</label>
                    <textarea className="admin-form-input" value={shipForm.address || ''} onChange={e => setShipForm(s => ({ ...s, address: e.target.value }))} />
                  </div>
                  <div className="admin-form-group">
                    <label className="admin-form-label">City</label>
                    <input className="admin-form-input" value={shipForm.city || ''} onChange={e => setShipForm(s => ({ ...s, city: e.target.value }))} />
                  </div>
                  <div className="admin-form-group">
                    <label className="admin-form-label">Zip</label>
                    <input className="admin-form-input" value={shipForm.zip || ''} onChange={e => setShipForm(s => ({ ...s, zip: e.target.value }))} />
                  </div>
                </div>
              </div>
            </div>
            <div className="admin-modal__footer">
              <button className="admin-btn admin-btn--outline" onClick={() => setViewOrder(null)}>Close</button>
              <button className="admin-btn admin-btn--gold" onClick={saveOrderChanges}>Save Changes</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrdersManager;
