import React, { useEffect, useState } from 'react';
import axios from 'axios';
import MenuCard from '../components/MenuCard';

const API = process.env.REACT_APP_API_URL || 'http://localhost:10000/api';

export default function Menu() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    axios.get(`${API}/menu`).then(res => { setItems(res.data); setLoading(false); });
  }, []);

  const categories = ['All', ...new Set(items.map(i => i.category))];
  const filtered = activeCategory === 'All' ? items : items.filter(i => i.category === activeCategory);

  return (
    <div style={{ minHeight: '100vh', paddingTop: '5rem', paddingBottom: '4rem' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(180deg, #1A0505 0%, #0A0A0A 100%)', padding: '3rem 1.5rem 2rem', textAlign: 'center', borderBottom: '1px solid #1E1E1E' }}>
        <span style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#E8272A', fontSize: '0.85rem' }}>AJ's Food Bar Van</span>
        <h1 style={{ fontFamily: 'Bebas Neue, cursive', fontSize: 'clamp(3rem, 8vw, 5rem)', color: '#F0EDE8', marginTop: '0.25rem' }}>Our Menu</h1>
        <p style={{ color: '#888', fontSize: '0.95rem' }}>Fresh, hot and ready — from £1.00</p>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '2rem 1.5rem' }}>
        {/* Category Filters */}
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              style={{
                padding: '0.5rem 1.25rem',
                borderRadius: 99,
                fontFamily: 'Barlow Condensed, sans-serif',
                fontWeight: 700,
                fontSize: '0.9rem',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                transition: 'all 0.2s',
                background: activeCategory === cat ? '#E8272A' : '#1E1E1E',
                color: activeCategory === cat ? 'white' : '#888',
                border: `1px solid ${activeCategory === cat ? '#E8272A' : '#2A2A2A'}`,
              }}>
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '5rem 0' }}>
            <div style={{ fontSize: '2.5rem', animation: 'spin 1s linear infinite', display: 'inline-block' }}>🌭</div>
            <p style={{ color: '#888', marginTop: '1rem', fontFamily: 'Barlow Condensed', letterSpacing: '0.1em', textTransform: 'uppercase', fontSize: '0.85rem' }}>Loading menu...</p>
            <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: '1.5rem' }}>
            {filtered.map(item => <MenuCard key={item._id} item={item} />)}
          </div>
        )}
      </div>
    </div>
  );
}
