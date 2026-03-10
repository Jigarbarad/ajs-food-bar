import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.password) return toast.error('Please fill all required fields');
    if (form.password !== form.confirm) return toast.error('Passwords do not match');
    if (form.password.length < 6) return toast.error('Password must be at least 6 characters');
    setLoading(true);
    try {
      await register(form.name, form.email, form.password, form.phone);
      toast.success('Account created!');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '5rem 1.5rem', background: 'radial-gradient(ellipse at 50% 30%, #1A0505 0%, #0A0A0A 70%)' }}>
      <div style={{ width: '100%', maxWidth: 440 }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{ fontSize: '3rem', marginBottom: '0.75rem' }}>🍔</div>
          <h1 style={{ fontFamily: 'Bebas Neue, cursive', fontSize: '3rem', color: '#F0EDE8' }}>Create Account</h1>
          <p style={{ color: '#888', fontSize: '0.9rem' }}>Join AJ's Food Bar community</p>
        </div>

        <div style={{ background: '#141414', border: '1px solid #2A2A2A', borderRadius: 12, padding: '2rem' }}>
          <div style={{ display: 'grid', gap: '1.1rem', marginBottom: '1.5rem' }}>
            {[
              { key: 'name', label: 'Full Name *', type: 'text', placeholder: 'John Smith' },
              { key: 'email', label: 'Email *', type: 'email', placeholder: 'your@email.com' },
              { key: 'phone', label: 'Phone', type: 'tel', placeholder: '07xxx xxxxxx' },
              { key: 'password', label: 'Password *', type: 'password', placeholder: 'Min. 6 characters' },
              { key: 'confirm', label: 'Confirm Password *', type: 'password', placeholder: 'Repeat password' },
            ].map(({ key, label, type, placeholder }) => (
              <div key={key}>
                <label style={{ display: 'block', fontSize: '0.8rem', color: '#888', marginBottom: '0.4rem', fontFamily: 'Barlow Condensed', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{label}</label>
                <input type={type} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} placeholder={placeholder} />
              </div>
            ))}
          </div>

          <button onClick={handleSubmit} disabled={loading} className="btn-yellow"
            style={{ width: '100%', justifyContent: 'center', fontSize: '1rem', padding: '0.9rem', opacity: loading ? 0.7 : 1 }}>
            {loading ? 'Creating Account...' : 'Create Account →'}
          </button>

          <div style={{ textAlign: 'center', marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid #2A2A2A' }}>
            <p style={{ color: '#888', fontSize: '0.9rem' }}>Already have an account?{' '}
              <Link to="/login" style={{ color: '#F5C518', fontWeight: 600 }}>Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
