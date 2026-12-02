import React from 'react';
import { Award, BookOpen, GitBranch } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '32px',
          paddingBottom: '24px'
        }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--primary)', marginBottom: '8px' }}>
              CampusConnect
            </div>
            <p style={{ fontSize: '0.82rem', lineHeight: 1.6, color: 'var(--text-muted)' }}>
              Comprehensive College Event & Club Management Platform. Engineered as part of the ES-453 Industrial Training Report applying NPTEL Project Management principles.
            </p>
          </div>

          <div>
            <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '8px', color: 'var(--text-main)' }}>
              Academic Credentials
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              <strong>Student:</strong> Ansh Rai<br />
              <strong>Roll No:</strong> 161154802723 (AIML-2C)<br />
              <strong>Department:</strong> Computer Science & Engineering<br />
              <strong>Institute:</strong> Maharaja Agrasen Institute of Technology (GGSIPU)
            </p>
          </div>

          <div>
            <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '8px', color: 'var(--text-main)' }}>
              NPTEL Certification
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              <strong>Course:</strong> Project Management: Planning, Execution, Evaluation and Control<br />
              <strong>Host Institute:</strong> IIT Kharagpur<br />
              <strong>Instructor:</strong> Prof. Sanjib Chowdhury (VGSoM)<br />
              <strong>Roll No:</strong> NPTEL26MG98S464401184
            </p>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid var(--border)',
          paddingTop: '16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          fontSize: '0.78rem',
          color: '#94a3b8'
        }}>
          <span>© 2026 CampusConnect. MERN Stack Web Application.</span>
          <span>Critical Path: 35 Working Days | Budget: ₹70,000 | PERT Reliability: 78.9%</span>
        </div>
      </div>
    </footer>
  );
}

