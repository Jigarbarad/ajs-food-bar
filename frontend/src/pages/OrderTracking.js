import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const API = process.env.REACT_APP_API_URL || 'http://localhost:10000/api';

const STATUS_STEPS = ['pending', 'confirmed', 'preparing', 'ready', 'delivered'];
const STATUS_LABELS = { pending: 'Order Received', confirmed: 'Confirmed', preparing: 'Being Prepared', ready: 'Ready for Pickup', delivered: 'Delivered / Collected' };
const STATUS_ICONS = { pending: '📋', confirmed: '✅', preparing: '👨‍🍳', ready: '🎉', delivered: '🏠' };

export default function OrderTracking() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetch = () => {
      axios.get(`${API}/orders/track/${id}`)
        .then(res => { setOrder(res.data); setLoading(false); })
        .catch(() => { setError('Order not found'); setLoading(false); });
    };
    fetch();
    const interval = setInterval(fetch, 15000); // Poll every 15s
    return () => clearInterval(interval);
  }, [id]);

  if (loading) return (
    <div style={{ minHeight: '100vh', paddingTop: '5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '3rem', animation: 'spin 1s linear infinite', display: 'inline-block' }}>🌭</div>
        <p style={{ color: '#888', marginTop: '1rem' }}>Loading your order...</p>
        <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
      </div>
    </div>
  );

  if (error) return (
    <div style={{ minHeight: '100vh', paddingTop: '5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ fontSize: '3rem' }}>😕</div>
      <h2 style={{ fontFamily: 'Bebas Neue', fontSize: '2.5rem', color: '#F0EDE8' }}>Order Not Found</h2>
      <Link to="/" className="btn-primary">Go Home</Link>
    </div>
  );

  const currentStep = STATUS_STEPS.indexOf(order.status);

  return (
    <div style={{ minHeight: '100vh', paddingTop: '5rem', paddingBottom: '4rem' }}>
      <div style={{ maxWidth: 700, margin: '0 auto', padding: '2rem 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <span style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#E8272A', fontSize: '0.85rem' }}>Order #{order._id.slice(-6).toUpperCase()}</span>
          <h1 style={{ fontFamily: 'Bebas Neue, cursive', fontSize: 'clamp(2.5rem, 6vw, 4rem)', color: '#F0EDE8', marginTop: '0.25rem' }}>Track Your Order</h1>
          <p style={{ color: '#888', fontSize: '0.9rem' }}>Auto-refreshes every 15 seconds</p>
        </div>

        {/* Status Steps */}
        <div style={{ background: '#141414', border: '1px solid #2A2A2A', borderRadius: 12, padding: '2rem', marginBottom: '1.5rem' }}>
          {STATUS_STEPS.map((step, i) => {
            const done = i < currentStep;
            const active = i === currentStep;
            const cancelled = order.status === 'cancelled';
            return (
              <div key={step} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: i < STATUS_STEPS.length - 1 ? '0' : '0' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem',
                    background: cancelled ? '#1E1E1E' : done ? '#22c55e' : active ? '#E8272A' : '#1E1E1E',
                    border: `2px solid ${cancelled ? '#2A2A2A' : done ? '#22c55e' : active ? '#E8272A' : '#2A2A2A'}`,
                    transition: 'all 0.3s',
                    boxShadow: active ? '0 0 16px rgba(232,39,42,0.4)' : 'none',
                  }}>
                    {done ? '✓' : STATUS_ICONS[step]}
                  </div>
                  {i < STATUS_STEPS.length - 1 && (
                    <div style={{ width: 2, height: 30, background: done ? '#22c55e' : '#2A2A2A', margin: '4px 0', transition: 'background 0.3s' }} />
                  )}
                </div>
                <div style={{ paddingBottom: i < STATUS_STEPS.length - 1 ? '28px' : 0 }}>
                  <p style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '1rem', letterSpacing: '0.04em', color: active ? '#F5C518' : done ? '#22c55e' : '#555' }}>
                    {STATUS_LABELS[step]}
                  </p>
                  {active && <p style={{ color: '#888', fontSize: '0.82rem', marginTop: '0.2rem' }}>Current status</p>}
                </div>
              </div>
            );
          })}
          {order.status === 'cancelled' && (
            <div style={{ background: '#2A0A0A', border: '1px solid #E8272A', borderRadius: 8, padding: '0.75rem 1rem', marginTop: '1rem' }}>
              <p style={{ color: '#E8272A', fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '0.9rem' }}>⚠️ This order has been cancelled</p>
            </div>
          )}
        </div>

        {/* Order Details */}
        <div style={{ background: '#141414', border: '1px solid #2A2A2A', borderRadius: 12, padding: '1.5rem', marginBottom: '1.5rem' }}>
          <h3 style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '1rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#888', marginBottom: '1.25rem' }}>Order Details</h3>
          <div style={{ display: 'grid', gap: '0.6rem', marginBottom: '1.25rem' }}>
            {order.items.map((item, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#C0BDB8', fontSize: '0.95rem' }}>{item.name} × {item.quantity}</span>
                <span style={{ color: '#F5C518', fontFamily: 'Barlow Condensed', fontWeight: 700 }}>£{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div style={{ borderTop: '1px solid #2A2A2A', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#888' }}>Total</span>
            <span style={{ fontFamily: 'Bebas Neue, cursive', fontSize: '1.6rem', color: '#F5C518' }}>£{order.total.toFixed(2)}</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link to="/menu" className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>Order Again 🍔</Link>
          <a href="tel:07787310384" style={{ flex: 1, justifyContent: 'center', background: '#1E1E1E', color: '#F0EDE8', border: '1px solid #2A2A2A', borderRadius: 6, padding: '0.75rem', fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '1rem', textAlign: 'center', letterSpacing: '0.05em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '0.4rem', textDecoration: 'none' }}>
            📞 Call AJ
          </a>
        </div>
      </div>
    </div>
  );
}
