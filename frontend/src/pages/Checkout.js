import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const API = process.env.REACT_APP_API_URL || 'http://localhost:10000/api';

export default function Checkout() {
  const { cart, total, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [type, setType] = useState('pickup');
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    notes: '',
  });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.phone) return toast.error('Please fill in all required fields');
    if (type === 'delivery' && !form.address) return toast.error('Please enter a delivery address');
    if (cart.length === 0) return toast.error('Your cart is empty');

    setLoading(true);
    try {
      const orderData = {
        customer: { name: form.name, email: form.email, phone: form.phone, address: form.address },
        items: cart.map(i => ({ menuItem: i._id, name: i.name, price: i.price, quantity: i.quantity })),
        total, type, notes: form.notes,
        ...(user && { userId: user.id }),
      };
      const res = await axios.post(`${API}/orders`, orderData);
      clearCart();
      toast.success('Order placed! 🎉');
      navigate(`/track/${res.data._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', paddingTop: '5rem', paddingBottom: '4rem' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '2rem 1.5rem' }}>
        <h1 style={{ fontFamily: 'Bebas Neue, cursive', fontSize: '3.5rem', color: '#F0EDE8', marginBottom: '2rem' }}>Checkout</h1>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
          {/* Order Type */}
          <div style={{ background: '#141414', border: '1px solid #2A2A2A', borderRadius: 10, padding: '1.5rem' }}>
            <h3 style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '1rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '1rem', color: '#888' }}>Order Type</h3>
            <div style={{ display: 'flex', gap: '1rem' }}>
              {['pickup', 'delivery'].map(t => (
                <button key={t} onClick={() => setType(t)}
                  style={{
                    flex: 1, padding: '1rem', borderRadius: 8, fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '1rem', letterSpacing: '0.06em', textTransform: 'uppercase',
                    background: type === t ? '#E8272A' : '#1E1E1E',
                    color: type === t ? 'white' : '#888',
                    border: `2px solid ${type === t ? '#E8272A' : '#2A2A2A'}`,
                    transition: 'all 0.2s',
                  }}>
                  {t === 'pickup' ? '🏃 Pickup' : '🚗 Delivery'}
                </button>
              ))}
            </div>
          </div>

          {/* Customer Info */}
          <div style={{ background: '#141414', border: '1px solid #2A2A2A', borderRadius: 10, padding: '1.5rem' }}>
            <h3 style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '1rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '1.25rem', color: '#888' }}>Your Details</h3>
            <div style={{ display: 'grid', gap: '1rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: '#888', marginBottom: '0.4rem', fontFamily: 'Barlow Condensed', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Name *</label>
                  <input name="name" value={form.name} onChange={handleChange} placeholder="Your full name" />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: '#888', marginBottom: '0.4rem', fontFamily: 'Barlow Condensed', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Phone *</label>
                  <input name="phone" value={form.phone} onChange={handleChange} placeholder="07xxx xxxxxx" />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: '#888', marginBottom: '0.4rem', fontFamily: 'Barlow Condensed', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Email *</label>
                <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com" />
              </div>
              {type === 'delivery' && (
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: '#888', marginBottom: '0.4rem', fontFamily: 'Barlow Condensed', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Delivery Address *</label>
                  <input name="address" value={form.address} onChange={handleChange} placeholder="Full delivery address" />
                </div>
              )}
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: '#888', marginBottom: '0.4rem', fontFamily: 'Barlow Condensed', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Special Notes</label>
                <textarea name="notes" value={form.notes} onChange={handleChange} placeholder="Any allergies or special requests?" rows={3} style={{ resize: 'vertical' }} />
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div style={{ background: '#141414', border: '1px solid #2A2A2A', borderRadius: 10, padding: '1.5rem' }}>
            <h3 style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '1rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '1.25rem', color: '#888' }}>Order Summary</h3>
            <div style={{ display: 'grid', gap: '0.75rem', marginBottom: '1.5rem' }}>
              {cart.map(item => (
                <div key={item._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: '#C0BDB8', fontSize: '0.95rem' }}>{item.image} {item.name} × {item.quantity}</span>
                  <span style={{ color: '#F5C518', fontFamily: 'Barlow Condensed', fontWeight: 700 }}>£{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div style={{ borderTop: '1px solid #2A2A2A', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <span style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#888' }}>Total</span>
              <span style={{ fontFamily: 'Bebas Neue, cursive', fontSize: '2rem', color: '#F5C518' }}>£{total.toFixed(2)}</span>
            </div>
            <button onClick={handleSubmit} disabled={loading} className="btn-yellow"
              style={{ width: '100%', justifyContent: 'center', fontSize: '1.05rem', padding: '1rem', opacity: loading ? 0.7 : 1 }}>
              {loading ? 'Placing Order...' : `Place Order — £${total.toFixed(2)} 🍔`}
            </button>
            <p style={{ color: '#555', fontSize: '0.8rem', textAlign: 'center', marginTop: '0.75rem' }}>Payment on {type === 'pickup' ? 'pickup' : 'delivery'} • Cash only</p>
          </div>
        </div>
      </div>
    </div>
  );
}
