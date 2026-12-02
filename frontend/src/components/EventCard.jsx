import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, MapPin, Users, CheckCircle, Tag } from 'lucide-react';

export default function EventCard({ event, onRegisterClick, isRegistered = false }) {
  const capacity = event.capacity || 100;
  const registered = event.registeredCount || 0;
  const available = Math.max(0, capacity - registered);
  const fillPct = Math.min(100, Math.round((registered / capacity) * 100));

  let progressClass = '';
  if (fillPct >= 90) progressClass = 'danger';
  else if (fillPct >= 75) progressClass = 'warning';

  return (
    <div className="event-card">
      <div style={{ position: 'relative' }}>
        <img 
          src={event.bannerUrl || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=60'} 
          alt={event.title} 
          className="card-banner"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=60';
          }}
        />
        <div style={{ position: 'absolute', top: '12px', left: '12px', display: 'flex', gap: '6px' }}>
          <span className="badge badge-category">{event.category}</span>
          {event.status === 'pending_approval' && (
            <span className="badge badge-pending">Pending Faculty Review</span>
          )}
        </div>

        <div style={{ position: 'absolute', bottom: '12px', right: '12px' }}>
          {available === 0 ? (
            <span className="badge badge-soldout">Sold Out</span>
          ) : (
            <span className="badge badge-seats">{available} Seats Left</span>
          )}
        </div>
      </div>

      <div className="card-body">
        <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase' }}>
          {event.organizerClub}
        </div>

        <h3 className="card-title">
          <Link to={`/events/${event._id || event.id}`}>{event.title}</Link>
        </h3>

        <p className="card-desc">{event.description}</p>

        <div className="card-meta">
          <div className="meta-item">
            <Calendar size={15} color="var(--primary)" />
            <span>{event.date}</span>
            <span style={{ color: '#cbd5e1' }}>•</span>
            <Clock size={15} color="#64748b" />
            <span>{event.startTime || '10:00 AM'}</span>
          </div>

          <div className="meta-item">
            <MapPin size={15} color="var(--danger)" />
            <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {event.venue}
            </span>
          </div>

          <div style={{ marginTop: '4px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              <span>Capacity Fill ({registered}/{capacity})</span>
              <span>{fillPct}%</span>
            </div>
            <div className="seat-progress-bar">
              <div 
                className={`seat-progress-fill ${progressClass}`} 
                style={{ width: `${fillPct}%` }}
              />
            </div>
          </div>
        </div>

        <div style={{ marginTop: 'auto', paddingTop: '12px', display: 'flex', gap: '8px' }}>
          <Link to={`/events/${event._id || event.id}`} className="btn btn-secondary btn-sm" style={{ flex: 1 }}>
            View Details
          </Link>

          {isRegistered ? (
            <button className="btn btn-success btn-sm" disabled style={{ flex: 1 }}>
              <CheckCircle size={15} /> Registered
            </button>
          ) : available === 0 ? (
            <button className="btn btn-secondary btn-sm" disabled style={{ flex: 1, opacity: 0.6 }}>
              Full
            </button>
          ) : onRegisterClick ? (
            <button 
              onClick={() => onRegisterClick(event)} 
              className="btn btn-primary btn-sm"
              style={{ flex: 1 }}
            >
              Register
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}

