import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const API = process.env.REACT_APP_API_URL || 'http://localhost:10000/api';
const STATUS_COLORS = { pending: '#F5C518', confirmed: '#60a5fa', preparing: '#f97316', ready: '#22c55e', delivered: '#888', cancelled: '#E8272A' };

export default function MyOrders() {
  const { getToken } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${API}/orders/my`, { headers: { Authorization: `Bearer ${getToken()}` } })
      .then(res => { setOrders(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div style={{ minHeight: '100vh', paddingTop: '5rem', paddingBottom: '4rem' }}>
      <div style={{ maxWidth: 800, margin: '0 auto', padding: '2rem 1.5rem' }}>
        <h1 style={{ fontFamily: 'Bebas Neue, cursive', fontSize: '3.5rem', color: '#F0EDE8', marginBottom: '2rem' }}>My Orders</h1>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem' }}>
            <div style={{ fontSize: '2.5rem', animation: 'spin 1s linear infinite', display: 'inline-block' }}>🌭</div>
            <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
          </div>
        ) : orders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem', background: '#141414', border: '1px solid #2A2A2A', borderRadius: 12 }}>
            <div style={{ fontSize: '3.5rem', marginBottom: '1rem', opacity: 0.3 }}>🍔</div>
            <h3 style={{ fontFamily: 'Bebas Neue', fontSize: '2rem', color: '#F0EDE8', marginBottom: '0.5rem' }}>No orders yet</h3>
            <p style={{ color: '#888', marginBottom: '1.5rem' }}>You haven't placed any orders yet.</p>
            <Link to="/menu" className="btn-yellow">Order Now →</Link>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '1rem' }}>
            {orders.map(order => (
              <div key={order._id} style={{ background: '#141414', border: '1px solid #2A2A2A', borderRadius: 10, padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div>
                    <p style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, color: '#888', fontSize: '0.8rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Order #{order._id.slice(-6).toUpperCase()}</p>
                    <p style={{ color: '#555', fontSize: '0.8rem', marginTop: '0.2rem' }}>{new Date(order.createdAt).toLocaleString('en-GB')}</p>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <span style={{ background: '#1E1E1E', color: '#888', fontSize: '0.75rem', fontFamily: 'Barlow Condensed', fontWeight: 700, padding: '3px 10px', borderRadius: 99, textTransform: 'uppercase', letterSpacing: '0.06em', border: '1px solid #2A2A2A' }}>
                      {order.type}
                    </span>
                    <span style={{ background: '#1E1E1E', color: STATUS_COLORS[order.status] || '#888', fontSize: '0.75rem', fontFamily: 'Barlow Condensed', fontWeight: 700, padding: '3px 10px', borderRadius: 99, textTransform: 'uppercase', letterSpacing: '0.06em', border: `1px solid ${STATUS_COLORS[order.status] || '#2A2A2A'}` }}>
                      {order.status}
                    </span>
                  </div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
                  {order.items.map((item, i) => (
                    <span key={i} style={{ background: '#1E1E1E', color: '#C0BDB8', fontSize: '0.85rem', padding: '0.3rem 0.75rem', borderRadius: 6 }}>{item.name} ×{item.quantity}</span>
                  ))}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontFamily: 'Bebas Neue, cursive', fontSize: '1.4rem', color: '#F5C518' }}>£{order.total.toFixed(2)}</span>
                  <Link to={`/track/${order._id}`} style={{ color: '#E8272A', fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '0.9rem', letterSpacing: '0.06em', textTransform: 'uppercase', transition: 'color 0.2s' }}>
                    Track Order →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
