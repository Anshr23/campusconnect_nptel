import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, Users, Calendar, CheckCircle2, AlertCircle, Clock, QrCode, Search } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function ClubAdminDashboard() {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEventAttendees, setSelectedEventAttendees] = useState(null);
  const [attendeesLoading, setAttendeesLoading] = useState(false);
  const [ticketInput, setTicketInput] = useState('');
  const [message, setMessage] = useState(null);

  const fetchClubEvents = async () => {
    setLoading(true);
    try {
      const res = await api.getEvents({ myClub: true });
      if (res.success) {
        setEvents(res.events || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClubEvents();
  }, [user]);

  const viewAttendees = async (event) => {
    setAttendeesLoading(true);
    setSelectedEventAttendees({ event, list: [] });
    try {
      const res = await api.getEventAttendees(event._id || event.id);
      if (res.success) {
        setSelectedEventAttendees({
          event,
          list: res.registrations || []
        });
      }
    } catch (e) {
      console.error(e);
    } finally {
      setAttendeesLoading(false);
    }
  };

  const handleCheckIn = async (ticketCode) => {
    try {
      const res = await api.checkInAttendee(ticketCode);
      if (res.success) {
        setMessage({ type: 'success', text: `Verified & checked in ticket ${ticketCode}!` });
        setTicketInput('');
        if (selectedEventAttendees) {
          viewAttendees(selectedEventAttendees.event);
        }
      }
    } catch (e) {
      setMessage({ type: 'error', text: e.message || 'Check-in failed.' });
    }
  };

  return (
    <div className="container" style={{ padding: '40px 24px 80px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <span className="badge badge-category" style={{ marginBottom: '6px' }}>
            {user?.clubName || 'Student Club Organizer'}
          </span>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 800 }}>Club Admin Management Portal</h1>
          <p style={{ color: 'var(--text-muted)' }}>
            Propose events, track registrations, and manage verified attendee check-ins.
          </p>
        </div>

        <Link to="/create-event" className="btn btn-primary">
          <PlusCircle size={18} /> Propose New Event
        </Link>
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

      {/* Quick Check-in Terminal */}
      <div style={{
        background: '#fff',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border)',
        padding: '20px',
        marginBottom: '32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ background: 'var(--primary-light)', padding: '10px', borderRadius: '8px', color: 'var(--primary)' }}>
            <QrCode size={24} />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Gate Check-In & Scanner Terminal</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Enter or scan attendee ticket code (e.g., CC-2026-HK89A)</div>
          </div>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); if (ticketInput) handleCheckIn(ticketInput); }} style={{ display: 'flex', gap: '8px' }}>
          <input 
            type="text" 
            className="form-input" 
            placeholder="CC-2026-XXXXX" 
            value={ticketInput}
            onChange={(e) => setTicketInput(e.target.value.toUpperCase())}
            style={{ width: '180px', fontFamily: 'JetBrains Mono', fontWeight: 600 }}
          />
          <button type="submit" className="btn btn-primary btn-sm">
            Check-In Pass
          </button>
        </form>
      </div>

      {/* Events Table */}
      <div style={{ marginBottom: '40px' }}>
        <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '16px' }}>
          My Club's Events ({events.length})
        </h2>

        {loading ? (
          <div style={{ padding: '40px 0', textAlign: 'center', color: 'var(--text-muted)' }}>Loading events...</div>
        ) : events.length === 0 ? (
          <div style={{ background: '#fff', padding: '40px', textAlign: 'center', borderRadius: 'var(--radius-md)', border: '1px dashed var(--border)' }}>
            <Calendar size={36} color="#cbd5e1" style={{ marginBottom: '8px' }} />
            <p style={{ color: 'var(--text-muted)' }}>No events proposed yet.</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="styled-table">
              <thead>
                <tr>
                  <th>Event Title</th>
                  <th>Category</th>
                  <th>Date & Time</th>
                  <th>Capacity / Registered</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {events.map(ev => {
                  const cap = ev.capacity || 0;
                  const reg = ev.registeredCount || 0;
                  const statusBadgeClass = ev.status === 'approved' ? 'badge-approved' : ev.status === 'rejected' ? 'badge-rejected' : 'badge-pending';

                  return (
                    <tr key={ev._id || ev.id}>
                      <td>
                        <strong>{ev.title}</strong>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{ev.venue}</div>
                      </td>
                      <td><span className="badge badge-category">{ev.category}</span></td>
                      <td>{ev.date} • {ev.startTime}</td>
                      <td>
                        <strong>{reg}</strong> / {cap} seats ({cap > 0 ? Math.round((reg/cap)*100) : 0}%)
                      </td>
                      <td>
                        <span className={`badge ${statusBadgeClass}`}>
                          {ev.status.replace('_', ' ')}
                        </span>
                        {ev.approvalNotes && (
                          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                            {ev.approvalNotes}
                          </div>
                        )}
                      </td>
                      <td>
                        <button 
                          onClick={() => viewAttendees(ev)} 
                          className="btn btn-secondary btn-sm"
                        >
                          <Users size={14} /> Attendees ({reg})
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Selected Event Attendee List Modal / Drawer */}
      {selectedEventAttendees && (
        <div className="modal-overlay" onClick={() => setSelectedEventAttendees(null)}>
          <div className="modal-content" style={{ maxWidth: '800px' }} onClick={e => e.stopPropagation()}>
            <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>
                  Attendee Roster: {selectedEventAttendees.event.title}
                </h3>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Total Registered: {selectedEventAttendees.list.length} / Capacity: {selectedEventAttendees.event.capacity}
                </div>
              </div>
              <button onClick={() => setSelectedEventAttendees(null)} style={{ background: 'transparent', fontSize: '1.2rem' }}>✕</button>
            </div>

            <div style={{ padding: '20px', maxHeight: '450px', overflowY: 'auto' }}>
              {attendeesLoading ? (
                <div>Loading attendee records...</div>
              ) : selectedEventAttendees.list.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '30px 0', color: 'var(--text-muted)' }}>
                  No student registrations yet for this event.
                </div>
              ) : (
                <div className="table-wrapper">
                  <table className="styled-table">
                    <thead>
                      <tr>
                        <th>Seat</th>
                        <th>Student Name</th>
                        <th>Student ID / Roll</th>
                        <th>Ticket Code</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedEventAttendees.list.map(att => (
                        <tr key={att._id || att.id}>
                          <td><strong>#{att.seatNumber}</strong></td>
                          <td>{att.user?.name || 'Student'}</td>
                          <td>{att.user?.studentId || '161154802723'}</td>
                          <td><code style={{ color: 'var(--primary)', fontWeight: 600 }}>{att.ticketCode}</code></td>
                          <td>
                            <span className={`badge ${att.status === 'attended' ? 'badge-approved' : att.status === 'cancelled' ? 'badge-rejected' : 'badge-seats'}`}>
                              {att.status}
                            </span>
                          </td>
                          <td>
                            {att.status === 'confirmed' ? (
                              <button 
                                onClick={() => handleCheckIn(att.ticketCode)}
                                className="btn btn-success btn-sm"
                              >
                                Check In
                              </button>
                            ) : att.status === 'attended' ? (
                              <span style={{ fontSize: '0.75rem', color: 'var(--success)', fontWeight: 600 }}>Checked In</span>
                            ) : (
                              <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Cancelled</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

