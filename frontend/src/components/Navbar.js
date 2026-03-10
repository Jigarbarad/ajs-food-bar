import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => setMenuOpen(false), [location]);

  // Check open status (5:30 PM onwards)
  const isOpen = () => {
    const now = new Date();
    const hours = now.getHours();
    const mins = now.getMinutes();
    return hours > 17 || (hours === 17 && mins >= 30);
  };

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? 'rgba(10,10,10,0.97)' : 'transparent',
      borderBottom: scrolled ? '1px solid #2A2A2A' : '1px solid transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      transition: 'all 0.3s ease',
      padding: '0 1.5rem',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', textDecoration: 'none' }}>
          <span style={{ fontSize: '1.8rem' }}>🌭</span>
          <div>
            <div style={{ fontFamily: 'Bebas Neue, cursive', fontSize: '1.5rem', letterSpacing: '0.06em', color: '#F5C518', lineHeight: 1 }}>AJ's Food Bar</div>
            <div style={{ fontSize: '0.65rem', color: '#888', letterSpacing: '0.12em', textTransform: 'uppercase', lineHeight: 1 }}>Leicester's Legend</div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }} className="desktop-nav">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: isOpen() ? '#22c55e' : '#ef4444', display: 'inline-block', animation: isOpen() ? 'pulse-red 2s infinite' : 'none' }} />
            <span style={{ fontSize: '0.8rem', color: isOpen() ? '#22c55e' : '#ef4444', fontWeight: 600 }}>{isOpen() ? 'Open Now' : 'Opens 5:30 PM'}</span>
          </div>
          <NavLink to="/menu">Menu</NavLink>
          {user && <NavLink to="/my-orders">My Orders</NavLink>}
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ fontSize: '0.9rem', color: '#888' }}>Hi, {user.name.split(' ')[0]}</span>
              <button onClick={logout} style={{ background: 'none', color: '#888', fontSize: '0.85rem', padding: '0.4rem 0.8rem', border: '1px solid #2A2A2A', borderRadius: 6, transition: 'all 0.2s' }}
                onMouseEnter={e => e.target.style.borderColor = '#E8272A'}
                onMouseLeave={e => e.target.style.borderColor = '#2A2A2A'}>Logout</button>
            </div>
          ) : (
            <Link to="/login" style={{ fontSize: '0.9rem', color: '#F0EDE8', padding: '0.4rem 0.9rem', border: '1px solid #2A2A2A', borderRadius: 6, transition: 'all 0.2s' }}
              onMouseEnter={e => e.target.style.borderColor = '#E8272A'}
              onMouseLeave={e => e.target.style.borderColor = '#2A2A2A'}>Login</Link>
          )}
          <Link to="/cart" style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#E8272A', color: 'white', padding: '0.5rem 1rem', borderRadius: 6, fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '0.95rem', letterSpacing: '0.05em', textTransform: 'uppercase', transition: 'background 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.background = '#B91C1F'}
            onMouseLeave={e => e.currentTarget.style.background = '#E8272A'}>
            🛒 Cart
            {count > 0 && <span style={{ background: '#F5C518', color: '#0A0A0A', fontSize: '0.7rem', fontWeight: 800, minWidth: 18, height: 18, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px' }}>{count}</span>}
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setMenuOpen(!menuOpen)} style={{ display: 'none', background: 'none', color: '#F0EDE8', fontSize: '1.5rem', padding: '0.25rem' }} className="mobile-menu-btn">
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ background: '#0A0A0A', borderTop: '1px solid #2A2A2A', padding: '1rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Link to="/menu" style={{ color: '#F0EDE8', fontFamily: 'Barlow Condensed', fontWeight: 600, fontSize: '1.1rem' }}>Menu</Link>
          {user && <Link to="/my-orders" style={{ color: '#F0EDE8', fontFamily: 'Barlow Condensed', fontWeight: 600, fontSize: '1.1rem' }}>My Orders</Link>}
          <Link to="/cart" style={{ color: '#F5C518', fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '1.1rem' }}>Cart ({count})</Link>
          {user ? (
            <button onClick={logout} style={{ background: 'none', color: '#888', textAlign: 'left', padding: 0, fontFamily: 'Barlow', fontSize: '0.95rem' }}>Logout ({user.name})</button>
          ) : (
            <Link to="/login" style={{ color: '#F0EDE8', fontFamily: 'Barlow Condensed', fontWeight: 600, fontSize: '1.1rem' }}>Login / Register</Link>
          )}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </nav>
  );
}

function NavLink({ to, children }) {
  return (
    <Link to={to} style={{ color: '#F0EDE8', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600, fontSize: '1rem', letterSpacing: '0.06em', textTransform: 'uppercase', transition: 'color 0.2s', position: 'relative' }}
      onMouseEnter={e => e.target.style.color = '#F5C518'}
      onMouseLeave={e => e.target.style.color = '#F0EDE8'}>
      {children}
    </Link>
  );
}
