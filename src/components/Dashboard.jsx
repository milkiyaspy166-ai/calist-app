import React from 'react';
import { SKILLS } from './SkillTree';

const Dashboard = ({ completedSkills, activeTrainings, onNavigateToTree, onNavigateToCompliance }) => {
  const totalSkillsCount = SKILLS.length;
  const completedCount = completedSkills.length;
  const completionPercentage = Math.round((completedCount / totalSkillsCount) * 100);
  
  // Calculate streak based on completed nodes (mocked)
  const currentStreak = completedSkills.length > 0 ? Math.min(completedSkills.length * 2 + 1, 14) : 0;

  // Active training nodes details
  const activeNodes = SKILLS.filter(s => activeTrainings.includes(s.id));
  // Recommended next nodes: available to train but not completed yet
  const recommendedNodes = SKILLS.filter(s => {
    const isCompleted = completedSkills.includes(s.id);
    const prereqsMet = s.prerequisites.length === 0 || s.prerequisites.every(pId => completedSkills.includes(pId));
    return !isCompleted && prereqsMet;
  }).slice(0, 3);

  return (
    <div className="dashboard-container fade-in">
      
      {/* Top Header stats */}
      <div className="dashboard-stats-grid">
        
        {/* Stat 1: Completion Ring */}
        <div className="stat-card glass-panel flex-row" onClick={onNavigateToTree} style={{ cursor: 'pointer' }}>
          <div className="completion-ring-container">
            <svg className="dash-circle" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.02)" strokeWidth="6" />
              <circle 
                cx="50" 
                cy="50" 
                r="42" 
                fill="none" 
                stroke="var(--accent-cyan)" 
                strokeWidth="6"
                strokeDasharray="263.8"
                strokeDashoffset={263.8 - (263.8 * completionPercentage) / 100}
                strokeLinecap="round"
                style={{ filter: 'drop-shadow(0 0 4px var(--accent-cyan-glow))', transition: 'stroke-dashoffset 1s ease' }}
              />
            </svg>
            <div className="ring-percentage">{completionPercentage}%</div>
          </div>
          <div className="stat-info">
            <div className="stat-label">ROADMAP COMPLETED</div>
            <div className="stat-value">{completedCount} / {totalSkillsCount} Skills</div>
            <div className="stat-subtext" style={{ color: 'var(--accent-cyan)' }}>
              {totalSkillsCount - completedCount} skills remaining
            </div>
          </div>
        </div>

        {/* Stat 2: Training Streak */}
        <div className="stat-card glass-panel flex-row">
          <div className="streak-icon-box">
            <span className="streak-fire">🔥</span>
            <div className="streak-num">{currentStreak}</div>
          </div>
          <div className="stat-info">
            <div className="stat-label">TRAINING STREAK</div>
            <div className="stat-value">{currentStreak} Days Active</div>
            <div className="stat-subtext">Keep unlocking skills to grow your streak!</div>
          </div>
        </div>

        {/* Stat 3: Weekly Activity */}
        <div className="stat-card glass-panel" onClick={onNavigateToCompliance} style={{ cursor: 'pointer' }}>
          <div className="stat-label" style={{ marginBottom: '8px' }}>WEEKLY PRACTICE COMPLIANCE</div>
          <div className="weekly-chart">
            {[
              { day: 'Mon', h: '80%', active: true },
              { day: 'Tue', h: '40%', active: true },
              { day: 'Wed', h: '60%', active: true },
              { day: 'Thu', h: '90%', active: true },
              { day: 'Fri', h: '25%', active: false },
              { day: 'Sat', h: '0%', active: false },
              { day: 'Sun', h: '0%', active: false }
            ].map((d, index) => (
              <div key={index} className="chart-bar-col">
                <div className="bar-wrapper">
                  <div 
                    className="bar-fill" 
                    style={{ 
                      height: d.h, 
                      background: d.active ? 'var(--grad-purple)' : 'rgba(255,255,255,0.05)',
                      boxShadow: d.active ? '0 0 10px rgba(181, 23, 158, 0.3)' : 'none'
                    }}
                  ></div>
                </div>
                <span className="bar-label">{d.day}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Main Grid: Active Targets & Daily Checklist */}
      <div className="dashboard-content-grid">
        
        {/* Left Column: Active Targets */}
        <div className="dashboard-column flex-2">
          <h3 className="heading-secondary" style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            🎯 Current Focus Nodes
          </h3>
          
          <div className="focus-nodes-list">
            {activeNodes.length === 0 ? (
              <div className="empty-state glass-panel">
                <p>No active skill target selected.</p>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  Navigate to the Skill Tree, select a node, and start your training focus.
                </p>
                <button className="glow-button" style={{ marginTop: '16px' }} onClick={onNavigateToTree}>
                  Explore Skill Tree
                </button>
              </div>
            ) : (
              activeNodes.map(node => (
                <div key={node.id} className="focus-node-card glass-panel" onClick={onNavigateToTree}>
                  <div className="node-icon-title">
                    <span className="dot-active pulse-dot"></span>
                    <div>
                      <h4 className="node-card-title">{node.name}</h4>
                      <span className="badge badge-cyan" style={{ fontSize: '0.65rem', marginTop: '2px' }}>{node.pillar}</span>
                    </div>
                  </div>
                  <div className="node-metrics-preview">
                    <div className="metric-box">
                      <span className="metric-lbl">Level</span>
                      <span className="metric-val">{node.level}</span>
                    </div>
                    <div className="metric-box">
                      <span className="metric-lbl">Form Checklist</span>
                      <span className="metric-val">0 / {node.checklist.length}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Recommended next skills */}
          <h3 className="heading-secondary" style={{ margin: '24px 0 16px 0' }}>
            ⚡ Recommended Next Steps
          </h3>
          <div className="recommended-nodes-grid">
            {recommendedNodes.map(node => {
              let tagColor = 'badge-cyan';
              if (node.pillar === 'Pushing') tagColor = 'badge-purple';
              if (node.pillar === 'Pulling') tagColor = 'badge-teal';
              if (node.pillar === 'Vertical Pushing') tagColor = 'badge-red';
              if (node.pillar === 'Leg Control & Flex') tagColor = 'badge-gold';

              return (
                <div key={node.id} className="recommended-card glass-panel" onClick={onNavigateToTree}>
                  <div className="reco-header">
                    <span className={`badge ${tagColor}`}>{node.pillar}</span>
                    {node.premium && <span className="premium-tag">⭐</span>}
                  </div>
                  <h4 className="reco-title">{node.name}</h4>
                  <p className="reco-desc">{node.description.slice(0, 70)}...</p>
                  <div className="reco-footer">
                    <span>{node.level}</span>
                    <span className="reco-arrow">→</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Daily Targets Checklist */}
        <div className="dashboard-column flex-1">
          <div className="daily-checklist-card glass-panel">
            <h3 className="heading-secondary" style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '12px', marginBottom: '16px' }}>
              📝 Daily Routine
            </h3>
            
            <div className="daily-checklist-items">
              {[
                { text: 'Dynamic warm-up & wrist prep (10 min)', checked: true },
                { text: 'Freestanding Handstand balance holds (15 min)', checked: false },
                { text: 'Primary focus skill volume sets (3-5 sets)', checked: false },
                { text: 'Core compression & hollow body accessory (3 sets)', checked: false },
                { text: 'Cool-down wrist & shoulder stretches (10 min)', checked: false }
              ].map((item, idx) => (
                <label key={idx} className="daily-checkbox-label">
                  <input type="checkbox" defaultChecked={item.checked} />
                  <span className="custom-checkbox"></span>
                  <span className="checklist-text">{item.text}</span>
                </label>
              ))}
            </div>

            <div className="motivational-banner" style={{ marginTop: '24px' }}>
              <div className="banner-glow-bg"></div>
              <div className="banner-content">
                <strong>💡 TRAINING CUE</strong>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  "Protraction and depression are your shields. Keep your shoulders pushed down and chest rounded in planche leans."
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Dashboard;
