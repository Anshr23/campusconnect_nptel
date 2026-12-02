import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Ticket, Calendar, MapPin, XCircle, Eye, AlertCircle } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import TicketModal from '../components/TicketModal';

export default function StudentDashboard() {
  const { user } = useAuth();
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTicket, setActiveTicket] = useState(null);
  const [message, setMessage] = useState(null);

  const fetchRegistrations = async () => {
    setLoading(true);
    try {
      const res = await api.getMyRegistrations();
      if (res.success) {
        setRegistrations(res.registrations || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRegistrations();
  }, [user]);

  const handleCancel = async (id, eventTitle) => {
    if (!window.confirm(`Are you sure you want to cancel your registration for "${eventTitle}"? Your reserved seat will be released.`)) {
      return;
    }

    try {
      const res = await api.cancelRegistration(id);
      if (res.success) {
        setMessage({ type: 'success', text: `Registration cancelled. Seat released for other students.` });
        fetchRegistrations();
      }
    } catch (e) {
      setMessage({ type: 'error', text: e.message || 'Failed to cancel registration.' });
    }
  };

  return (
    <div className="container" style={{ padding: '40px 24px 80px' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '6px' }}>
          My Event Passes
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>
          Manage your verified college event admissions and digital QR entry tickets.
        </p>
      </div>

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

      {loading ? (
        <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
          Loading your passes...
        </div>
      ) : registrations.length === 0 ? (
        <div style={{
          background: '#fff',
          borderRadius: 'var(--radius-md)',
          padding: '60px 20px',
          textAlign: 'center',
          border: '1px dashed var(--border)'
        }}>
          <Ticket size={48} color="#cbd5e1" style={{ marginBottom: '16px' }} />
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '6px' }}>No passes found</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
            You haven't registered for any events yet. Check out upcoming campus events!
          </p>
          <Link to="/events" className="btn btn-primary">
            Explore Events
          </Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {registrations.map(reg => {
            const event = reg.event || {};
            const isCancelled = reg.status === 'cancelled';

            return (
              <div 
                key={reg._id || reg.id}
                style={{
                  background: '#fff',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border)',
                  padding: '20px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '16px',
                  opacity: isCancelled ? 0.6 : 1
                }}
              >
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: 'var(--radius-sm)',
                    background: isCancelled ? '#f1f5f9' : 'var(--primary-light)',
                    color: isCancelled ? '#94a3b8' : 'var(--primary)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 800,
                    fontSize: '0.75rem',
                    textAlign: 'center'
                  }}>
                    <span>SEAT</span>
                    <span style={{ fontSize: '1.1rem', lineHeight: 1 }}>#{reg.seatNumber || 1}</span>
                  </div>

                  <div>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '4px' }}>
                      <span className="badge badge-category">{event.category || 'General'}</span>
                      <span className={`badge ${isCancelled ? 'badge-rejected' : 'badge-approved'}`}>
                        {reg.status}
                      </span>
                    </div>

                    <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>
                      <Link to={`/events/${event._id || event.id}`}>{event.title}</Link>
                    </h3>

                    <div style={{ display: 'flex', gap: '16px', fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                      <span><Calendar size={14} style={{ verticalAlign: 'middle', marginRight: '4px' }} />{event.date}</span>
                      <span><MapPin size={14} style={{ verticalAlign: 'middle', marginRight: '4px' }} />{event.venue}</span>
                      <span style={{ fontFamily: 'JetBrains Mono', color: 'var(--primary)', fontWeight: 600 }}>
                        {reg.ticketCode}
                      </span>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                  {!isCancelled && (
                    <>
                      <button 
                        onClick={() => setActiveTicket(reg)} 
                        className="btn btn-primary btn-sm"
                      >
                        <Eye size={15} /> View Pass / QR
                      </button>
                      <button 
                        onClick={() => handleCancel(reg._id || reg.id, event.title)} 
                        className="btn btn-secondary btn-sm"
                        style={{ color: 'var(--danger)', borderColor: '#fca5a5' }}
                      >
                        <XCircle size={15} /> Cancel
                      </button>
                    </>
                  )}
                  {isCancelled && (
                    <span style={{ fontSize: '0.82rem', color: 'var(--danger)', fontWeight: 600 }}>
                      Registration Cancelled
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {activeTicket && (
        <TicketModal 
          registration={activeTicket} 
          onClose={() => setActiveTicket(null)} 
        />
      )}
    </div>
  );
}

