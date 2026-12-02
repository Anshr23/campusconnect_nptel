import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student',
    department: 'CSE',
    studentId: '',
    clubName: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const user = await register(formData);
      if (user.role === 'student') navigate('/my-tickets');
      else if (user.role === 'club_admin') navigate('/club-dashboard');
      else if (user.role === 'faculty') navigate('/faculty-dashboard');
      else navigate('/events');
    } catch (err) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ padding: '60px 24px 80px', maxWidth: '520px' }}>
      <div style={{
        background: '#fff',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border)',
        padding: '36px',
        boxShadow: 'var(--shadow-sm)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{
            background: 'var(--primary-light)',
            color: 'var(--primary)',
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '12px'
          }}>
            <UserPlus size={24} />
          </div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }}>Create an Account</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            Join the CampusConnect network at MAIT
          </p>
        </div>

        {error && (
          <div style={{
            padding: '10px 14px',
            background: '#fee2e2',
            color: '#991b1b',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.84rem',
            marginBottom: '18px'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name *</label>
            <input 
              type="text" 
              name="name" 
              className="form-input" 
              required 
              placeholder="e.g. Ansh Rai"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">College Email *</label>
            <input 
              type="email" 
              name="email" 
              className="form-input" 
              required 
              placeholder="name@mait.ac.in"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password *</label>
            <input 
              type="password" 
              name="password" 
              className="form-input" 
              required 
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Role *</label>
              <select name="role" className="form-select" value={formData.role} onChange={handleChange}>
                <option value="student">Student</option>
                <option value="club_admin">Club Organizer / Admin</option>
                <option value="faculty">Faculty Coordinator</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Department *</label>
              <select name="department" className="form-select" value={formData.department} onChange={handleChange}>
                <option value="CSE">CSE</option>
                <option value="AIML">AIML</option>
                <option value="IT">IT</option>
                <option value="ECE">ECE</option>
                <option value="MAE">MAE</option>
              </select>
            </div>
          </div>

          {formData.role === 'student' && (
            <div className="form-group">
              <label className="form-label">University Roll No / Student ID</label>
              <input 
                type="text" 
                name="studentId" 
                className="form-input" 
                placeholder="e.g. 161154802723"
                value={formData.studentId}
                onChange={handleChange}
              />
            </div>
          )}

          {formData.role === 'club_admin' && (
            <div className="form-group">
              <label className="form-label">Club / Society Name</label>
              <input 
                type="text" 
                name="clubName" 
                className="form-input" 
                placeholder="e.g. ACM Student Chapter"
                value={formData.clubName}
                onChange={handleChange}
              />
            </div>
          )}

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '12px' }} disabled={loading}>
            {loading ? 'Creating account...' : 'Complete Registration'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 700 }}>Sign In</Link>
        </div>
      </div>
    </div>
  );
}

