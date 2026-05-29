import React, { useState } from 'react';

const Paywall = ({ onSubscribe, onCancel }) => {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [isRegistering, setIsRegistering] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showCheckout, setShowCheckout] = useState(false);

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!form.email || !form.password || (isRegistering && !form.name)) {
      setError('Please fill in all required fields.');
      return;
    }
    setError('');
    setLoading(true);

    // Simulate database signup / login
    setTimeout(() => {
      setLoading(false);
      setShowCheckout(true);
    }, 1200);
  };

  const handleStartTrial = () => {
    setLoading(true);
    // Simulate App Store / Google Play billing purchase
    setTimeout(() => {
      setLoading(false);
      onSubscribe(); // Update state to Premium
    }, 1500);
  };

  return (
    <div className="paywall-overlay fade-in">
      <div className="paywall-container glass-panel">
        
        {/* Header section */}
        <div className="paywall-header">
          <button className="paywall-close-btn" onClick={onCancel}>✕ Close</button>
          <div className="paywall-badge">WINGSSW PREMIUM</div>
          <h2 className="heading-primary" style={{ margin: '8px 0 4px 0', fontSize: '2.2rem' }}>
            Unlock Elite Skills
          </h2>
          <p style={{ color: 'var(--text-secondary)' }}>Get complete access to the full roadmap and specialized 3D tools.</p>
        </div>

        {/* Dynamic split panels: Benefits vs Register */}
        <div className="paywall-split">
          
          {/* Left panel: Value Props */}
          <div className="paywall-perks">
            <div className="perk-row">
              <span className="perk-icon">🌳</span>
              <div className="perk-info">
                <strong>Advanced Skill Trees</strong>
                <p>Unlock Straddle & Full Planche, Full Front Lever, One-Arm Handstand, and Manna paths.</p>
              </div>
            </div>

            <div className="perk-row">
              <span className="perk-icon">🧬</span>
              <div className="perk-info">
                <strong>Interactive 3D Anatomy Maps</strong>
                <p>Verify exactly which muscle groups fire for every pose. Rotatable wireframe bone structure.</p>
              </div>
            </div>

            <div className="perk-row">
              <span className="perk-icon">📋</span>
              <div className="perk-info">
                <strong>Form Checklists & Cues</strong>
                <p>Learn structural requirements and technique cues written by international calisthenics coaches.</p>
              </div>
            </div>

            <div className="perk-row">
              <span className="perk-icon">🚀</span>
              <div className="perk-info">
                <strong>Custom Programs & Streaks</strong>
                <p>Save multiple training targets, track historical completions, and lock in your streaks.</p>
              </div>
            </div>

            <div className="pricing-info-box">
              <div className="pricing-headline">7-Day Free Trial</div>
              <div className="pricing-subtext">Then $9.99/month. Cancel anytime in account settings.</div>
            </div>
          </div>

          {/* Right panel: Account Signup & Payment */}
          <div className="paywall-checkout-panel">
            {!showCheckout ? (
              <form className="paywall-form glass-panel" onSubmit={handleFormSubmit}>
                <div className="form-toggle-buttons">
                  <button 
                    type="button" 
                    className={`toggle-btn ${isRegistering ? 'active' : ''}`}
                    onClick={() => { setIsRegistering(true); setError(''); }}
                  >
                    Create Account
                  </button>
                  <button 
                    type="button" 
                    className={`toggle-btn ${!isRegistering ? 'active' : ''}`}
                    onClick={() => { setIsRegistering(false); setError(''); }}
                  >
                    Log In
                  </button>
                </div>

                <h3 style={{ margin: '16px 0 8px 0', fontSize: '1.1rem' }}>
                  {isRegistering ? 'Start with a secure account' : 'Welcome back athlete'}
                </h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
                  Required to sync your roadmap progress and manage subscription details.
                </p>

                {error && <div className="form-error-banner">{error}</div>}

                {isRegistering && (
                  <div className="form-group">
                    <label>FULL NAME</label>
                    <input 
                      type="text" 
                      name="name" 
                      placeholder="e.g. Marcus Aurelius" 
                      value={form.name}
                      onChange={handleInputChange}
                    />
                  </div>
                )}

                <div className="form-group">
                  <label>EMAIL ADDRESS</label>
                  <input 
                    type="email" 
                    name="email" 
                    placeholder="e.g. marcus@gmail.com" 
                    value={form.email}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label>PASSWORD</label>
                  <input 
                    type="password" 
                    name="password" 
                    placeholder="••••••••" 
                    value={form.password}
                    onChange={handleInputChange}
                  />
                </div>

                <button 
                  type="submit" 
                  className="glow-button" 
                  style={{ width: '100%', justifyContent: 'center', marginTop: '16px' }}
                  disabled={loading}
                >
                  {loading ? 'Processing...' : isRegistering ? 'Create Account' : 'Log In'}
                </button>
              </form>
            ) : (
              <div className="billing-checkout-view glass-panel fade-in">
                <h3 className="heading-secondary" style={{ fontSize: '1.25rem', marginBottom: '8px' }}>
                  🛡️ Billing Checkout
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
                  Your subscription will manage via <strong>Apple App Store / Google Play Billing</strong>.
                </p>

                <div className="billing-summary-card">
                  <div className="billing-summary-row">
                    <span>WINGSSW Premium Trial</span>
                    <span>7 Days Free</span>
                  </div>
                  <div className="billing-summary-row sub-row">
                    <span>Starting May 28, 2026</span>
                    <span>$0.00</span>
                  </div>
                  <div className="billing-summary-row border-top">
                    <span>Recurring monthly fee</span>
                    <span>$9.99/mo</span>
                  </div>
                </div>

                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: '1.4', margin: '20px 0' }}>
                  By clicking "Start Trial" below, you authorize us to charge $9.99/month starting at the end of your 7-day trial. You can cancel at least 24 hours prior to renewal to prevent charges.
                </div>

                {error && <div className="form-error-banner" style={{ marginBottom: '12px' }}>{error}</div>}

                <button 
                  className="glow-button" 
                  style={{ width: '100%', justifyContent: 'center' }} 
                  onClick={handleStartTrial}
                  disabled={loading}
                >
                  {loading ? 'Activating subscription...' : 'Start 7-Day Free Trial'}
                </button>
                
                <button 
                  className="paywall-back-btn" 
                  onClick={() => setShowCheckout(false)}
                  disabled={loading}
                >
                  ← Modify Account Info
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};

export default Paywall;
