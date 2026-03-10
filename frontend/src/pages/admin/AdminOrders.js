import React, { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import AdminLayout from './AdminLayout';
import { useAuth } from '../../context/AuthContext';

const API = process.env.REACT_APP_API_URL || 'http://localhost:10000/api';
const STATUSES = ['pending', 'confirmed', 'preparing', 'ready', 'delivered', 'cancelled'];
const STATUS_COLORS = { pending: '#F5C518', confirmed: '#60a5fa', preparing: '#f97316', ready: '#22c55e', delivered: '#888', cancelled: '#E8272A' };

export default function AdminOrders() {
  const { getToken } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  const fetchOrders = () => {
    axios.get(`${API}/orders`, { headers: { Authorization: `Bearer ${getToken()}` } })
      .then(res => { setOrders(res.data); setLoading(false); });
  };

  useEffect(() => { fetchOrders(); const t = setInterval(fetchOrders, 20000); return () => clearInterval(t); }, []);

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`${API}/orders/${id}/status`, { status }, { headers: { Authorization: `Bearer ${getToken()}` } });
      setOrders(prev => prev.map(o => o._id === id ? { ...o, status } : o));
      toast.success(`Order updated to ${status}`);
    } catch {
      toast.error('Failed to update status');
    }
  };

  const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter);

  return (
    <AdminLayout>
      <div style={{ maxWidth: 1100 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ fontFamily: 'Bebas Neue, cursive', fontSize: '2.5rem', color: '#F0EDE8' }}>Orders</h1>
            <p style={{ color: '#888', fontSize: '0.85rem' }}>Auto-refreshes every 20s</p>
          </div>
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
          {['all', ...STATUSES].map(s => (
            <button key={s} onClick={() => setFilter(s)}
              style={{ padding: '0.4rem 1rem', borderRadius: 99, fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.06em', textTransform: 'uppercase', transition: 'all 0.2s', background: filter === s ? (STATUS_COLORS[s] || '#E8272A') : '#1E1E1E', color: filter === s ? (s === 'all' ? '#0A0A0A' : 'white') : '#888', border: `1px solid ${filter === s ? (STATUS_COLORS[s] || '#E8272A') : '#2A2A2A'}` }}>
              {s}
            </button>
          ))}
        </div>

        {loading ? (
          <div style={{ padding: '4rem', textAlign: 'center', color: '#555' }}>Loading orders...</div>
        ) : filtered.length === 0 ? (
          <div style={{ padding: '4rem', textAlign: 'center', background: '#141414', border: '1px solid #2A2A2A', borderRadius: 10, color: '#555' }}>No orders found</div>
        ) : (
          <div style={{ display: 'grid', gap: '1rem' }}>
            {filtered.map(order => (
              <div key={order._id} style={{ background: '#141414', border: `1px solid ${order.status === 'pending' ? '#F5C518' : '#2A2A2A'}`, borderRadius: 10, padding: '1.5rem', transition: 'border-color 0.3s' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                  <div>
                    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
                      <span style={{ fontFamily: 'Bebas Neue, cursive', fontSize: '1.3rem', color: '#F5C518' }}>#{order._id.slice(-6).toUpperCase()}</span>
                      <span style={{ color: STATUS_COLORS[order.status], fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>● {order.status}</span>
                      <span style={{ background: '#1E1E1E', color: '#888', fontSize: '0.72rem', fontFamily: 'Barlow Condensed', fontWeight: 700, padding: '2px 8px', borderRadius: 99, textTransform: 'uppercase', letterSpacing: '0.05em', border: '1px solid #2A2A2A' }}>{order.type}</span>
                    </div>
                    <p style={{ color: '#C0BDB8', fontWeight: 600, marginTop: '0.3rem' }}>{order.customer.name}</p>
                    <p style={{ color: '#555', fontSize: '0.82rem' }}>{order.customer.phone} · {order.customer.email}</p>
                    {order.customer.address && <p style={{ color: '#888', fontSize: '0.82rem', marginTop: '0.2rem' }}>📍 {order.customer.address}</p>}
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontFamily: 'Bebas Neue, cursive', fontSize: '1.8rem', color: '#F5C518' }}>£{order.total.toFixed(2)}</p>
                    <p style={{ color: '#555', fontSize: '0.8rem' }}>{new Date(order.createdAt).toLocaleString('en-GB')}</p>
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
                  {order.items.map((item, i) => (
                    <span key={i} style={{ background: '#1E1E1E', color: '#C0BDB8', fontSize: '0.83rem', padding: '0.3rem 0.75rem', borderRadius: 6 }}>{item.name} ×{item.quantity}</span>
                  ))}
                </div>

                {order.notes && <p style={{ color: '#888', fontSize: '0.83rem', background: '#1E1E1E', padding: '0.6rem 0.75rem', borderRadius: 6, marginBottom: '1rem' }}>📝 {order.notes}</p>}

                {/* Status Update */}
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span style={{ color: '#555', fontSize: '0.78rem', fontFamily: 'Barlow Condensed', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', alignSelf: 'center' }}>Update:</span>
                  {STATUSES.filter(s => s !== order.status).map(s => (
                    <button key={s} onClick={() => updateStatus(order._id, s)}
                      style={{ padding: '0.35rem 0.85rem', borderRadius: 6, fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '0.78rem', letterSpacing: '0.05em', textTransform: 'uppercase', background: '#1E1E1E', color: STATUS_COLORS[s], border: `1px solid ${STATUS_COLORS[s]}30`, transition: 'all 0.2s' }}
                      onMouseEnter={e => { e.currentTarget.style.background = STATUS_COLORS[s]; e.currentTarget.style.color = '#0A0A0A'; }}
                      onMouseLeave={e => { e.currentTarget.style.background = '#1E1E1E'; e.currentTarget.style.color = STATUS_COLORS[s]; }}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
