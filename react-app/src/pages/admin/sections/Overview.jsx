import React from 'react';
import { useProducts } from '../../../hooks/useProducts';
import { useOrders } from '../../../hooks/useOrders';
import { useUsers } from '../../../hooks/useUsers';
import { getTotalRevenue, getOrderStatusCounts, getCategories } from '../../../utils/dataStore';
import { toINR } from '../../../utils/currency';

const statusStyle = (s) => {
  if (s === 'Delivered') return 'admin-badge--green';
  if (s === 'Processing') return 'admin-badge--blue';
  if (s === 'Shipped') return 'admin-badge--amber';
  if (s === 'Cancelled') return 'admin-badge--red';
  if (s === 'Pending') return 'admin-badge--gray';
  return 'admin-badge--gray';
};

const Overview = () => {
  const products = useProducts();
  const orders = useOrders();
  const users = useUsers();
  const recentOrders = orders.slice(0, 5);
  const totalRevenue = getTotalRevenue();
  const statusCounts = getOrderStatusCounts(orders);
  const [categories, setCategories] = React.useState([]);

  React.useEffect(() => {
    setCategories(getCategories());
  }, []);

  return (
    <div>
      {/* Stats */}
      <div className="admin-stats-grid">
        <div className="admin-stat-card admin-stat-card--blue">
          <div className="admin-stat-card__header">
            <div>
              <div className="admin-stat-card__label">Total Products</div>
            </div>
            <div className="admin-stat-card__icon">📦</div>
          </div>
          <div className="admin-stat-card__value">{products.length}</div>
          <div className="admin-stat-card__change">Live from store catalog</div>
        </div>

        <div className="admin-stat-card admin-stat-card--green">
          <div className="admin-stat-card__header">
            <div>
              <div className="admin-stat-card__label">Registered Users</div>
            </div>
            <div className="admin-stat-card__icon">👥</div>
          </div>
          <div className="admin-stat-card__value">{users.length}</div>
          <div className="admin-stat-card__change">From user registrations</div>
        </div>

        <div className="admin-stat-card admin-stat-card--amber">
          <div className="admin-stat-card__header">
            <div>
              <div className="admin-stat-card__label">Total Orders</div>
            </div>
            <div className="admin-stat-card__icon">🛒</div>
          </div>
          <div className="admin-stat-card__value">{orders.length}</div>
          <div className="admin-stat-card__change">Real checkout orders</div>
        </div>

        <div className="admin-stat-card admin-stat-card--purple">
          <div className="admin-stat-card__header">
            <div>
              <div className="admin-stat-card__label">Revenue</div>
            </div>
            <div className="admin-stat-card__icon">💰</div>
          </div>
          <div className="admin-stat-card__value">{toINR(totalRevenue)}</div>
          <div className="admin-stat-card__change">From placed orders</div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="admin-card">
        <div className="admin-card__header">
          <div>
            <div className="admin-card__title">Recent Orders</div>
            <div className="admin-card__subtitle">
              {orders.length === 0 ? 'No orders yet — orders appear when users checkout' : 'Latest orders from user checkout'}
            </div>
          </div>
        </div>
        <div className="admin-table-wrap">
          {orders.length === 0 ? (
            <div className="admin-empty">
              <div className="admin-empty-icon">📋</div>
              <p>No orders placed yet. When a user completes checkout, it will show here.</p>
            </div>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Product</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map(o => (
                  <tr key={o.id}>
                    <td><span style={{ fontFamily: 'monospace', fontWeight: 700, color: '#0f172a', fontSize: '0.82rem' }}>{o.id}</span></td>
                    <td>
                      <div className="admin-table__name">{o.customer}</div>
                      <div className="admin-table__sub">{o.email}</div>
                    </td>
                    <td><span style={{ color: '#64748b', fontSize: '0.85rem' }}>{o.product}</span></td>
                    <td><strong style={{ color: '#0f172a' }}>${o.amount.toLocaleString()}</strong></td>
                    <td><span style={{ color: '#94a3b8', fontSize: '0.82rem' }}>{o.date}</span></td>
                    <td><span className={`admin-badge ${statusStyle(o.status)}`}>{o.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Quick Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
        <div className="admin-card">
          <div className="admin-card__header">
            <div className="admin-card__title">📊 Order Status Breakdown</div>
          </div>
          <div style={{ padding: '1.2rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            {['Delivered','Processing','Shipped','Pending','Cancelled'].map(s => {
              const count = statusCounts[s] || 0;
              const pct = orders.length ? Math.round((count / orders.length) * 100) : 0;
              return (
                <div key={s}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                    <span style={{ fontSize: '0.82rem', color: '#475569', fontWeight: 600 }}>{s}</span>
                    <span style={{ fontSize: '0.82rem', color: '#94a3b8' }}>{count} orders</span>
                  </div>
                  <div style={{ height: '6px', background: '#f1f5f9', borderRadius: '999px', overflow: 'hidden' }}>
                    <div style={{
                      height: '100%',
                      width: `${pct}%`,
                      background: s === 'Delivered' ? '#22c55e' : s === 'Processing' ? '#3b82f6' : s === 'Shipped' ? '#f59e0b' : s === 'Cancelled' ? '#ef4444' : '#94a3b8',
                      borderRadius: '999px',
                      transition: 'width 0.8s ease'
                    }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="admin-card">
          <div className="admin-card__header">
            <div className="admin-card__title">🏆 Top Categories</div>
          </div>
          <div style={{ padding: '1.2rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            {categories.map((cat, i) => {
              const count = products.filter(p => p.category === cat.id).length;
              const colors = ['#3b82f6','#22c55e','#8b5cf6','#f59e0b', '#ec4899', '#14b8a6', '#f97316', '#64748b'];
              const color = colors[i % colors.length];
              return (
                <div key={cat.id} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: `${color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem' }}>
                    📁
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#0f172a', textTransform: 'capitalize' }}>{cat.label}</div>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{count} products</div>
                  </div>
                  <span style={{ fontWeight: 700, fontSize: '0.85rem', color: color }}>{count}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;
