import React from 'react';
import { X, Printer, CheckCircle2, MapPin, Calendar, Clock, Shield } from 'lucide-react';

export default function TicketModal({ registration, onClose }) {
  if (!registration) return null;

  const event = registration.event || {};
  const user = registration.user || {};

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div style={{
          padding: '16px 20px',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: '#f8fafc'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CheckCircle2 color="var(--success)" size={20} />
            <span style={{ fontWeight: 700, fontSize: '1rem' }}>Official Event Admission Pass</span>
          </div>
          <button onClick={onClose} style={{ background: 'transparent', color: 'var(--text-muted)' }}>
            <X size={20} />
          </button>
        </div>

        <div style={{ padding: '24px' }}>
          <div className="ticket-container" id="printable-ticket">
            <div className="ticket-header">
              <div>
                <span className="badge badge-category" style={{ marginBottom: '6px' }}>
                  {event.category || 'College Event'}
                </span>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)', marginTop: '4px' }}>
                  {event.title}
                </h2>
                <div style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 600 }}>
                  Organized by: {event.organizerClub || 'Student Society'}
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>
                  Seat Number
                </div>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--primary)', lineHeight: 1 }}>
                  #{registration.seatNumber || 1}
                </div>
              </div>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '12px',
              fontSize: '0.84rem',
              color: '#334155',
              paddingBottom: '16px',
              borderBottom: '1px solid #f1f5f9'
            }}>
              <div>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.72rem', display: 'block', textTransform: 'uppercase', fontWeight: 700 }}>
                  Attendee Name
                </span>
                <strong>{user.name || 'Student Attendee'}</strong>
              </div>

              <div>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.72rem', display: 'block', textTransform: 'uppercase', fontWeight: 700 }}>
                  Student ID / Roll
                </span>
                <strong>{user.studentId || '161154802723'}</strong>
              </div>

              <div>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.72rem', display: 'block', textTransform: 'uppercase', fontWeight: 700 }}>
                  Date & Time
                </span>
                <span>{event.date} • {event.startTime || '10:00 AM'}</span>
              </div>

              <div>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.72rem', display: 'block', textTransform: 'uppercase', fontWeight: 700 }}>
                  Venue
                </span>
                <span>{event.venue || 'Campus Auditorium'}</span>
              </div>
            </div>

            <div className="ticket-qr-section">
              <img 
                src={registration.qrCode || `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${registration.ticketCode}`} 
                alt="Ticket QR" 
                className="ticket-qr"
              />
              <div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
                  Ticket Security Pass
                </div>
                <div style={{
                  fontFamily: 'JetBrains Mono',
                  fontSize: '1.1rem',
                  fontWeight: 700,
                  color: 'var(--primary)',
                  letterSpacing: '0.05em',
                  margin: '4px 0'
                }}>
                  {registration.ticketCode}
                </div>
                <div style={{ fontSize: '0.78rem', color: '#64748b', lineHeight: 1.4 }}>
                  Scan at entrance checkpoint for instant attendance check-in. Valid for single participant admission.
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '6px', fontSize: '0.72rem', color: 'var(--success)' }}>
                  <Shield size={13} />
                  <span>Verified by CampusConnect Security</span>
                </div>
              </div>
            </div>
          </div>

          <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
            <button onClick={handlePrint} className="btn btn-secondary">
              <Printer size={16} /> Print / Save Pass
            </button>
            <button onClick={onClose} className="btn btn-primary">
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

