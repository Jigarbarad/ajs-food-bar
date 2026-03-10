import React, { useEffect, useState } from 'react';
import axios from 'axios';
import AdminLayout from './AdminLayout';
import { useAuth } from '../../context/AuthContext';

const API = process.env.REACT_APP_API_URL || 'http://localhost:10000/api';
const STATUS_COLORS = { pending: '#F5C518', confirmed: '#60a5fa', preparing: '#f97316', ready: '#22c55e', delivered: '#888', cancelled: '#E8272A' };

export default function Dashboard() {
  const { getToken } = useAuth();
  const [orders, setOrders] = useState([]);
  const [menuCount, setMenuCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const headers = { Authorization: `Bearer ${getToken()}` };
    Promise.all([
      axios.get(`${API}/orders`, { headers }),
      axios.get(`${API}/menu`),
    ]).then(([ordersRes, menuRes]) => {
      setOrders(ordersRes.data);
      setMenuCount(menuRes.data.length);
      setLoading(false);
    });
  }, []);

  const today = new Date().toDateString();
  const todayOrders = orders.filter(o => new Date(o.createdAt).toDateString() === today);
  const revenue = todayOrders.reduce((sum, o) => sum + o.total, 0);
  const pending = orders.filter(o => o.status === 'pending').length;
  const preparing = orders.filter(o => o.status === 'preparing').length;

  const stats = [
    { label: "Today's Orders", value: todayOrders.length, icon: '📋', color: '#F5C518' },
    { label: "Today's Revenue", value: `£${revenue.toFixed(2)}`, icon: '💷', color: '#22c55e' },
    { label: 'Pending', value: pending, icon: '⏳', color: '#f97316' },
    { label: 'Menu Items', value: menuCount, icon: '🍔', color: '#60a5fa' },
  ];

  return (
    <AdminLayout>
      <div style={{ maxWidth: 1100 }}>
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontFamily: 'Bebas Neue, cursive', fontSize: '2.5rem', color: '#F0EDE8' }}>Dashboard</h1>
          <p style={{ color: '#888', fontSize: '0.9rem' }}>{new Date().toLocaleDateString('en-GB', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
          {stats.map(({ label, value, icon, color }) => (
            <div key={label} style={{ background: '#141414', border: '1px solid #2A2A2A', borderRadius: 10, padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '1.5rem' }}>{icon}</span>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: color, display: 'block', marginTop: '0.2rem' }} />
              </div>
              <p style={{ fontFamily: 'Bebas Neue, cursive', fontSize: '2rem', color, lineHeight: 1 }}>{loading ? '—' : value}</p>
              <p style={{ color: '#888', fontSize: '0.8rem', fontFamily: 'Barlow Condensed', letterSpacing: '0.06em', textTransform: 'uppercase', marginTop: '0.25rem' }}>{label}</p>
            </div>
          ))}
        </div>

        {/* Recent Orders */}
        <div style={{ background: '#141414', border: '1px solid #2A2A2A', borderRadius: 10, overflow: 'hidden' }}>
          <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #2A2A2A', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '1rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#888' }}>Recent Orders</h2>
          </div>
          {loading ? (
            <div style={{ padding: '3rem', textAlign: 'center', color: '#555' }}>Loading...</div>
          ) : orders.length === 0 ? (
            <div style={{ padding: '3rem', textAlign: 'center', color: '#555' }}>No orders yet</div>
          ) : (
            <div style={{ overflow: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #1E1E1E' }}>
                    {['Order ID', 'Customer', 'Items', 'Total', 'Type', 'Status', 'Time'].map(h => (
                      <th key={h} style={{ padding: '0.75rem 1rem', textAlign: 'left', fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#555', whiteSpace: 'nowrap' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {orders.slice(0, 10).map(order => (
                    <tr key={order._id} style={{ borderBottom: '1px solid #1A1A1A' }}>
                      <td style={{ padding: '0.85rem 1rem', fontFamily: 'Barlow Condensed', fontWeight: 600, color: '#F5C518', fontSize: '0.85rem' }}>#{order._id.slice(-6).toUpperCase()}</td>
                      <td style={{ padding: '0.85rem 1rem', color: '#C0BDB8', fontSize: '0.85rem' }}>{order.customer.name}</td>
                      <td style={{ padding: '0.85rem 1rem', color: '#888', fontSize: '0.82rem' }}>{order.items.length} item{order.items.length !== 1 ? 's' : ''}</td>
                      <td style={{ padding: '0.85rem 1rem', fontFamily: 'Barlow Condensed', fontWeight: 700, color: '#F0EDE8' }}>£{order.total.toFixed(2)}</td>
                      <td style={{ padding: '0.85rem 1rem' }}>
                        <span style={{ background: '#1E1E1E', color: '#888', fontSize: '0.72rem', fontFamily: 'Barlow Condensed', fontWeight: 700, padding: '2px 8px', borderRadius: 99, textTransform: 'uppercase', letterSpacing: '0.05em', border: '1px solid #2A2A2A' }}>{order.type}</span>
                      </td>
                      <td style={{ padding: '0.85rem 1rem' }}>
                        <span style={{ color: STATUS_COLORS[order.status], fontSize: '0.72rem', fontFamily: 'Barlow Condensed', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>● {order.status}</span>
                      </td>
                      <td style={{ padding: '0.85rem 1rem', color: '#555', fontSize: '0.8rem', whiteSpace: 'nowrap' }}>{new Date(order.createdAt).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
