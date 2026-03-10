import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import MenuCard from '../components/MenuCard';

const API = process.env.REACT_APP_API_URL || 'http://localhost:10000/api';

const REVIEWS = [
  { text: "Legendary food truck in the heart of Leicester", author: "James T.", stars: 5 },
  { text: "Best burgers, chips, nuggets and kebabs in town", author: "Priya M.", stars: 5 },
  { text: "AJ himself is a Leicester legend", author: "Dan K.", stars: 5 },
  { text: "Fresh food without hurting your wallet", author: "Sarah L.", stars: 5 },
];

export default function Home() {
  const [popularItems, setPopularItems] = useState([]);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    setAnimated(true);
    axios.get(`${API}/menu`).then(res => setPopularItems(res.data.filter(i => i.popular).slice(0, 3)));
  }, []);

  const isOpen = () => {
    const h = new Date().getHours(), m = new Date().getMinutes();
    return h > 17 || (h === 17 && m >= 30);
  };

  return (
    <div>
      {/* HERO */}
      <section style={{
        minHeight: '100vh',
        background: 'radial-gradient(ellipse at 60% 40%, #2A0A0A 0%, #0A0A0A 60%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '8rem 1.5rem 4rem',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Background pattern */}
        <div style={{ position: 'absolute', inset: 0, opacity: 0.04, backgroundImage: 'repeating-linear-gradient(45deg, #F5C518 0, #F5C518 1px, transparent 0, transparent 50%)', backgroundSize: '20px 20px' }} />

        <div style={{ position: 'relative', zIndex: 1, opacity: animated ? 1 : 0, transform: animated ? 'none' : 'translateY(30px)', transition: 'all 0.8s ease' }}>
          {/* Open badge */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: '#141414', border: `1px solid ${isOpen() ? '#22c55e' : '#ef4444'}`, borderRadius: 99, padding: '0.35rem 1rem', marginBottom: '2rem' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: isOpen() ? '#22c55e' : '#ef4444', display: 'inline-block' }} />
            <span style={{ fontSize: '0.8rem', fontFamily: 'Barlow Condensed', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: isOpen() ? '#22c55e' : '#ef4444' }}>
              {isOpen() ? 'Open Now — Come Get Fed' : 'Opens at 5:30 PM'}
            </span>
          </div>

          <h1 style={{ fontFamily: 'Bebas Neue, cursive', fontSize: 'clamp(4rem, 12vw, 8rem)', letterSpacing: '0.03em', lineHeight: 0.9, marginBottom: '1rem' }}>
            <span style={{ color: '#F5C518' }}>AJ's</span><br />
            <span style={{ color: '#F0EDE8' }}>Food Bar</span><br />
            <span style={{ color: '#E8272A' }}>Van</span>
          </h1>

          <p style={{ fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', color: '#888', maxWidth: 520, margin: '0 auto 0.75rem', lineHeight: 1.7 }}>
            Burgers · Kebabs · Hot Dogs · Chips<br />
            <span style={{ color: '#F5C518' }}>Leicester's favourite street food</span> — De Montfort St, LE1
          </p>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.3rem', marginBottom: '2.5rem' }}>
            {[...Array(5)].map((_, i) => <span key={i} style={{ color: '#F5C518' }}>★</span>)}
            <span style={{ color: '#888', fontSize: '0.9rem', marginLeft: '0.4rem' }}>5.0 · 469 reviews</span>
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/menu" className="btn-yellow" style={{ fontSize: '1.1rem', padding: '0.9rem 2.5rem' }}>
              🍔 Order Now
            </Link>
            <a href="tel:07787310384" className="btn-primary" style={{ fontSize: '1.1rem', padding: '0.9rem 2.5rem' }}>
              📞 Call Us
            </a>
          </div>
        </div>

        {/* Floating food emojis */}
        {['🌭', '🍔', '🍟', '🥙', '🍗', '🧀'].map((e, i) => (
          <span key={i} style={{
            position: 'absolute', fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', opacity: 0.08,
            top: `${15 + (i * 13) % 70}%`, left: `${5 + (i * 17) % 90}%`,
            animation: `float${i % 3} ${4 + i}s ease-in-out infinite`,
            pointerEvents: 'none',
          }}>{e}</span>
        ))}
        <style>{`
          @keyframes float0 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-15px)} }
          @keyframes float1 { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-12px) rotate(5deg)} }
          @keyframes float2 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-18px)} }
        `}</style>
      </section>

      {/* POPULAR ITEMS */}
      {popularItems.length > 0 && (
        <section style={{ padding: '5rem 1.5rem', background: '#0A0A0A' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <span style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#E8272A', fontSize: '0.85rem' }}>Fan Favourites</span>
              <h2 style={{ fontFamily: 'Bebas Neue, cursive', fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: '#F0EDE8', marginTop: '0.25rem' }}>Most Popular</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
              {popularItems.map(item => <MenuCard key={item._id} item={item} />)}
            </div>
            <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
              <Link to="/menu" className="btn-primary">View Full Menu →</Link>
            </div>
          </div>
        </section>
      )}

      {/* INFO STRIP */}
      <section style={{ background: '#E8272A', padding: '2.5rem 1.5rem' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', textAlign: 'center' }}>
          {[
            { icon: '📍', label: 'Location', val: 'De Montfort St, Leicester LE1 7LW' },
            { icon: '🕐', label: 'Hours', val: 'Opens 5:30 PM Daily' },
            { icon: '📞', label: 'Phone', val: '07787 310384', href: 'tel:07787310384' },
            { icon: '💷', label: 'Price Range', val: '£1 – £10' },
          ].map(({ icon, label, val, href }) => (
            <div key={label}>
              <div style={{ fontSize: '1.8rem', marginBottom: '0.25rem' }}>{icon}</div>
              <div style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', fontSize: '0.75rem', color: 'rgba(255,255,255,0.7)', marginBottom: '0.25rem' }}>{label}</div>
              {href ? <a href={href} style={{ color: 'white', fontWeight: 600, fontSize: '0.95rem' }}>{val}</a>
                : <p style={{ color: 'white', fontWeight: 600, fontSize: '0.95rem' }}>{val}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* REVIEWS */}
      <section style={{ padding: '5rem 1.5rem', background: '#0D0D0D' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#F5C518', fontSize: '0.85rem' }}>What People Say</span>
            <h2 style={{ fontFamily: 'Bebas Neue, cursive', fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: '#F0EDE8', marginTop: '0.25rem' }}>Reviews</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.25rem' }}>
            {REVIEWS.map((r, i) => (
              <div key={i} style={{ background: '#141414', border: '1px solid #2A2A2A', borderRadius: 12, padding: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '3px', marginBottom: '0.75rem' }}>
                  {[...Array(r.stars)].map((_, j) => <span key={j} style={{ color: '#F5C518' }}>★</span>)}
                </div>
                <p style={{ color: '#C0BDB8', fontStyle: 'italic', lineHeight: 1.7, marginBottom: '1rem', fontSize: '0.95rem' }}>"{r.text}"</p>
                <p style={{ color: '#555', fontSize: '0.85rem', fontFamily: 'Barlow Condensed', letterSpacing: '0.05em' }}>— {r.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MAP */}
      <section style={{ padding: '0 1.5rem 5rem', background: '#0D0D0D' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h2 style={{ fontFamily: 'Bebas Neue, cursive', fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#F0EDE8' }}>Find Us in Leicester</h2>
            <p style={{ color: '#888', fontSize: '0.95rem' }}>De Montfort St, Leicester LE1 7LW</p>
          </div>
          <div style={{ borderRadius: 12, overflow: 'hidden', border: '1px solid #2A2A2A', height: 350 }}>
            <iframe
              title="AJ's Food Bar Van Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2419.0!2d-1.1350!3d52.6326!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sDe+Montfort+St%2C+Leicester+LE1+7LW!5e0!3m2!1sen!2suk!4v1"
              width="100%" height="100%" style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
              allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: '#141414', borderTop: '1px solid #2A2A2A', borderBottom: '1px solid #2A2A2A', padding: '4rem 1.5rem', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'Bebas Neue, cursive', fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', color: '#F0EDE8', marginBottom: '1rem' }}>
          Hungry? <span style={{ color: '#E8272A' }}>We've Got You.</span>
        </h2>
        <p style={{ color: '#888', marginBottom: '2rem', fontSize: '1rem' }}>Order online or call ahead — pickup or delivery available.</p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/menu" className="btn-yellow" style={{ fontSize: '1.05rem' }}>Order Now 🍔</Link>
          <a href="tel:07787310384" className="btn-primary" style={{ fontSize: '1.05rem' }}>Call 07787 310384</a>
        </div>
      </section>
    </div>
  );
}
