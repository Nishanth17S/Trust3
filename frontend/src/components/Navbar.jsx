import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { LogOut, Bell, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

const Navbar = () => {
  const { currentUser, role, logout, notifications } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  const unread = notifications?.filter((n) => !n.read).length || 0;
  const trustScore = currentUser?.trustScore ?? 4.8;
  const initial = currentUser?.name?.charAt(0)?.toUpperCase() || 'U';

  const dashPath =
    role === 'receiver' ? '/receiver' :
    role === 'admin'    ? '/admin'    : '/donor';

  const links = [
    { label: 'Dashboard',     path: dashPath },
    { label: 'Analytics',     path: '/analytics' },
    { label: 'Notifications', path: '/notifications' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    localStorage.removeItem('ts_role');
    localStorage.removeItem('ts_user');
    navigate('/');
  };

  return (
    <nav
      style={{
        position: 'sticky', top: 0, zIndex: 50,
        height: 64,
        background: 'rgba(255,255,255,0.92)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        borderBottom: '1px solid var(--border)',
        transition: 'box-shadow 0.3s ease',
        boxShadow: scrolled ? 'var(--shadow-md)' : 'none',
        display: 'flex', alignItems: 'center',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px', width: '100%', display: 'flex', alignItems: 'center', gap: 32 }}>

        {/* Logo */}
        <button
          onClick={() => navigate(dashPath)}
          style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'none', border: 'none', cursor: 'pointer', flexShrink: 0, padding: 0 }}
        >
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: 'linear-gradient(135deg, #2d6a2d, #3d8b3d)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 2px 8px rgba(45,106,45,0.3)',
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z" fill="white" opacity="0" />
              <path d="M17 8c0 0-1.5 2-5 2S7 8 7 8s0 6 5 8c5-2 5-8 5-8z" fill="white" />
            </svg>
          </div>
          <span style={{ fontSize: '1.3rem', fontWeight: 800, lineHeight: 1 }}>
            <span style={{ color: '#2d6a2d' }}>Trust</span>
            <span style={{ color: '#e07b2a' }}>Serve</span>
          </span>
        </button>

        {/* Nav Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 28, flex: 1, justifyContent: 'center' }}>
          {links.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <button
                key={link.label}
                onClick={() => navigate(link.path)}
                className={`nav-link${isActive ? ' active' : ''}`}
                style={{ position: 'relative' }}
              >
                {link.label}
                {link.label === 'Notifications' && unread > 0 && (
                  <span style={{
                    position: 'absolute', top: -6, right: -14,
                    background: '#e07b2a', color: 'white',
                    fontSize: 10, fontWeight: 700,
                    width: 16, height: 16, borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>{unread}</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>

          {/* Bell */}
          <button
            onClick={() => navigate('/notifications')}
            style={{
              position: 'relative', background: 'none', border: 'none',
              cursor: 'pointer', padding: 6, borderRadius: 8, color: 'var(--text-secondary)',
              transition: 'all 0.15s', display: 'flex', alignItems: 'center',
            }}
            title="Notifications"
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--surface)'; e.currentTarget.style.color = 'var(--primary)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
          >
            <Bell size={18} />
            {unread > 0 && (
              <span style={{
                position: 'absolute', top: 4, right: 4,
                width: 8, height: 8, borderRadius: '50%',
                background: '#e07b2a',
                border: '2px solid white',
              }} />
            )}
          </button>

          {/* Trust Score */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 5,
            background: 'rgba(45,106,45,0.08)',
            border: '1px solid rgba(45,106,45,0.18)',
            borderRadius: 999,
            padding: '5px 12px',
          }}>
            <span style={{ fontSize: 13 }}>⭐</span>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--primary)' }}>{trustScore}</span>
          </div>

          {/* Avatar + Name */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 34, height: 34, borderRadius: '50%',
              background: 'linear-gradient(135deg, #2d6a2d, #3d8b3d)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 2px 8px rgba(45,106,45,0.25)',
              flexShrink: 0,
            }}>
              <span style={{ color: 'white', fontSize: '0.85rem', fontWeight: 700 }}>{initial}</span>
            </div>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', maxWidth: 120, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {currentUser?.name?.split(' ')[0] || 'User'}
            </span>
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            title="Logout"
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              padding: '6px 8px', borderRadius: 8, color: 'var(--text-muted)',
              display: 'flex', alignItems: 'center',
              transition: 'all 0.15s ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(220,38,38,0.06)'; e.currentTarget.style.color = '#dc2626'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = 'var(--text-muted)'; }}
          >
            <LogOut size={17} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
