import React, { useState } from 'react';

const Onboarding = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [level, setLevel] = useState('Beginner');
  const [goals, setGoals] = useState([]);
  
  const toggleGoal = (goal) => {
    if (goals.includes(goal)) {
      setGoals(goals.filter(g => g !== goal));
    } else {
      setGoals([...goals, goal]);
    }
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      onComplete({ level, goals });
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  return (
    <div className="onboarding-overlay">
      <div className="onboarding-card glass-panel">
        
        {/* Progress indicators at the top */}
        <div className="onboarding-progress-bar">
          <div className="progress-fill" style={{ width: `${(step / 4) * 100}%` }}></div>
        </div>
        <div className="onboarding-step-indicator">
          Step {step} of 4
        </div>

        {/* Step 1: Welcome Screen */}
        {step === 1 && (
          <div className="onboarding-step fade-in">
            <div className="logo-glow-container">
              <span className="logo-icon">🪶</span>
              <h1 className="heading-primary" style={{ margin: '16px 0 8px 0' }}>WINGSSW</h1>
              <p style={{ color: 'var(--accent-cyan)', fontWeight: '600', letterSpacing: '2px', textTransform: 'uppercase', fontSize: '0.85rem' }}>
                Calisthenics Skill Tree
              </p>
            </div>
            
            <p className="onboarding-welcome-text">
              Welcome to the ultimate calisthenics roadmap. Master your bodyweight, unlock gravity-defying moves, and build a premium physique through structured progression trees.
            </p>

            <div className="onboarding-highlight-box">
              <span style={{ fontSize: '1.2rem' }}>⚡</span>
              <div>
                <strong>Game-like Progression:</strong> Earn progress, visual chimes, and celebrate each skill unlock as you crawl up the trees.
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Level Selection */}
        {step === 2 && (
          <div className="onboarding-step fade-in">
            <h2 className="heading-secondary" style={{ marginBottom: '12px' }}>Choose Your Starting Point</h2>
            <p className="step-subtitle">This filters your recommended starting nodes in the trees.</p>
            
            <div className="option-selectors" style={{ marginTop: '24px' }}>
              {[
                { name: 'Beginner', desc: 'Can do < 5 pullups, < 10 pushups. New to straight-arm training.' },
                { name: 'Intermediate', desc: 'Can do 8+ pullups, 15+ pushups. Have attempted Crow Pose or L-Sit.' },
                { name: 'Advanced', desc: 'Can do chest-to-bar pullups, clean wall handstands. Ready for Planche/Lever work.' }
              ].map(opt => (
                <div 
                  key={opt.name} 
                  className={`level-option glass-panel ${level === opt.name ? 'selected' : ''}`}
                  onClick={() => setLevel(opt.name)}
                >
                  <div className="level-header">
                    <span className="level-title">{opt.name}</span>
                    <span className="radio-dot"></span>
                  </div>
                  <p className="level-desc">{opt.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Goal Selection */}
        {step === 3 && (
          <div className="onboarding-step fade-in">
            <h2 className="heading-secondary" style={{ marginBottom: '12px' }}>Select Target Skills</h2>
            <p className="step-subtitle">Pick the movements you want to unlock (select all that apply).</p>
            
            <div className="goals-grid" style={{ marginTop: '24px' }}>
              {[
                { id: 'hs', name: 'Freestanding Handstand', desc: 'Handstand & Balance', icon: '🤸' },
                { id: 'pl', name: 'Full Planche', desc: 'Horizontal Push Power', icon: '🦅' },
                { id: 'fl', name: 'Full Front Lever', desc: 'Straight-Arm Lat Pull', icon: '🔗' },
                { id: 'mu', name: 'Bar Muscle-Up', desc: 'Explosive Pull-to-Push', icon: '🚀' },
                { id: 'ls', name: 'L-Sit & Manna', desc: 'Active Compression & Core', icon: '📐' }
              ].map(opt => {
                const isSelected = goals.includes(opt.id);
                return (
                  <div 
                    key={opt.id} 
                    className={`goal-item glass-panel ${isSelected ? 'selected' : ''}`}
                    onClick={() => toggleGoal(opt.id)}
                  >
                    <div className="goal-icon">{opt.icon}</div>
                    <div className="goal-info">
                      <div className="goal-name">{opt.name}</div>
                      <div className="goal-desc">{opt.desc}</div>
                    </div>
                    <div className="checkbox-box">
                      {isSelected && <span className="checkmark-icon">✓</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 4: The Five Pillars Guide */}
        {step === 4 && (
          <div className="onboarding-step fade-in">
            <h2 className="heading-secondary" style={{ marginBottom: '8px' }}>The Five Pillars</h2>
            <p className="step-subtitle">How we divide your bodyweight training disciplines.</p>

            <div className="pillars-showcase" style={{ marginTop: '20px' }}>
              {[
                { name: 'Balance & Core', desc: 'Handstand, Crow, Press, One-arm alignment.', color: 'var(--accent-cyan)' },
                { name: 'Pushing', desc: 'Planche progression, straight-arm chest & bicep conditioning.', color: 'var(--accent-purple)' },
                { name: 'Pulling', desc: 'Front Lever, Muscle-Up, scapular retraction & lats.', color: 'var(--accent-teal)' },
                { name: 'Vertical Pushing', desc: 'Pike pushups, Handstand pushups, overhead press.', color: 'var(--accent-red)' },
                { name: 'Leg Control & Flex', desc: 'L-sit, V-sit, Manna, core compression & leg lifts.', color: 'var(--accent-gold)' }
              ].map(pillar => (
                <div key={pillar.name} className="pillar-row glass-panel">
                  <div className="pillar-color-indicator" style={{ background: pillar.color }}></div>
                  <div className="pillar-row-info">
                    <div className="pillar-row-name" style={{ color: pillar.color }}>{pillar.name}</div>
                    <div className="pillar-row-desc">{pillar.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Navigation Action Buttons */}
        <div className="onboarding-footer" style={{ marginTop: '30px' }}>
          {step > 1 ? (
            <button className="glow-button-secondary" onClick={handleBack}>
              Back
            </button>
          ) : (
            <div></div> // spacing spacer
          )}
          
          <button className="glow-button" onClick={handleNext}>
            {step === 4 ? 'Enter Wingssw' : 'Continue'} →
          </button>
        </div>

      </div>
    </div>
  );
};

export default Onboarding;
