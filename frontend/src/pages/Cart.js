import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, total, clearCart } = useCart();

  if (cart.length === 0) return (
    <div style={{ minHeight: '100vh', paddingTop: '5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '5rem 1.5rem' }}>
      <div style={{ fontSize: '5rem', marginBottom: '1.5rem', opacity: 0.4 }}>🛒</div>
      <h2 style={{ fontFamily: 'Bebas Neue, cursive', fontSize: '3rem', color: '#F0EDE8', marginBottom: '0.5rem' }}>Your Cart is Empty</h2>
      <p style={{ color: '#888', marginBottom: '2rem' }}>Looks like you haven't added anything yet.</p>
      <Link to="/menu" className="btn-yellow">Browse Menu →</Link>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', paddingTop: '5rem', paddingBottom: '4rem' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '2rem 1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontFamily: 'Bebas Neue, cursive', fontSize: '3.5rem', color: '#F0EDE8' }}>Your Cart</h1>
          <button onClick={clearCart} style={{ background: 'none', color: '#888', fontSize: '0.85rem', padding: '0.4rem 0.8rem', border: '1px solid #2A2A2A', borderRadius: 6 }}>Clear All</button>
        </div>

        <div style={{ display: 'grid', gap: '1rem', marginBottom: '2rem' }}>
          {cart.map(item => (
            <div key={item._id} style={{ background: '#141414', border: '1px solid #2A2A2A', borderRadius: 10, padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
              <span style={{ fontSize: '2.5rem' }}>{item.image}</span>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.2rem' }}>{item.name}</h3>
                <p style={{ color: '#F5C518', fontFamily: 'Bebas Neue, cursive', fontSize: '1.1rem' }}>£{item.price.toFixed(2)} each</p>
              </div>

              {/* Quantity controls */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <button onClick={() => updateQuantity(item._id, item.quantity - 1)}
                  style={{ width: 32, height: 32, borderRadius: '50%', background: '#2A2A2A', color: '#F0EDE8', fontSize: '1.1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.2s' }}
                  onMouseEnter={e => e.target.style.background = '#E8272A'}
                  onMouseLeave={e => e.target.style.background = '#2A2A2A'}>−</button>
                <span style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '1.1rem', minWidth: 24, textAlign: 'center' }}>{item.quantity}</span>
                <button onClick={() => updateQuantity(item._id, item.quantity + 1)}
                  style={{ width: 32, height: 32, borderRadius: '50%', background: '#2A2A2A', color: '#F0EDE8', fontSize: '1.1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.2s' }}
                  onMouseEnter={e => e.target.style.background = '#22c55e'}
                  onMouseLeave={e => e.target.style.background = '#2A2A2A'}>+</button>
              </div>

              <div style={{ textAlign: 'right', minWidth: 70 }}>
                <p style={{ fontFamily: 'Bebas Neue, cursive', fontSize: '1.3rem', color: '#F5C518' }}>£{(item.price * item.quantity).toFixed(2)}</p>
              </div>

              <button onClick={() => removeFromCart(item._id)}
                style={{ color: '#555', background: 'none', fontSize: '1.1rem', padding: '0.25rem', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = '#E8272A'}
                onMouseLeave={e => e.target.style.color = '#555'}>✕</button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div style={{ background: '#141414', border: '1px solid #2A2A2A', borderRadius: 10, padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <span style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '1.1rem', color: '#888', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Order Total</span>
            <span style={{ fontFamily: 'Bebas Neue, cursive', fontSize: '2rem', color: '#F5C518' }}>£{total.toFixed(2)}</span>
          </div>
          <Link to="/checkout" className="btn-yellow" style={{ width: '100%', justifyContent: 'center', fontSize: '1.05rem', padding: '0.9rem' }}>
            Proceed to Checkout →
          </Link>
          <Link to="/menu" style={{ display: 'block', textAlign: 'center', color: '#888', marginTop: '1rem', fontSize: '0.9rem', transition: 'color 0.2s' }}
            onMouseEnter={e => e.target.style.color = '#F0EDE8'}
            onMouseLeave={e => e.target.style.color = '#888'}>← Continue Shopping</Link>
        </div>
      </div>
    </div>
  );
}
