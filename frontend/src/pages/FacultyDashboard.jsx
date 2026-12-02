import React, { useState, useEffect } from 'react';
import { ShieldCheck, CheckCircle2, XCircle, BarChart3, Users, Mail, AlertTriangle, Calendar, Layers } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function FacultyDashboard() {
  const { user } = useAuth();
  const [pendingEvents, setPendingEvents] = useState([]);
  const [allEvents, setAllEvents] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [emailOutbox, setEmailOutbox] = useState([]);
  const [activeTab, setActiveTab] = useState('approvals'); // 'approvals', 'analytics', 'emails'
  const [loading, setLoading] = useState(true);
  const [reviewNote, setReviewNote] = useState('');
  const [selectedEventId, setSelectedEventId] = useState(null);
  const [message, setMessage] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [eventsRes, analyticsRes, emailRes] = await Promise.all([
        api.getEvents({ status: '' }), // fetch all
        api.getAnalytics(),
        api.getEmailOutbox().catch(() => ({ success: true, emails: [] }))
      ]);

      if (eventsRes.success) {
        setAllEvents(eventsRes.events || []);
        setPendingEvents((eventsRes.events || []).filter(e => e.status === 'pending_approval'));
      }

      if (analyticsRes.success) {
        setAnalytics(analyticsRes);
      }

      if (emailRes.success) {
        setEmailOutbox(emailRes.emails || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [user]);

  const handleApprove = async (id) => {
    try {
      const note = reviewNote || 'Approved by Faculty Coordinator. Facility booking confirmed.';
      const res = await api.approveEvent(id, note);
      if (res.success) {
        setMessage({ type: 'success', text: `Event "${res.event.title}" has been approved and is now live!` });
        setReviewNote('');
        setSelectedEventId(null);
        fetchData();
      }
    } catch (e) {
      setMessage({ type: 'error', text: e.message || 'Approval failed.' });
    }
  };

  const handleReject = async (id) => {
    try {
      const note = reviewNote || 'Proposal does not align with college academic schedule or venue has conflict.';
      const res = await api.rejectEvent(id, note);
      if (res.success) {
        setMessage({ type: 'success', text: `Event proposal rejected with feedback sent to club organizer.` });
        setReviewNote('');
        setSelectedEventId(null);
        fetchData();
      }
    } catch (e) {
      setMessage({ type: 'error', text: e.message || 'Rejection failed.' });
    }
  };

  return (
    <div className="container" style={{ padding: '40px 24px 80px' }}>
      <div style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
          <span className="badge badge-category">Faculty Coordinator Oversight</span>
        </div>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 800 }}>Faculty Control & Analytics Center</h1>
        <p style={{ color: 'var(--text-muted)' }}>
          Coordinated by Dr. Neetu Garg • Monitor club proposals, verify guidelines, and track campus-wide participation.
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

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--border)', marginBottom: '32px' }}>
        <button 
          onClick={() => setActiveTab('approvals')}
          className={`btn ${activeTab === 'approvals' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ borderRadius: '8px 8px 0 0' }}
        >
          <ShieldCheck size={16} /> Pending Approvals ({pendingEvents.length})
        </button>

        <button 
          onClick={() => setActiveTab('analytics')}
          className={`btn ${activeTab === 'analytics' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ borderRadius: '8px 8px 0 0' }}
        >
          <BarChart3 size={16} /> Participation Analytics
        </button>

        <button 
          onClick={() => setActiveTab('emails')}
          className={`btn ${activeTab === 'emails' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ borderRadius: '8px 8px 0 0' }}
        >
          <Mail size={16} /> Dispatched Email Outbox ({emailOutbox.length})
        </button>
      </div>

      {/* TAB 1: PENDING APPROVALS */}
      {activeTab === 'approvals' && (
        <div>
          {loading ? (
            <div>Loading approval queue...</div>
          ) : pendingEvents.length === 0 ? (
            <div style={{
              background: '#fff',
              borderRadius: 'var(--radius-md)',
              padding: '50px 20px',
              textAlign: 'center',
              border: '1px dashed var(--border)'
            }}>
              <CheckCircle2 size={48} color="var(--success)" style={{ marginBottom: '12px' }} />
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '6px' }}>All caught up!</h3>
              <p style={{ color: 'var(--text-muted)' }}>No event proposals currently waiting for faculty review.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {pendingEvents.map(event => (
                <div 
                  key={event._id || event.id}
                  style={{
                    background: '#fff',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border)',
                    padding: '24px',
                    boxShadow: 'var(--shadow-sm)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '12px' }}>
                    <div>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '4px' }}>
                        <span className="badge badge-category">{event.category}</span>
                        <span className="badge badge-pending">Requires Review</span>
                      </div>
                      <h3 style={{ fontSize: '1.3rem', fontWeight: 700 }}>{event.title}</h3>
                      <div style={{ fontSize: '0.82rem', color: 'var(--primary)', fontWeight: 600 }}>
                        Proposed by: {event.organizerClub}
                      </div>
                    </div>

                    <div style={{ textAlign: 'right', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      <div><strong>Date:</strong> {event.date}</div>
                      <div><strong>Time:</strong> {event.startTime} - {event.endTime}</div>
                      <div><strong>Venue:</strong> {event.venue}</div>
                      <div><strong>Max Capacity:</strong> {event.capacity} seats</div>
                    </div>
                  </div>

                  <p style={{ fontSize: '0.9rem', color: '#334155', lineHeight: 1.6, marginBottom: '20px' }}>
                    {event.description}
                  </p>

                  <div style={{
                    background: '#f8fafc',
                    padding: '16px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border)'
                  }}>
                    <label className="form-label">Review Remarks / Conditions</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      placeholder="e.g., Approved. Lab 3 booked with IT department. Audio system approved."
                      value={selectedEventId === (event._id || event.id) ? reviewNote : ''}
                      onChange={(e) => {
                        setSelectedEventId(event._id || event.id);
                        setReviewNote(e.target.value);
                      }}
                      style={{ marginBottom: '12px' }}
                    />

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                      <button 
                        onClick={() => handleReject(event._id || event.id)}
                        className="btn btn-danger btn-sm"
                      >
                        <XCircle size={15} /> Reject Proposal
                      </button>
                      <button 
                        onClick={() => handleApprove(event._id || event.id)}
                        className="btn btn-success btn-sm"
                      >
                        <CheckCircle2 size={15} /> Approve & Publish Live
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: PARTICIPATION ANALYTICS */}
      {activeTab === 'analytics' && analytics && (
        <div>
          {/* Top row stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '32px' }}>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: '#e0e7ff', color: 'var(--primary)' }}>
                <Calendar size={24} />
              </div>
              <div>
                <div className="stat-value">{analytics.summary.totalEvents}</div>
                <div className="stat-title">Total Proposed Events</div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: '#dcfce7', color: 'var(--success)' }}>
                <CheckCircle2 size={24} />
              </div>
              <div>
                <div className="stat-value">{analytics.summary.approvedEvents}</div>
                <div className="stat-title">Approved & Active</div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: '#fef3c7', color: 'var(--warning)' }}>
                <Users size={24} />
              </div>
              <div>
                <div className="stat-value">{analytics.summary.totalRegistrations}</div>
                <div className="stat-title">Student Registrations</div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: '#f1f5f9', color: '#475569' }}>
                <BarChart3 size={24} />
              </div>
              <div>
                <div className="stat-value">{analytics.summary.overallOccupancyRate}</div>
                <div className="stat-title">Seat Occupancy Rate</div>
              </div>
            </div>
          </div>

          {/* Club Wise Breakdown Table */}
          <div style={{ background: '#fff', padding: '24px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', marginBottom: '32px' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '16px' }}>
              Society & Club Participation Performance
            </h3>
            <div className="table-wrapper">
              <table className="styled-table">
                <thead>
                  <tr>
                    <th>Club / Society Name</th>
                    <th>Total Events</th>
                    <th>Approved Events</th>
                    <th>Registrations</th>
                    <th>Total Capacity</th>
                    <th>Fill Percentage</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(analytics.clubStats).map(([clubName, stat]) => {
                    const fill = stat.totalCapacity > 0 ? Math.round((stat.totalRegistrations / stat.totalCapacity) * 100) : 0;
                    return (
                      <tr key={clubName}>
                        <td><strong>{clubName}</strong></td>
                        <td>{stat.totalEvents}</td>
                        <td><span className="badge badge-approved">{stat.approvedEvents}</span></td>
                        <td><strong>{stat.totalRegistrations}</strong></td>
                        <td>{stat.totalCapacity}</td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <div className="seat-progress-bar" style={{ width: '80px', margin: 0 }}>
                              <div className="seat-progress-fill" style={{ width: `${Math.min(100, fill)}%` }} />
                            </div>
                            <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>{fill}%</span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Category Distribution */}
          <div style={{ background: '#fff', padding: '24px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '16px' }}>
              Category Distribution
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
              {Object.entries(analytics.categoryStats).map(([cat, stat]) => (
                <div key={cat} style={{ padding: '16px', background: '#f8fafc', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--primary)' }}>{cat}</div>
                  <div style={{ fontSize: '1.3rem', fontWeight: 800, margin: '6px 0' }}>{stat.count} events</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{stat.registrations} registrations</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: TRANSACTIONAL EMAIL LOGS */}
      {activeTab === 'emails' && (
        <div style={{ background: '#fff', padding: '24px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
          <div style={{ marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>
              Transactional Notification Dispatches (Activity H)
            </h3>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              Audit trail of simulated/managed email API messages dispatched to students and organizers.
            </p>
          </div>

          {emailOutbox.length === 0 ? (
            <div style={{ padding: '40px 0', textAlign: 'center', color: 'var(--text-muted)' }}>
              No emails logged yet in this session.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {emailOutbox.map(mail => (
                <div key={mail.id} style={{
                  padding: '16px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border)',
                  background: '#f8fafc'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-main)' }}>
                      {mail.subject}
                    </div>
                    <span className="badge badge-approved">Delivered</span>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
                    <strong>To:</strong> {mail.to} • <strong>Sent At:</strong> {new Date(mail.sentAt).toLocaleString()}
                  </div>
                  <div style={{
                    fontSize: '0.82rem',
                    background: '#fff',
                    padding: '12px',
                    borderRadius: '6px',
                    border: '1px solid #e2e8f0',
                    whiteSpace: 'pre-line',
                    color: '#334155'
                  }}>
                    {mail.text}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

