import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function AdminLayout({ children }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = () => { logout(); navigate('/'); };

  const links = [
    { to: '/admin', label: 'Dashboard', icon: '📊' },
    { to: '/admin/orders', label: 'Orders', icon: '📋' },
    { to: '/admin/menu', label: 'Menu Items', icon: '🍔' },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#0A0A0A' }}>
      {/* Sidebar */}
      <aside style={{ width: collapsed ? 64 : 220, background: '#0D0D0D', borderRight: '1px solid #1E1E1E', display: 'flex', flexDirection: 'column', transition: 'width 0.3s', flexShrink: 0 }}>
        <div style={{ padding: collapsed ? '1.25rem 0.75rem' : '1.25rem 1.25rem', borderBottom: '1px solid #1E1E1E', display: 'flex', alignItems: 'center', gap: '0.75rem', overflow: 'hidden' }}>
          <span style={{ fontSize: '1.4rem', flexShrink: 0 }}>🌭</span>
          {!collapsed && <div style={{ overflow: 'hidden' }}>
            <div style={{ fontFamily: 'Bebas Neue, cursive', fontSize: '1.1rem', color: '#F5C518', letterSpacing: '0.04em', whiteSpace: 'nowrap' }}>AJ's Admin</div>
            <div style={{ fontSize: '0.65rem', color: '#555', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Control Panel</div>
          </div>}
          <button onClick={() => setCollapsed(!collapsed)} style={{ marginLeft: 'auto', background: 'none', color: '#555', fontSize: '0.85rem', padding: '0.2rem', flexShrink: 0 }}>
            {collapsed ? '→' : '←'}
          </button>
        </div>

        <nav style={{ flex: 1, padding: '1rem 0' }}>
          {links.map(({ to, label, icon }) => {
            const active = location.pathname === to;
            return (
              <Link key={to} to={to} title={collapsed ? label : undefined}
                style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: collapsed ? '0.75rem' : '0.75rem 1.25rem', color: active ? '#F5C518' : '#888', background: active ? '#1A1A0A' : 'transparent', borderLeft: `3px solid ${active ? '#F5C518' : 'transparent'}`, transition: 'all 0.2s', fontSize: '0.9rem', overflow: 'hidden', whiteSpace: 'nowrap' }}
                onMouseEnter={e => { if (!active) e.currentTarget.style.color = '#F0EDE8'; }}
                onMouseLeave={e => { if (!active) e.currentTarget.style.color = '#888'; }}>
                <span style={{ fontSize: '1.1rem', flexShrink: 0 }}>{icon}</span>
                {!collapsed && <span style={{ fontFamily: 'Barlow Condensed', fontWeight: 600, letterSpacing: '0.04em' }}>{label}</span>}
              </Link>
            );
          })}
        </nav>

        <div style={{ padding: collapsed ? '1rem 0.75rem' : '1rem 1.25rem', borderTop: '1px solid #1E1E1E' }}>
          {!collapsed && <p style={{ color: '#555', fontSize: '0.75rem', marginBottom: '0.5rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user?.name}</p>}
          <button onClick={handleLogout}
            style={{ width: '100%', background: '#1E1E1E', color: '#888', padding: collapsed ? '0.5rem' : '0.5rem 0.75rem', borderRadius: 6, fontFamily: 'Barlow Condensed', fontWeight: 600, fontSize: '0.85rem', border: '1px solid #2A2A2A', transition: 'all 0.2s', display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'flex-start', gap: '0.4rem' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#E8272A'; e.currentTarget.style.color = '#E8272A'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#2A2A2A'; e.currentTarget.style.color = '#888'; }}>
            <span>🚪</span>{!collapsed && 'Logout'}
          </button>
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, overflow: 'auto', padding: '2rem' }}>
        {children}
      </main>
    </div>
  );
}
