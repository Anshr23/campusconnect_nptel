import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Sparkles, Send } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function CreateEventPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Technical',
    date: '2026-12-12',
    startTime: '10:00 AM',
    endTime: '04:00 PM',
    venue: '',
    capacity: 100,
    registrationDeadline: '2026-12-10',
    bannerUrl: '',
    tags: 'Innovation, Campus, Technology'
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await api.createEvent({
        ...formData,
        organizerClub: user?.clubName || 'Student Club'
      });
      if (res.success) {
        navigate('/club-dashboard');
      }
    } catch (err) {
      setError(err.message || 'Failed to submit proposal.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container" style={{ padding: '40px 24px 80px', maxWidth: '800px' }}>
      <Link to="/club-dashboard" className="nav-link" style={{ marginBottom: '20px', display: 'inline-flex' }}>
        <ArrowLeft size={16} /> Back to Club Dashboard
      </Link>

      <div style={{ background: '#fff', padding: '32px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
        <div style={{ marginBottom: '24px' }}>
          <span className="badge badge-pending" style={{ marginBottom: '8px' }}>
            Workflow Stage: Initiation & Faculty Review
          </span>
          <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Propose New Event</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Proposals are reviewed by Dr. Neetu Garg (Faculty Coordinator) before going live for student registrations.
          </p>
        </div>

        {error && (
          <div style={{ padding: '12px 16px', background: '#fee2e2', color: '#991b1b', borderRadius: 'var(--radius-sm)', marginBottom: '20px', fontSize: '0.88rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Event Title *</label>
            <input 
              type="text" 
              name="title" 
              className="form-input" 
              required 
              placeholder="e.g., CodeRush 2026: Speed Programming Battle"
              value={formData.title}
              onChange={handleChange}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Category *</label>
              <select name="category" className="form-select" value={formData.category} onChange={handleChange}>
                <option value="Technical">Technical</option>
                <option value="Hackathon">Hackathon</option>
                <option value="Workshop">Workshop</option>
                <option value="Seminar">Seminar</option>
                <option value="Cultural">Cultural</option>
                <option value="Sports">Sports</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Maximum Seat Capacity *</label>
              <input 
                type="number" 
                name="capacity" 
                min="10" 
                max="1000" 
                className="form-input" 
                required 
                value={formData.capacity}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Event Description & Agenda *</label>
            <textarea 
              name="description" 
              className="form-textarea" 
              rows="4" 
              required 
              placeholder="Provide a comprehensive summary of event objectives, schedule, prerequisites, and prizes..."
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Event Date *</label>
              <input 
                type="date" 
                name="date" 
                className="form-input" 
                required 
                value={formData.date}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Start Time</label>
              <input 
                type="text" 
                name="startTime" 
                className="form-input" 
                placeholder="10:00 AM" 
                value={formData.startTime}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">End Time</label>
              <input 
                type="text" 
                name="endTime" 
                className="form-input" 
                placeholder="04:00 PM" 
                value={formData.endTime}
                onChange={handleChange}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Venue / Hall *</label>
              <input 
                type="text" 
                name="venue" 
                className="form-input" 
                required 
                placeholder="e.g., Main Auditorium, Lab 3, Block 7"
                value={formData.venue}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Registration Deadline</label>
              <input 
                type="date" 
                name="registrationDeadline" 
                className="form-input" 
                value={formData.registrationDeadline}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Banner Image URL (Optional)</label>
            <input 
              type="url" 
              name="bannerUrl" 
              className="form-input" 
              placeholder="https://images.unsplash.com/..."
              value={formData.bannerUrl}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Tags (comma-separated)</label>
            <input 
              type="text" 
              name="tags" 
              className="form-input" 
              placeholder="AI, Robotics, Free Food, Certificate"
              value={formData.tags}
              onChange={handleChange}
            />
          </div>

          <div style={{ marginTop: '28px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
            <Link to="/club-dashboard" className="btn btn-secondary">
              Cancel
            </Link>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              <Send size={16} /> {submitting ? 'Submitting Proposal...' : 'Submit Proposal for Approval'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

