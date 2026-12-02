import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Users, Award, ShieldCheck, Sparkles, ArrowRight, CheckCircle, TrendingUp, Layers } from 'lucide-react';
import { api } from '../services/api';
import EventCard from '../components/EventCard';
import { useAuth } from '../context/AuthContext';

export default function HomePage() {
  const { user, quickSwitchRole } = useAuth();
  const [featuredEvents, setFeaturedEvents] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const eventsRes = await api.getEvents({ status: 'approved' });
        if (eventsRes.success) {
          setFeaturedEvents((eventsRes.events || []).slice(0, 3));
        }
        const analyticsRes = await api.getAnalytics().catch(() => null);
        if (analyticsRes && analyticsRes.success) {
          setStats(analyticsRes.summary);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4338ca 100%)',
        color: '#ffffff',
        padding: '70px 0 90px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Glow decoration */}
        <div style={{
          position: 'absolute',
          top: '-10%',
          right: '-5%',
          width: '450px',
          height: '450px',
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.4) 0%, rgba(99, 102, 241, 0) 70%)',
          borderRadius: '50%',
          pointerEvents: 'none'
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: '780px' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              padding: '6px 14px',
              borderRadius: '9999px',
              fontSize: '0.8rem',
              fontWeight: 600,
              marginBottom: '20px',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}>
              <Sparkles size={14} color="#facc15" />
              <span>Engineered with NPTEL / IIT Kharagpur Project Management Framework</span>
            </div>

            <h1 style={{
              fontSize: '2.8rem',
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: '-0.03em',
              marginBottom: '20px'
            }}>
              Centralized College Events, Societies & Registration Platform
            </h1>

            <p style={{
              fontSize: '1.1rem',
              lineHeight: 1.6,
              color: '#cbd5e1',
              marginBottom: '32px'
            }}>
              CampusConnect replaces scattered WhatsApp notices, messy Google spreadsheets, and venue conflicts with a unified, role-based platform for students, student clubs, and faculty coordinators.
            </p>

            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <Link to="/events" className="btn btn-primary" style={{ padding: '12px 24px', fontSize: '0.95rem' }}>
                Explore All Events <ArrowRight size={18} />
              </Link>
              <Link to="/project-management" className="btn btn-secondary" style={{ padding: '12px 20px', fontSize: '0.95rem', background: 'rgba(255,255,255,0.1)', color: '#fff', borderColor: 'rgba(255,255,255,0.3)' }}>
                View Project Management Artifacts
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Role Demonstration Bar */}
      <section style={{ background: '#ffffff', borderBottom: '1px solid var(--border)', padding: '16px 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-main)' }}>
              ⚡ Quick Role Switcher (Test All Report Personas):
            </span>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button 
              onClick={() => quickSwitchRole('student')} 
              className={`btn btn-sm ${user && user.role === 'student' ? 'btn-primary' : 'btn-secondary'}`}
            >
              Student (Ansh Rai)
            </button>
            <button 
              onClick={() => quickSwitchRole('club_admin_acm')} 
              className={`btn btn-sm ${user && user.role === 'club_admin' && user.email.includes('acm') ? 'btn-primary' : 'btn-secondary'}`}
            >
              Club Admin (ACM Chapter)
            </button>
            <button 
              onClick={() => quickSwitchRole('club_admin_robo')} 
              className={`btn btn-sm ${user && user.role === 'club_admin' && user.email.includes('robotics') ? 'btn-primary' : 'btn-secondary'}`}
            >
              Club Admin (Robotics)
            </button>
            <button 
              onClick={() => quickSwitchRole('faculty')} 
              className={`btn btn-sm ${user && user.role === 'faculty' ? 'btn-primary' : 'btn-secondary'}`}
            >
              Faculty (Dr. Neetu Garg)
            </button>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section style={{ padding: '48px 0 24px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: '#e0e7ff', color: 'var(--primary)' }}>
                <Calendar size={24} />
              </div>
              <div>
                <div className="stat-value">{stats ? stats.approvedEvents : '5'}</div>
                <div className="stat-title">Active Events</div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: '#dcfce7', color: 'var(--success)' }}>
                <Users size={24} />
              </div>
              <div>
                <div className="stat-value">{stats ? stats.totalRegistrations : '115'}</div>
                <div className="stat-title">Registrations</div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: '#fef3c7', color: 'var(--warning)' }}>
                <Layers size={24} />
              </div>
              <div>
                <div className="stat-value">{stats ? stats.totalClubs : '4'}</div>
                <div className="stat-title">Active Societies</div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: '#f1f5f9', color: '#475569' }}>
                <TrendingUp size={24} />
              </div>
              <div>
                <div className="stat-value">{stats ? stats.overallOccupancyRate : '50.3%'}</div>
                <div className="stat-title">Seat Fill Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section style={{ padding: '36px 0 60px' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '28px' }}>
            <div>
              <span className="badge badge-category" style={{ marginBottom: '8px' }}>Happening Soon</span>
              <h2 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Featured College Events</h2>
            </div>
            <Link to="/events" className="btn btn-secondary btn-sm">
              View All Events ({featuredEvents.length}+) <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid-cards">
            {featuredEvents.map(event => (
              <EventCard key={event._id || event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* Architecture & WBS Feature Banner */}
      <section style={{ background: '#ffffff', padding: '60px 0', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 40px' }}>
            <span className="badge badge-category" style={{ marginBottom: '8px' }}>Engineering Blueprint</span>
            <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Why CampusConnect Works</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginTop: '8px' }}>
              Built according to the 16 Work Packages from the Industrial Training WBS.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            <div style={{ padding: '24px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: '#fafafa' }}>
              <div style={{ color: 'var(--primary)', marginBottom: '12px' }}><Users size={28} /></div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '8px' }}>Role-Based Access Control</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                Distinct workflows for students (registration & ticket QR passes), club leads (event proposal & attendee roster), and faculty coordinators (event approval & audit analytics).
              </p>
            </div>

            <div style={{ padding: '24px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: '#fafafa' }}>
              <div style={{ color: 'var(--success)', marginBottom: '12px' }}><ShieldCheck size={28} /></div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '8px' }}>Guaranteed Capacity Limits</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                Real-time seat counter prevents venue overcrowding and duplicate bookings. Once capacity is hit, registration dynamically locks.
              </p>
            </div>

            <div style={{ padding: '24px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: '#fafafa' }}>
              <div style={{ color: 'var(--warning)', marginBottom: '12px' }}><Award size={28} /></div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '8px' }}>Instant Ticket Pass & QR</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                Every confirmed registration automatically generates a unique verified ticket pass and scannable QR code with email notification dispatch.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

