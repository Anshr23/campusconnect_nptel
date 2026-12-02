import React, { useState, useEffect } from 'react';
import { Search, Filter, Calendar, Users, AlertCircle } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import EventCard from '../components/EventCard';
import TicketModal from '../components/TicketModal';

const CATEGORIES = ['All', 'Technical', 'Cultural', 'Workshop', 'Seminar', 'Hackathon'];

export default function EventsPage() {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [myRegisteredEventIds, setMyRegisteredEventIds] = useState([]);
  const [activeTicket, setActiveTicket] = useState(null);
  const [message, setMessage] = useState(null);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const params = {};
      if (selectedCategory !== 'All') params.category = selectedCategory;
      if (search) params.search = search;
      
      const res = await api.getEvents(params);
      if (res.success) {
        setEvents(res.events || []);
      }

      if (user && user.role === 'student') {
        const regRes = await api.getMyRegistrations().catch(() => null);
        if (regRes && regRes.success) {
          const ids = (regRes.registrations || [])
            .filter(r => r.status !== 'cancelled')
            .map(r => r.event?._id || r.event);
          setMyRegisteredEventIds(ids);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, [selectedCategory, user]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchEvents();
  };

  const handleRegister = async (event) => {
    if (!user) {
      setMessage({ type: 'error', text: 'Please sign in or select "Student (Ansh Rai)" from the top menu to register.' });
      return;
    }

    if (user.role !== 'student' && user.role !== 'admin') {
      setMessage({ type: 'error', text: `Only students can register for events. You are currently signed in as "${user.role}".` });
      return;
    }

    try {
      const res = await api.registerForEvent(event._id || event.id);
      if (res.success) {
        setMessage({ type: 'success', text: `Successfully registered for "${event.title}"!` });
        setActiveTicket(res.registration);
        fetchEvents();
      }
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Registration failed.' });
    }
  };

  return (
    <div className="container" style={{ padding: '40px 24px 80px' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '8px' }}>
          Explore Campus Events
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
          Discover upcoming workshops, hackathons, seminars, and cultural festivals at MAIT.
        </p>
      </div>

      {message && (
        <div style={{
          padding: '12px 16px',
          borderRadius: 'var(--radius-sm)',
          marginBottom: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: message.type === 'error' ? '#fee2e2' : '#dcfce7',
          color: message.type === 'error' ? '#991b1b' : '#166534',
          fontSize: '0.88rem',
          fontWeight: 600
        }}>
          <span>{message.text}</span>
          <button onClick={() => setMessage(null)} style={{ background: 'transparent', fontWeight: 700 }}>✕</button>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div style={{
        background: '#fff',
        padding: '20px',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border)',
        marginBottom: '32px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px'
      }}>
        <form onSubmit={handleSearchSubmit} style={{ display: 'flex', gap: '10px' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: '#94a3b8' }} />
            <input 
              type="text" 
              className="form-input" 
              placeholder="Search by event title, club, or venue..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ paddingLeft: '38px' }}
            />
          </div>
          <button type="submit" className="btn btn-primary">Search</button>
        </form>

        {/* Categories Tabs */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)', marginRight: '4px' }}>
            Category:
          </span>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`btn btn-sm ${selectedCategory === cat ? 'btn-primary' : 'btn-secondary'}`}
              style={{ borderRadius: '9999px' }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Events Grid */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
          Loading events...
        </div>
      ) : events.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '60px 20px',
          background: '#fff',
          borderRadius: 'var(--radius-md)',
          border: '1px dashed var(--border)'
        }}>
          <Calendar size={48} color="#cbd5e1" style={{ marginBottom: '12px' }} />
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '6px' }}>No events found</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
            Try adjusting your search criteria or category filter.
          </p>
        </div>
      ) : (
        <div className="grid-cards">
          {events.map(event => (
            <EventCard 
              key={event._id || event.id} 
              event={event} 
              onRegisterClick={handleRegister}
              isRegistered={myRegisteredEventIds.includes(event._id || event.id)}
            />
          ))}
        </div>
      )}

      {/* Ticket Pass Modal */}
      {activeTicket && (
        <TicketModal 
          registration={activeTicket} 
          onClose={() => setActiveTicket(null)} 
        />
      )}
    </div>
  );
}

