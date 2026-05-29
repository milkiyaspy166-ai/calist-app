import React, { useState, useEffect } from 'react';
import { SKILLS } from './SkillTree';

const Compliance = ({ onBack, completedSkills }) => {
  const [logs, setLogs] = useState([
    { id: 1, date: '2026-05-28', skillId: 'hs-crow', duration: 15, sets: 4, notes: 'Felt good balance. Wrists are warming up properly.' },
    { id: 2, date: '2026-05-27', skillId: 'fl-scap', duration: 10, sets: 3, notes: 'Focused on scapula depression. Straight arm lockout preserved.' }
  ]);

  const [form, setForm] = useState({
    skillId: 'hs-crow',
    duration: 15,
    sets: 3,
    notes: '',
    date: new Date().toISOString().split('T')[0]
  });

  // Load logs from localStorage on mount
  useEffect(() => {
    const savedLogs = localStorage.getItem('wingssw_compliance_logs');
    if (savedLogs) {
      setLogs(JSON.parse(savedLogs));
    }
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.duration || !form.sets) return;

    const newLog = {
      id: Date.now(),
      date: form.date,
      skillId: form.skillId,
      duration: parseInt(form.duration),
      sets: parseInt(form.sets),
      notes: form.notes
    };

    const updatedLogs = [newLog, ...logs];
    setLogs(updatedLogs);
    localStorage.setItem('wingssw_compliance_logs', JSON.stringify(updatedLogs));

    // Reset notes
    setForm({
      ...form,
      notes: '',
      date: new Date().toISOString().split('T')[0]
    });
  };

  // Calculate stats
  const totalMinutes = logs.reduce((sum, log) => sum + log.duration, 0);
  const totalHours = (totalMinutes / 60).toFixed(1);
  const targetHours = 5.0; // weekly target
  const complianceRate = Math.min(Math.round((totalHours / targetHours) * 100), 100);

  return (
    <div className="compliance-container fade-in">
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
        <button className="back-to-articles-btn" style={{ margin: 0 }} onClick={onBack}>
          ← Back to Dashboard
        </button>
        <h2 className="heading-secondary">Practice Compliance & Logs</h2>
      </div>

      <div className="dashboard-stats-grid" style={{ marginBottom: '24px' }}>
        
        {/* Compliance Rate Card */}
        <div className="stat-card glass-panel flex-row">
          <div className="completion-ring-container">
            <svg className="dash-circle" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(61,43,31,0.02)" strokeWidth="6" />
              <circle 
                cx="50" 
                cy="50" 
                r="42" 
                fill="none" 
                stroke="var(--accent-teal)" 
                strokeWidth="6"
                strokeDasharray="263.8"
                strokeDashoffset={263.8 - (263.8 * complianceRate) / 100}
                strokeLinecap="round"
                style={{ transition: 'stroke-dashoffset 1s ease' }}
              />
            </svg>
            <div className="ring-percentage">{complianceRate}%</div>
          </div>
          <div className="stat-info">
            <div className="stat-label">WEEKLY COMPLIANCE INDEX</div>
            <div className="stat-value">{complianceRate}% Completed</div>
            <div className="stat-subtext" style={{ color: 'var(--accent-teal)' }}>
              Target: {targetHours} hours / week
            </div>
          </div>
        </div>

        {/* Time Logged Card */}
        <div className="stat-card glass-panel flex-row">
          <div className="streak-icon-box" style={{ background: 'rgba(29, 158, 117, 0.06)', borderColor: 'rgba(29, 158, 117, 0.25)' }}>
            <span className="streak-fire" style={{ filter: 'none' }}>⏱️</span>
          </div>
          <div className="stat-info">
            <div className="stat-label">TOTAL TIME LOGGED</div>
            <div className="stat-value">{totalHours} Hours</div>
            <div className="stat-subtext">{totalMinutes} total minutes completed</div>
          </div>
        </div>

      </div>

      <div className="dashboard-content-grid">
        
        {/* Log workout form */}
        <div className="dashboard-column flex-1">
          <div className="daily-checklist-card glass-panel" style={{ padding: '24px' }}>
            <h3 className="heading-secondary" style={{ marginBottom: '16px', fontSize: '1.25rem' }}>
              ✍️ Log Practice Session
            </h3>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              
              <div className="form-group">
                <label>SKILL TRAINED</label>
                <select 
                  name="skillId" 
                  value={form.skillId} 
                  onChange={handleChange}
                  style={{
                    background: 'var(--bg-deep)',
                    border: '1px solid var(--border-color)',
                    color: 'var(--text-primary)',
                    padding: '10px',
                    borderRadius: '8px',
                    fontFamily: 'inherit'
                  }}
                >
                  {SKILLS.map(skill => (
                    <option key={skill.id} value={skill.id}>
                      {skill.name} ({skill.pillar})
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'flex', gap: '12px' }}>
                <div className="form-group" style={{ flex: 1 }}>
                  <label>DURATION (MINUTES)</label>
                  <input 
                    type="number" 
                    name="duration" 
                    min="1"
                    value={form.duration} 
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label>SETS COMPLETED</label>
                  <input 
                    type="number" 
                    name="sets" 
                    min="1"
                    value={form.sets} 
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>DATE</label>
                <input 
                  type="date" 
                  name="date" 
                  value={form.date} 
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>SESSION NOTES / CUES</label>
                <textarea 
                  name="notes" 
                  placeholder="How did the form feel? E.g., locked elbows, solid core..."
                  value={form.notes} 
                  onChange={handleChange}
                  style={{
                    background: 'var(--bg-deep)',
                    border: '1px solid var(--border-color)',
                    color: 'var(--text-primary)',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    fontFamily: 'inherit',
                    minHeight: '80px',
                    resize: 'vertical'
                  }}
                />
              </div>

              <button type="submit" className="glow-button" style={{ justifyContent: 'center', marginTop: '10px' }}>
                Log Workout
              </button>

            </form>
          </div>
        </div>

        {/* History timeline logs */}
        <div className="dashboard-column flex-2">
          <h3 className="heading-secondary" style={{ marginBottom: '16px' }}>
            📅 Practice History
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {logs.length === 0 ? (
              <div className="empty-state glass-panel">
                No sessions logged yet. Use the form to log your first practice!
              </div>
            ) : (
              logs.map(log => {
                const skill = SKILLS.find(s => s.id === log.skillId) || { name: 'Unknown Skill', pillar: 'General' };
                return (
                  <div key={log.id} className="focus-node-card glass-panel" style={{ cursor: 'default' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h4 className="node-card-title">{skill.name}</h4>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{log.date}</span>
                      </div>
                      
                      <div style={{ display: 'flex', gap: '12px', fontSize: '0.8rem', color: 'var(--accent-orange)', fontWeight: '600' }}>
                        <span>⏱️ {log.duration} min</span>
                        <span>🏋️ {log.sets} sets</span>
                      </div>

                      {log.notes && (
                        <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '6px', fontStyle: 'italic', borderLeft: '2px solid var(--border-color)', paddingLeft: '8px' }}>
                          "{log.notes}"
                        </p>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Compliance;
