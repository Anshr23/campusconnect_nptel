import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, Clock, MapPin, Users, ArrowLeft, CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import TicketModal from '../components/TicketModal';

export default function EventDetailsPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTicket, setActiveTicket] = useState(null);
  const [isRegistered, setIsRegistered] = useState(false);
  const [message, setMessage] = useState(null);

  const fetchDetails = async () => {
    setLoading(true);
    try {
      const res = await api.getEventById(id);
      if (res.success) {
        setEvent(res.event);
      }

      if (user && user.role === 'student') {
        const regRes = await api.getMyRegistrations().catch(() => null);
        if (regRes && regRes.success) {
          const match = regRes.registrations.find(r => (r.event?._id || r.event) === id && r.status !== 'cancelled');
          if (match) {
            setIsRegistered(true);
            setActiveTicket(match);
          }
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDetails();
  }, [id, user]);

  const handleRegister = async () => {
    if (!user) {
      setMessage({ type: 'error', text: 'Please sign in or select Student role above to register.' });
      return;
    }

    try {
      const res = await api.registerForEvent(id);
      if (res.success) {
        setMessage({ type: 'success', text: 'Registration confirmed!' });
        setIsRegistered(true);
        setActiveTicket(res.registration);
        fetchDetails();
      }
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Registration failed.' });
    }
  };

  if (loading) {
    return <div className="container" style={{ padding: '60px 24px', textAlign: 'center' }}>Loading event details...</div>;
  }

  if (!event) {
    return (
      <div className="container" style={{ padding: '60px 24px', textAlign: 'center' }}>
        <h2>Event not found</h2>
        <Link to="/events" className="btn btn-primary" style={{ marginTop: '16px' }}>Back to Events</Link>
      </div>
    );
  }

  const capacity = event.capacity || 100;
  const registered = event.registeredCount || 0;
  const available = Math.max(0, capacity - registered);
  const fillPct = Math.min(100, Math.round((registered / capacity) * 100));

  return (
    <div className="container" style={{ padding: '40px 24px 80px' }}>
      <Link to="/events" className="nav-link" style={{ marginBottom: '20px', display: 'inline-flex' }}>
        <ArrowLeft size={16} /> Back to all events
      </Link>

      {message && (
        <div style={{
          padding: '12px 16px',
          borderRadius: 'var(--radius-sm)',
          marginBottom: '20px',
          background: message.type === 'error' ? '#fee2e2' : '#dcfce7',
          color: message.type === 'error' ? '#991b1b' : '#166534',
          fontSize: '0.88rem',
          fontWeight: 600
        }}>
          {message.text}
        </div>
      )}

      <div style={{
        background: '#fff',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border)',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-sm)'
      }}>
        <img 
          src={event.bannerUrl || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&auto=format&fit=crop&q=80'} 
          alt={event.title}
          style={{ width: '100%', height: '340px', objectFit: 'cover' }}
        />

        <div style={{ padding: '32px' }}>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '12px' }}>
            <span className="badge badge-category">{event.category}</span>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary)' }}>
              Organized by {event.organizerClub}
            </span>
          </div>

          <h1 style={{ fontSize: '2.4rem', fontWeight: 800, marginBottom: '20px', color: 'var(--text-main)' }}>
            {event.title}
          </h1>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px',
            padding: '20px',
            background: '#f8fafc',
            borderRadius: 'var(--radius-md)',
            marginBottom: '32px',
            border: '1px solid var(--border)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Calendar color="var(--primary)" size={22} />
              <div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>Date</div>
                <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{event.date}</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Clock color="#64748b" size={22} />
              <div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>Timing</div>
                <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{event.startTime} - {event.endTime}</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <MapPin color="var(--danger)" size={22} />
              <div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>Venue</div>
                <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{event.venue}</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Users color="var(--warning)" size={22} />
              <div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>Seats</div>
                <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{available} / {capacity} remaining</div>
              </div>
            </div>
          </div>

          <div style={{ marginBottom: '32px' }}>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '12px' }}>About this Event</h2>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.7, color: '#334155', whiteSpace: 'pre-line' }}>
              {event.description}
            </p>
          </div>

          {event.tags && event.tags.length > 0 && (
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '32px' }}>
              {event.tags.map((tag, idx) => (
                <span key={idx} style={{
                  background: '#f1f5f9',
                  color: '#475569',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  padding: '4px 10px',
                  borderRadius: '6px'
                }}>
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Action Row */}
          <div style={{
            borderTop: '1px solid var(--border)',
            paddingTop: '24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px'
          }}>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Registration Deadline: <strong>{event.registrationDeadline || event.date}</strong>
              </div>
              <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                Single admission ticket per verified student.
              </div>
            </div>

            <div>
              {isRegistered ? (
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <span className="badge badge-approved" style={{ padding: '8px 14px' }}>
                    <CheckCircle2 size={16} /> Confirmed Registered
                  </span>
                  <button onClick={() => setActiveTicket(activeTicket)} className="btn btn-secondary">
                    View My Pass
                  </button>
                </div>
              ) : available === 0 ? (
                <button className="btn btn-secondary" disabled style={{ opacity: 0.6 }}>
                  Registration Full (Sold Out)
                </button>
              ) : (
                <button onClick={handleRegister} className="btn btn-primary" style={{ padding: '12px 28px' }}>
                  Register For Event
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {activeTicket && (
        <TicketModal 
          registration={activeTicket} 
          onClose={() => setActiveTicket(null)} 
        />
      )}
    </div>
  );
}

