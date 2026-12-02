import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Calendar, User, LogOut, PlusCircle, BarChart3, ShieldCheck, Ticket, Layers } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import NotificationBell from './NotificationBell';

export default function Navbar() {
  const { user, logout, quickSwitchRole } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        {/* Brand */}
        <Link to="/" className="nav-brand">
          <div style={{
            background: 'var(--primary)',
            color: '#fff',
            borderRadius: '10px',
            width: '38px',
            height: '38px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 10px rgba(79, 70, 229, 0.3)'
          }}>
            <Calendar size={22} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span>CampusConnect</span>
            <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)', fontWeight: 500 }}>MAIT Event Hub</span>
          </div>
          <span className="brand-badge">MERN</span>
        </Link>

        {/* Links */}
        <nav className="nav-links">
          <Link to="/events" className={`nav-link ${location.pathname === '/events' ? 'active' : ''}`}>
            Explore Events
          </Link>

          {user && user.role === 'student' && (
            <Link to="/my-tickets" className={`nav-link ${location.pathname === '/my-tickets' ? 'active' : ''}`}>
              <Ticket size={16} /> My Passes
            </Link>
          )}

          {user && user.role === 'club_admin' && (
            <>
              <Link to="/club-dashboard" className={`nav-link ${location.pathname === '/club-dashboard' ? 'active' : ''}`}>
                <Layers size={16} /> Club Portal
              </Link>
              <Link to="/create-event" className={`nav-link ${location.pathname === '/create-event' ? 'active' : ''}`}>
                <PlusCircle size={16} /> Propose Event
              </Link>
            </>
          )}

          {user && user.role === 'faculty' && (
            <Link to="/faculty-dashboard" className={`nav-link ${location.pathname === '/faculty-dashboard' ? 'active' : ''}`}>
              <ShieldCheck size={16} /> Approvals & Analytics
            </Link>
          )}

          <Link to="/project-management" className={`nav-link ${location.pathname === '/project-management' ? 'active' : ''}`}>
            <BarChart3 size={16} /> NPTEL PM Hub
          </Link>
        </nav>

        {/* Right side actions */}
        <div className="nav-actions">
          {/* Quick Demo Role Switcher */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600 }}>Demo Role:</span>
            <select 
              value={user ? (user.role === 'student' ? 'student' : user.role === 'faculty' ? 'faculty' : user.email.includes('acm') ? 'club_admin_acm' : 'club_admin_robo') : ''}
              onChange={(e) => quickSwitchRole(e.target.value)}
              style={{
                fontSize: '0.75rem',
                padding: '4px 8px',
                borderRadius: '6px',
                border: '1px solid var(--border)',
                background: '#f8fafc',
                cursor: 'pointer',
                fontWeight: 600,
                color: 'var(--text-main)'
              }}
            >
              <option value="" disabled>Select Role</option>
              <option value="student">Student (Ansh Rai)</option>
              <option value="club_admin_acm">Club Admin (ACM Lead)</option>
              <option value="club_admin_robo">Club Admin (Robotics)</option>
              <option value="faculty">Faculty (Dr. Neetu Garg)</option>
            </select>
          </div>

          <NotificationBell />

          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ textAlign: 'right', display: 'none', md: 'block' }}>
                <div style={{ fontSize: '0.82rem', fontWeight: 700 }}>{user.name}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'capitalize' }}>
                  {user.role === 'club_admin' ? user.clubName : user.role}
                </div>
              </div>
              <button onClick={handleLogout} className="btn btn-secondary btn-sm" title="Log Out">
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '8px' }}>
              <Link to="/login" className="btn btn-secondary btn-sm">Sign In</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Register</Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

