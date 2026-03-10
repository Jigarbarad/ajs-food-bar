import React, { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import AdminLayout from './AdminLayout';
import { useAuth } from '../../context/AuthContext';

const API = process.env.REACT_APP_API_URL || 'http://localhost:10000/api';
const EMPTY_FORM = { name: '', description: '', price: '', category: '', image: '🍔', available: true, popular: false };
const CATEGORIES = ['Burgers', 'Hot Dogs', 'Kebabs', 'Sides', 'Specials', 'Drinks'];
const EMOJIS = ['🍔', '🌭', '🥙', '🍟', '🍗', '🧀', '🥤', '🍕', '🌮', '🥗'];

export default function AdminMenu() {
  const { getToken } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);

  const headers = { Authorization: `Bearer ${getToken()}` };

  useEffect(() => {
    axios.get(`${API}/menu`).then(res => { setItems(res.data); setLoading(false); });
  }, []);

  const openAdd = () => { setForm(EMPTY_FORM); setEditId(null); setShowForm(true); };
  const openEdit = (item) => { setForm({ name: item.name, description: item.description, price: item.price, category: item.category, image: item.image, available: item.available, popular: item.popular }); setEditId(item._id); setShowForm(true); };

  const handleSave = async () => {
    if (!form.name || !form.description || !form.price || !form.category) return toast.error('Please fill all required fields');
    setSaving(true);
    try {
      const data = { ...form, price: parseFloat(form.price) };
      if (editId) {
        const res = await axios.put(`${API}/menu/${editId}`, data, { headers });
        setItems(prev => prev.map(i => i._id === editId ? res.data : i));
        toast.success('Item updated!');
      } else {
        const res = await axios.post(`${API}/menu`, data, { headers });
        setItems(prev => [...prev, res.data]);
        toast.success('Item added!');
      }
      setShowForm(false);
    } catch {
      toast.error('Failed to save item');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"?`)) return;
    try {
      await axios.delete(`${API}/menu/${id}`, { headers });
      setItems(prev => prev.filter(i => i._id !== id));
      toast.success('Item deleted');
    } catch {
      toast.error('Failed to delete');
    }
  };

  const toggleAvailable = async (item) => {
    try {
      const res = await axios.put(`${API}/menu/${item._id}`, { ...item, available: !item.available }, { headers });
      setItems(prev => prev.map(i => i._id === item._id ? res.data : i));
    } catch { toast.error('Failed to update'); }
  };

  return (
    <AdminLayout>
      <div style={{ maxWidth: 1100 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontFamily: 'Bebas Neue, cursive', fontSize: '2.5rem', color: '#F0EDE8' }}>Menu Items</h1>
          <button onClick={openAdd} className="btn-yellow" style={{ fontSize: '0.9rem', padding: '0.65rem 1.25rem' }}>+ Add Item</button>
        </div>

        {/* Add/Edit Form Modal */}
        {showForm && (
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }} onClick={e => e.target === e.currentTarget && setShowForm(false)}>
            <div style={{ background: '#141414', border: '1px solid #2A2A2A', borderRadius: 12, padding: '2rem', width: '100%', maxWidth: 500, maxHeight: '90vh', overflow: 'auto' }}>
              <h2 style={{ fontFamily: 'Bebas Neue, cursive', fontSize: '2rem', color: '#F0EDE8', marginBottom: '1.5rem' }}>{editId ? 'Edit Item' : 'Add Item'}</h2>
              <div style={{ display: 'grid', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', color: '#888', marginBottom: '0.4rem', fontFamily: 'Barlow Condensed', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Name *</label>
                  <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Item name" />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', color: '#888', marginBottom: '0.4rem', fontFamily: 'Barlow Condensed', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Description *</label>
                  <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Description" rows={3} style={{ resize: 'vertical' }} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', color: '#888', marginBottom: '0.4rem', fontFamily: 'Barlow Condensed', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Price (£) *</label>
                    <input type="number" step="0.50" min="0" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} placeholder="0.00" />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', color: '#888', marginBottom: '0.4rem', fontFamily: 'Barlow Condensed', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Category *</label>
                    <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                      <option value="">Select...</option>
                      {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', color: '#888', marginBottom: '0.5rem', fontFamily: 'Barlow Condensed', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Emoji Icon</label>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {EMOJIS.map(e => (
                      <button key={e} onClick={() => setForm({ ...form, image: e })}
                        style={{ fontSize: '1.5rem', padding: '0.4rem', background: form.image === e ? '#2A2A2A' : 'transparent', border: `2px solid ${form.image === e ? '#F5C518' : 'transparent'}`, borderRadius: 6 }}>{e}</button>
                    ))}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '2rem' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', color: '#C0BDB8', fontSize: '0.9rem' }}>
                    <input type="checkbox" checked={form.available} onChange={e => setForm({ ...form, available: e.target.checked })} style={{ width: 'auto', accentColor: '#22c55e' }} />
                    Available
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', color: '#C0BDB8', fontSize: '0.9rem' }}>
                    <input type="checkbox" checked={form.popular} onChange={e => setForm({ ...form, popular: e.target.checked })} style={{ width: 'auto', accentColor: '#E8272A' }} />
                    Popular 🔥
                  </label>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
                  <button onClick={handleSave} disabled={saving} className="btn-yellow" style={{ flex: 1, justifyContent: 'center', opacity: saving ? 0.7 : 1 }}>
                    {saving ? 'Saving...' : editId ? 'Save Changes' : 'Add Item'}
                  </button>
                  <button onClick={() => setShowForm(false)} style={{ padding: '0.75rem 1.25rem', background: '#1E1E1E', color: '#888', borderRadius: 6, border: '1px solid #2A2A2A', fontFamily: 'Barlow Condensed', fontWeight: 600, fontSize: '0.95rem' }}>Cancel</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Items Grid */}
        {loading ? (
          <div style={{ padding: '4rem', textAlign: 'center', color: '#555' }}>Loading menu...</div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
            {items.map(item => (
              <div key={item._id} style={{ background: '#141414', border: '1px solid #2A2A2A', borderRadius: 10, overflow: 'hidden', opacity: item.available ? 1 : 0.6 }}>
                <div style={{ background: '#1E1E1E', padding: '1.5rem', textAlign: 'center', fontSize: '2.5rem', position: 'relative' }}>
                  {item.image}
                  {!item.available && (
                    <span style={{ position: 'absolute', top: 8, right: 8, background: '#2A2A2A', color: '#888', fontSize: '0.65rem', fontFamily: 'Barlow Condensed', fontWeight: 700, padding: '2px 8px', borderRadius: 99, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Unavailable</span>
                  )}
                  {item.popular && (
                    <span style={{ position: 'absolute', top: 8, left: 8, background: '#E8272A', color: 'white', fontSize: '0.65rem', fontFamily: 'Barlow Condensed', fontWeight: 700, padding: '2px 8px', borderRadius: 99, textTransform: 'uppercase', letterSpacing: '0.05em' }}>🔥 Popular</span>
                  )}
                </div>
                <div style={{ padding: '1.2rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                    <h3 style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '1.1rem' }}>{item.name}</h3>
                    <span style={{ fontFamily: 'Bebas Neue, cursive', fontSize: '1.2rem', color: '#F5C518' }}>£{item.price.toFixed(2)}</span>
                  </div>
                  <p style={{ color: '#888', fontSize: '0.82rem', lineHeight: 1.5, marginBottom: '1rem' }}>{item.description}</p>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button onClick={() => toggleAvailable(item)}
                      style={{ flex: 1, padding: '0.5rem', borderRadius: 6, fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', background: item.available ? '#0A2A0A' : '#2A0A0A', color: item.available ? '#22c55e' : '#E8272A', border: `1px solid ${item.available ? '#22c55e30' : '#E8272A30'}`, transition: 'all 0.2s' }}>
                      {item.available ? 'Available' : 'Unavailable'}
                    </button>
                    <button onClick={() => openEdit(item)}
                      style={{ padding: '0.5rem 0.75rem', borderRadius: 6, background: '#1E1E1E', color: '#888', border: '1px solid #2A2A2A', fontSize: '0.85rem', transition: 'all 0.2s' }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = '#60a5fa'; e.currentTarget.style.color = '#60a5fa'; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = '#2A2A2A'; e.currentTarget.style.color = '#888'; }}>✏️</button>
                    <button onClick={() => handleDelete(item._id, item.name)}
                      style={{ padding: '0.5rem 0.75rem', borderRadius: 6, background: '#1E1E1E', color: '#888', border: '1px solid #2A2A2A', fontSize: '0.85rem', transition: 'all 0.2s' }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = '#E8272A'; e.currentTarget.style.color = '#E8272A'; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = '#2A2A2A'; e.currentTarget.style.color = '#888'; }}>🗑️</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
