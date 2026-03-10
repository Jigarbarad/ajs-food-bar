import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ background: '#0A0A0A', borderTop: '1px solid #1E1E1E', padding: '3rem 1.5rem 2rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', marginBottom: '2.5rem' }}>
          <div>
            <div style={{ fontFamily: 'Bebas Neue, cursive', fontSize: '1.8rem', color: '#F5C518', marginBottom: '0.5rem' }}>AJ's Food Bar Van</div>
            <p style={{ color: '#888', fontSize: '0.9rem', lineHeight: 1.7 }}>Leicester's favourite street food van. Burgers, kebabs, hot dogs & more — made fresh, every night.</p>
          </div>
          <div>
            <h4 style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#F0EDE8', marginBottom: '1rem', fontSize: '0.85rem' }}>Quick Links</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {[['/', 'Home'], ['/menu', 'Menu'], ['/cart', 'Cart'], ['/my-orders', 'My Orders']].map(([path, label]) => (
                <Link key={path} to={path} style={{ color: '#888', fontSize: '0.9rem', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = '#F5C518'}
                  onMouseLeave={e => e.target.style.color = '#888'}>{label}</Link>
              ))}
            </div>
          </div>
          <div>
            <h4 style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#F0EDE8', marginBottom: '1rem', fontSize: '0.85rem' }}>Find Us</h4>
            <p style={{ color: '#888', fontSize: '0.9rem', lineHeight: 1.8 }}>
              📍 De Montfort St<br />Leicester LE1 7LW, UK<br />
              🕐 Opens: 5:30 PM daily<br />
              📞 <a href="tel:07787310384" style={{ color: '#F5C518' }}>07787 310384</a>
            </p>
          </div>
          <div>
            <h4 style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#F0EDE8', marginBottom: '1rem', fontSize: '0.85rem' }}>Rating</h4>
            <div style={{ display: 'flex', gap: '3px', marginBottom: '0.5rem' }}>
              {[...Array(5)].map((_, i) => <span key={i} style={{ color: '#F5C518', fontSize: '1.1rem' }}>★</span>)}
            </div>
            <p style={{ color: '#888', fontSize: '0.9rem' }}>5.0 from 469 reviews</p>
            <p style={{ color: '#555', fontSize: '0.8rem', marginTop: '0.5rem' }}>£1 – £10 • Delivery & Takeaway</p>
          </div>
        </div>
        <div style={{ borderTop: '1px solid #1E1E1E', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ color: '#555', fontSize: '0.8rem' }}>© 2024 AJ's Food Bar Van. All rights reserved.</p>
          <Link to="/admin" style={{ color: '#555', fontSize: '0.75rem', transition: 'color 0.2s' }}
            onMouseEnter={e => e.target.style.color = '#888'}
            onMouseLeave={e => e.target.style.color = '#555'}>Admin Login</Link>
        </div>
      </div>
    </footer>
  );
}
