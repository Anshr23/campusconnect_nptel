import React from 'react';
import { Layers, Activity, GitCommit, Clock, DollarSign, ShieldAlert, Award, FileText } from 'lucide-react';

export default function ProjectManagementPage() {
  const activities = [
    { code: 'A', name: 'Requirement analysis & feasibility study', pred: '—', te: 3, var: '0.111', es: 0, ef: 3, ls: 0, lf: 3, tf: 0, crit: true },
    { code: 'B', name: 'System design & WBS finalisation', pred: 'A', te: 4, var: '0.111', es: 3, ef: 7, ls: 3, lf: 7, tf: 0, crit: true },
    { code: 'C', name: 'Database schema design', pred: 'B', te: 3, var: '0.111', es: 7, ef: 10, ls: 7, lf: 10, tf: 0, crit: true },
    { code: 'D', name: 'UI/UX wireframes & prototyping', pred: 'B', te: 5, var: '0.444', es: 7, ef: 12, ls: 11, lf: 16, tf: 4, crit: false },
    { code: 'E', name: 'Backend REST API & authentication', pred: 'C', te: 8, var: '0.444', es: 10, ef: 18, ls: 10, lf: 18, tf: 0, crit: true },
    { code: 'F', name: 'Event & registration module', pred: 'E', te: 6, var: '0.444', es: 18, ef: 24, ls: 18, lf: 24, tf: 0, crit: true },
    { code: 'G', name: 'Frontend development (React)', pred: 'D', te: 8, var: '0.444', es: 12, ef: 20, ls: 16, lf: 24, tf: 4, crit: false },
    { code: 'H', name: 'Notification & e-mail service', pred: 'E', te: 3, var: '0.111', es: 18, ef: 21, ls: 21, lf: 24, tf: 3, crit: false },
    { code: 'I', name: 'Frontend-backend integration', pred: 'F, G, H', te: 4, var: '0.111', es: 24, ef: 28, ls: 24, lf: 28, tf: 0, crit: true },
    { code: 'J', name: 'System testing & QA', pred: 'I', te: 4, var: '0.111', es: 28, ef: 32, ls: 28, lf: 32, tf: 0, crit: true },
    { code: 'K', name: 'Cloud deployment', pred: 'J', te: 2, var: '0.111', es: 32, ef: 34, ls: 33, lf: 35, tf: 1, crit: false },
    { code: 'L', name: 'Documentation & project closure', pred: 'J', te: 3, var: '0.111', es: 32, ef: 35, ls: 32, lf: 35, tf: 0, crit: true }
  ];

  return (
    <div className="container" style={{ padding: '40px 24px 80px' }}>
      <div style={{ marginBottom: '32px' }}>
        <span className="badge badge-category" style={{ marginBottom: '6px' }}>
          NPTEL Industrial Training Integration
        </span>
        <h1 style={{ fontSize: '2.4rem', fontWeight: 800 }}>Project Management Hub & Metrics</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
          Real-time summary of the Work Breakdown Structure, PERT/CPM calculations, activity crashing, and EVM status for CampusConnect.
        </p>
      </div>

      {/* Summary KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '36px' }}>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#fee2e2', color: 'var(--danger)' }}>
            <Clock size={24} />
          </div>
          <div>
            <div className="stat-value">35 Days</div>
            <div className="stat-title">Critical Path Duration</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#dcfce7', color: 'var(--success)' }}>
            <Award size={24} />
          </div>
          <div>
            <div className="stat-value">78.9%</div>
            <div className="stat-title">On-Time Probability (T=36)</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#e0e7ff', color: 'var(--primary)' }}>
            <DollarSign size={24} />
          </div>
          <div>
            <div className="stat-value">₹66,400</div>
            <div className="stat-title">Budget at Completion (BAC)</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#fef3c7', color: 'var(--warning)' }}>
            <Activity size={24} />
          </div>
          <div>
            <div className="stat-value">0.93 / 0.94</div>
            <div className="stat-title">Week 5 SPI / CPI</div>
          </div>
        </div>
      </div>

      {/* Critical Path Flow Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #1e1b4b, #312e81)',
        color: '#fff',
        padding: '24px',
        borderRadius: 'var(--radius-md)',
        marginBottom: '36px',
        border: '1px solid rgba(255,255,255,0.1)'
      }}>
        <div style={{ fontSize: '0.8rem', color: '#cbd5e1', fontWeight: 700, textTransform: 'uppercase', marginBottom: '8px' }}>
          Identified Critical Path (Zero Total Float)
        </div>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          flexWrap: 'wrap',
          fontSize: '1.05rem',
          fontWeight: 700
        }}>
          {['A', 'B', 'C', 'E', 'F', 'I', 'J', 'L'].map((act, i, arr) => (
            <React.Fragment key={act}>
              <span style={{
                background: 'rgba(239, 68, 68, 0.25)',
                color: '#fca5a5',
                border: '1px solid #ef4444',
                padding: '4px 12px',
                borderRadius: '8px',
                fontFamily: 'JetBrains Mono'
              }}>
                Act {act}
              </span>
              {i < arr.length - 1 && <span style={{ color: '#94a3b8' }}>→</span>}
            </React.Fragment>
          ))}
          <span style={{ marginLeft: '12px', fontSize: '0.85rem', color: '#93c5fd' }}>
            = 35 Working Days (Te) | Variance σ² = 1.554
          </span>
        </div>
      </div>

      {/* Network Analysis Table */}
      <div style={{ background: '#fff', padding: '24px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', marginBottom: '36px' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '6px' }}>
          CPM Schedule & Three-Point PERT Calculations (Table 3.4 & 3.5)
        </h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
          Activities with Total Float = 0 define the critical path controlling project completion.
        </p>

        <div className="table-wrapper">
          <table className="styled-table">
            <thead>
              <tr>
                <th>Act</th>
                <th>Work Package Name</th>
                <th>Pred</th>
                <th>Dur (te)</th>
                <th>Var (σ²)</th>
                <th>ES</th>
                <th>EF</th>
                <th>LS</th>
                <th>LF</th>
                <th>Total Float</th>
                <th>Path Status</th>
              </tr>
            </thead>
            <tbody>
              {activities.map(act => (
                <tr key={act.code} style={{ background: act.crit ? '#fff5f5' : '#fff' }}>
                  <td><strong style={{ fontFamily: 'JetBrains Mono' }}>{act.code}</strong></td>
                  <td>{act.name}</td>
                  <td>{act.pred}</td>
                  <td><strong>{act.te}d</strong></td>
                  <td>{act.var}</td>
                  <td>{act.es}</td>
                  <td>{act.ef}</td>
                  <td>{act.ls}</td>
                  <td>{act.lf}</td>
                  <td><strong>{act.tf}</strong></td>
                  <td>
                    {act.crit ? (
                      <span className="badge badge-rejected" style={{ fontWeight: 800 }}>CRITICAL</span>
                    ) : (
                      <span className="badge badge-seats">Float: {act.tf}d</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* EVM & Crashing Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px', marginBottom: '36px' }}>
        {/* EVM Card */}
        <div style={{ background: '#fff', padding: '24px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Activity color="var(--primary)" size={20} /> Week 5 Earned Value Review
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: '0.85rem' }}>
            <div style={{ padding: '10px', background: '#f8fafc', borderRadius: '6px' }}>
              <div style={{ color: 'var(--text-muted)' }}>Planned Value (PV)</div>
              <strong style={{ fontSize: '1.1rem' }}>₹51,200</strong>
            </div>
            <div style={{ padding: '10px', background: '#f8fafc', borderRadius: '6px' }}>
              <div style={{ color: 'var(--text-muted)' }}>Earned Value (EV)</div>
              <strong style={{ fontSize: '1.1rem' }}>₹47,680</strong>
            </div>
            <div style={{ padding: '10px', background: '#f8fafc', borderRadius: '6px' }}>
              <div style={{ color: 'var(--text-muted)' }}>Actual Cost (AC)</div>
              <strong style={{ fontSize: '1.1rem' }}>₹50,541</strong>
            </div>
            <div style={{ padding: '10px', background: '#f8fafc', borderRadius: '6px' }}>
              <div style={{ color: 'var(--text-muted)' }}>Schedule Variance (SV)</div>
              <strong style={{ fontSize: '1.1rem', color: 'var(--danger)' }}>-₹3,520</strong>
            </div>
            <div style={{ padding: '10px', background: '#f8fafc', borderRadius: '6px' }}>
              <div style={{ color: 'var(--text-muted)' }}>Cost Perf Index (CPI)</div>
              <strong style={{ fontSize: '1.1rem' }}>0.94</strong>
            </div>
            <div style={{ padding: '10px', background: '#f8fafc', borderRadius: '6px' }}>
              <div style={{ color: 'var(--text-muted)' }}>Forecast EAC</div>
              <strong style={{ fontSize: '1.1rem' }}>₹70,384</strong>
            </div>
          </div>
          <div style={{ marginTop: '14px', fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
            <strong>Corrective Action Taken:</strong> Shifted developer from completed Activity G to Activity F to recover the 7% schedule slippage.
          </div>
        </div>

        {/* Crashing & Optimization Card */}
        <div style={{ background: '#fff', padding: '24px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <DollarSign color="var(--success)" size={20} /> Time-Cost Trade-Off (Crashing)
          </h3>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: '14px' }}>
            Indirect project overhead = <strong>₹1,500/day</strong>.
          </p>
          <div style={{ padding: '14px', background: '#f0fdf4', borderRadius: '8px', border: '1px solid #bbf7d0', marginBottom: '12px' }}>
            <div style={{ fontSize: '0.8rem', color: '#166534', fontWeight: 700, textTransform: 'uppercase' }}>
              Optimal Point
            </div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#14532d', margin: '4px 0' }}>
              34 Days @ ₹1,18,200
            </div>
            <div style={{ fontSize: '0.82rem', color: '#15803d' }}>
              Crashing Activity A saves ₹1,500 indirect cost at an extra direct cost of only ₹800/day.
            </div>
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
            Further crashing of Activity C, L, or B yields cost slopes above ₹1,500, increasing total project expenditure.
          </div>
        </div>
      </div>

      {/* Terminal Runner Box */}
      <div style={{ background: '#0f172a', color: '#f8fafc', padding: '24px', borderRadius: 'var(--radius-md)' }}>
        <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '10px', color: '#93c5fd' }}>
          💻 Run Quantitative PM Scripts Locally in Terminal:
        </h4>
        <pre style={{ background: '#1e293b', padding: '16px', borderRadius: '8px', fontSize: '0.85rem', overflowX: 'auto', lineHeight: 1.6 }}>
          <code>
{`# 1. PERT / CPM Calculations & Normal CDF Probability
python3 pm_analysis/pert_cpm.py

# 2. Step-by-Step Activity Crashing Schedule
python3 pm_analysis/crashing.py

# 3. Week 5 Status Date Earned Value Management (EVM)
python3 pm_analysis/evm_analysis.py`}
          </code>
        </pre>
      </div>
    </div>
  );
}

