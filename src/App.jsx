import React, { useState, useEffect, useRef } from 'react';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import SkillTree, { SKILLS } from './components/SkillTree';
import Guides from './components/Guides';
import Paywall from './components/Paywall';
import UnlockModal from './components/UnlockModal';
import Compliance from './components/Compliance';

// Starting baseline skills unlocked by default
const INITIAL_COMPLETED = [];
const INITIAL_ACTIVE = ['hs-crow', 'pl-lean', 'fl-scap'];

const App = () => {
  const [screen, setScreen] = useState('onboarding');
  const [user, setUser] = useState(null);
  const [completedSkills, setCompletedSkills] = useState(INITIAL_COMPLETED);
  const [activeTrainings, setActiveTrainings] = useState(INITIAL_ACTIVE);
  const [activeUnlockCelebration, setActiveUnlockCelebration] = useState(null);
  const [showPaywall, setShowPaywall] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [isDarkTheme, setIsDarkTheme] = useState(() => {
    const saved = localStorage.getItem('wingssw_theme');
    return saved === 'dark';
  });
  const canvasRef = useRef(null);

  // 1. Sync state from localStorage on load
  useEffect(() => {
    const savedUser = localStorage.getItem('wingssw_user');
    const savedCompleted = localStorage.getItem('wingssw_completed');
    const savedActive = localStorage.getItem('wingssw_active');
    const savedTheme = localStorage.getItem('wingssw_theme');

    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setScreen('dashboard');
    }
    if (savedCompleted) {
      setCompletedSkills(JSON.parse(savedCompleted));
    }
    if (savedActive) {
      setActiveTrainings(JSON.parse(savedActive));
    }
    if (savedTheme === 'dark') {
      document.body.classList.add('dark');
      setIsDarkTheme(true);
    } else {
      document.body.classList.remove('dark');
      setIsDarkTheme(false);
    }
  }, []);

  // Save states helper
  const saveUserData = (updatedUser, updatedCompleted, updatedActive) => {
    if (updatedUser) {
      setUser(updatedUser);
      localStorage.setItem('wingssw_user', JSON.stringify(updatedUser));
    }
    if (updatedCompleted) {
      setCompletedSkills(updatedCompleted);
      localStorage.setItem('wingssw_completed', JSON.stringify(updatedCompleted));
    }
    if (updatedActive) {
      setActiveTrainings(updatedActive);
      localStorage.setItem('wingssw_active', JSON.stringify(updatedActive));
    }
  };

  // 2. High-performance floating background star/dust particle loop
  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const stars = [];
    const count = 75;
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: 0.5 + Math.random() * 1.5,
        speedX: -0.05 + Math.random() * 0.1,
        speedY: -0.05 + Math.random() * 0.1,
        alpha: 0.1 + Math.random() * 0.7,
        alphaSpeed: 0.002 + Math.random() * 0.005,
        growth: true
      });
    }

    let frameId;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      stars.forEach(s => {
        s.x += s.speedX;
        s.y += s.speedY;

        // Wrap around borders
        if (s.x < 0) s.x = canvas.width;
        if (s.x > canvas.width) s.x = 0;
        if (s.y < 0) s.y = canvas.height;
        if (s.y > canvas.height) s.y = 0;

        // Pulse alpha
        if (s.growth) {
          s.alpha += s.alphaSpeed;
          if (s.alpha >= 0.8) s.growth = false;
        } else {
          s.alpha -= s.alphaSpeed;
          if (s.alpha <= 0.1) s.growth = true;
        }

        ctx.fillStyle = `rgba(216, 90, 48, ${s.alpha * 0.4})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.shadowBlur = 2;
        ctx.shadowColor = '#EF9F27';
        ctx.fill();
      });

      frameId = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [screen]);

  // 3. User onboarding completion
  const handleOnboardingComplete = (data) => {
    const newUser = {
      name: 'Guest Athlete',
      email: '',
      level: data.level,
      goals: data.goals,
      isPremium: false,
    };
    saveUserData(newUser, INITIAL_COMPLETED, INITIAL_ACTIVE);
    setScreen('dashboard');
  };

  // 4. Node selection / complete / active training
  const handleSelectNodeAction = (skill, actionType) => {
    if (skill.premium && (!user || !user.isPremium)) {
      setShowPaywall(true);
      return;
    }

    if (actionType === 'unlock') {
      // Add to completed, remove from active if it was there
      const newCompleted = [...completedSkills, skill.id];
      const newActive = activeTrainings.filter(id => id !== skill.id);
      
      saveUserData(null, newCompleted, newActive);
      setActiveUnlockCelebration(skill); // Triggers visual celebration
    }
  };

  // 5. Subscription triggers
  const handleSubscribe = () => {
    const updatedUser = { ...user, isPremium: true };
    saveUserData(updatedUser, null, null);
    setShowPaywall(false);
  };

  // Theme toggle
  const toggleTheme = () => {
    const newTheme = !isDarkTheme;
    setIsDarkTheme(newTheme);
    if (newTheme) {
      document.body.classList.add('dark');
      localStorage.setItem('wingssw_theme', 'dark');
    } else {
      document.body.classList.remove('dark');
      localStorage.setItem('wingssw_theme', 'light');
    }
  };

  const handleCancelSubscription = () => {
    const updatedUser = { ...user, isPremium: false };
    saveUserData(updatedUser, null, null);
    setShowSettings(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('wingssw_user');
    localStorage.removeItem('wingssw_completed');
    localStorage.removeItem('wingssw_active');
    setUser(null);
    setCompletedSkills(INITIAL_COMPLETED);
    setActiveTrainings(INITIAL_ACTIVE);
    setScreen('onboarding');
    setShowSettings(false);
  };

  return (
    <div className="app-root-container">
      {/* 3D background elements */}
      <div className="bg-glow-container">
        <div className="bg-glow-orb orb-1"></div>
        <div className="bg-glow-orb orb-2"></div>
        <div className="bg-glow-orb orb-3"></div>
      </div>
      <canvas ref={canvasRef} className="dust-canvas" />

      {/* Main layout header */}
      {screen !== 'onboarding' && (
        <header className="app-nav-header glass-panel">
          <div className="header-logo" onClick={() => setScreen('dashboard')}>
            <span className="logo-emoji">🪶</span>
            <span className="logo-text">WINGSSW</span>
          </div>

          <nav className="header-nav-menu">
            <button 
              className={`nav-menu-item ${screen === 'dashboard' ? 'active' : ''}`}
              onClick={() => setScreen('dashboard')}
            >
              Dashboard
            </button>
            <button 
              className={`nav-menu-item ${screen === 'tree' ? 'active' : ''}`}
              onClick={() => setScreen('tree')}
            >
              Skill Tree
            </button>
            <button 
              className={`nav-menu-item ${screen === 'guides' ? 'active' : ''}`}
              onClick={() => setScreen('guides')}
            >
              Tutorials
            </button>
            <button 
              className={`nav-menu-item ${screen === 'compliance' ? 'active' : ''}`}
              onClick={() => setScreen('compliance')}
            >
              Compliance
            </button>
          </nav>

          <div className="header-user-actions">
            {user?.isPremium ? (
              <span className="user-premium-tag" onClick={() => setShowSettings(true)}>
                ⭐ PREMIUM
              </span>
            ) : (
              <button className="glow-button" style={{ padding: '6px 16px', fontSize: '0.8rem' }} onClick={() => setShowPaywall(true)}>
                Upgrade
              </button>
            )}

            <button className="user-settings-btn" onClick={() => setShowSettings(true)} title="Manage Account">
              ⚙️
            </button>
          </div>
        </header>
      )}

      {/* Primary Screens router */}
      <main className="app-main-content">
        {screen === 'onboarding' && (
          <Onboarding onComplete={handleOnboardingComplete} />
        )}
        
        {screen === 'dashboard' && (
          <Dashboard 
            completedSkills={completedSkills} 
            activeTrainings={activeTrainings}
            onNavigateToTree={() => setScreen('tree')}
            onNavigateToCompliance={() => setScreen('compliance')}
          />
        )}

        {screen === 'tree' && (
          <SkillTree 
            completedSkills={completedSkills}
            activeTrainings={activeTrainings}
            unlockedSkills={[]}
            onSelectNode={handleSelectNodeAction}
          />
        )}

        {screen === 'guides' && (
          <Guides />
        )}

        {screen === 'compliance' && (
          <Compliance />
        )}
      </main>

      {/* Paywall Overlay */}
      {showPaywall && (
        <Paywall 
          onSubscribe={handleSubscribe} 
          onCancel={() => setShowPaywall(false)} 
        />
      )}

      {/* Celebration Unlock Modal */}
      {activeUnlockCelebration && (
        <UnlockModal 
          skill={activeUnlockCelebration} 
          onClose={() => setActiveUnlockCelebration(null)} 
        />
      )}

      {/* Account Settings Modal */}
      {showSettings && (
        <div className="settings-modal-overlay fade-in">
          <div className="settings-modal glass-panel">
            <div className="settings-header">
              <h3 className="heading-secondary">Account Settings</h3>
              <button className="close-btn" onClick={() => setShowSettings(false)}>✕</button>
            </div>
            
            <div className="settings-body" style={{ marginTop: '20px' }}>
              <div className="settings-row">
                <span>Athlete Tier</span>
                <strong>{user?.isPremium ? 'Premium Access (Active Trial)' : 'Free Roadmap'}</strong>
              </div>
              <div className="settings-row">
                <span>Starting Level</span>
                <span>{user?.level}</span>
              </div>
              <div className="settings-row">
                <span>Skills Unlocked</span>
                <span>{completedSkills.length} mastered</span>
              </div>

              {user?.isPremium && (
                <div className="subscription-manage-card">
                  <h5>Active Monthly Plan</h5>
                  <p>7-Day Free Trial started. Auto-renews at $9.99/mo on June 4, 2026.</p>
                  <button className="cancel-sub-btn" onClick={handleCancelSubscription}>
                    Cancel Subscription Trial
                  </button>
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '24px' }}>
                <button className="logout-btn" onClick={handleLogout}>
                  Reset Progress & Log Out
                </button>
                <button className="glow-button-secondary" style={{ justifyContent: 'center' }} onClick={() => setShowSettings(false)}>
                  Close Settings
                </button>
                <button className="glow-button-secondary" onClick={toggleTheme} style={{ justifyContent: 'center' }}>
                  Switch to {isDarkTheme ? 'Light' : 'Dark'} Theme
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="footer-brand">
        © 2026 Wingssw. Inspired by elite calisthenics roadmaps.
      </footer>
    </div>
  );
};

export default App;
