import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

export default function MenuCard({ item }) {
  const { addToCart, cart } = useCart();
  const [adding, setAdding] = useState(false);
  const inCart = cart.find(c => c._id === item._id);

  const handleAdd = () => {
    setAdding(true);
    addToCart(item);
    toast.success(`${item.name} added to cart!`);
    setTimeout(() => setAdding(false), 600);
  };

  return (
    <div style={{
      background: '#141414',
      border: '1px solid #2A2A2A',
      borderRadius: 12,
      overflow: 'hidden',
      transition: 'all 0.25s ease',
      display: 'flex',
      flexDirection: 'column',
    }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = '#E8272A'; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(232,39,42,0.12)'; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = '#2A2A2A'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>

      {/* Emoji header */}
      <div style={{ background: '#1E1E1E', padding: '1.5rem', textAlign: 'center', fontSize: '3rem', position: 'relative' }}>
        {item.image}
        {item.popular && (
          <span style={{ position: 'absolute', top: 10, right: 10, background: '#E8272A', color: 'white', fontSize: '0.65rem', fontWeight: 800, padding: '2px 8px', borderRadius: 99, fontFamily: 'Barlow Condensed', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            🔥 Popular
          </span>
        )}
        {!item.available && (
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: '#888', fontFamily: 'Barlow Condensed', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', fontSize: '0.85rem' }}>Unavailable</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div style={{ padding: '1.2rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
          <h3 style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '1.15rem', letterSpacing: '0.02em', color: '#F0EDE8' }}>{item.name}</h3>
          <span style={{ fontFamily: 'Bebas Neue, cursive', fontSize: '1.3rem', color: '#F5C518', whiteSpace: 'nowrap' }}>£{item.price.toFixed(2)}</span>
        </div>
        <p style={{ color: '#888', fontSize: '0.85rem', lineHeight: 1.6, flex: 1 }}>{item.description}</p>
        <span style={{ fontSize: '0.7rem', color: '#555', fontFamily: 'Barlow Condensed', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{item.category}</span>

        <button onClick={handleAdd} disabled={!item.available || adding}
          style={{
            marginTop: '0.75rem',
            background: adding ? '#B91C1F' : '#E8272A',
            color: 'white',
            padding: '0.65rem',
            borderRadius: 8,
            fontFamily: 'Barlow Condensed, sans-serif',
            fontWeight: 700,
            fontSize: '0.95rem',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            transition: 'all 0.2s',
            opacity: !item.available ? 0.4 : 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.4rem',
          }}>
          {adding ? '✓ Added!' : inCart ? `Add More (${inCart.quantity} in cart)` : '+ Add to Cart'}
        </button>
      </div>
    </div>
  );
}
