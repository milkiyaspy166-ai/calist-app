import React, { useState } from 'react';

const ARTICLES = [
  {
    id: 'art-warmup',
    title: 'The Essential Calisthenics Warm-Up',
    category: 'Foundations',
    readTime: '6 min read',
    summary: 'Straight-arm training puts extreme force on wrists, elbows, and shoulders. Learn how to protect your joints before loading them.',
    content: 'Straight-arm movements (like Planche and Front Lever) generate enormous torque at the shoulder joint and load the biceps tendons in a fully extended position. This requires a dedicated joint preparation routine.\n\n1. Wrist Circles & Extensions: Perform 15 repetitions in each direction. Follow with dynamic wrist stretch holds on all fours.\n2. Scapular Shrugs: Active hanging shrugs and plank shrugs to warm up the traps, serratus anterior, and rhomboids.\n3. Elbow conditioning: Dynamic pushups and light band pull-aparts to stimulate blood flow in the tendons.\n4. Hollow Body holds: 3 sets of 20 seconds to activate the core and establish the correct spinal positioning.'
  },
  {
    id: 'art-planche',
    title: 'Demystifying the Planche Lean',
    category: 'Pushing',
    readTime: '8 min read',
    summary: 'The Planche Lean is the most critical foundation for the planche. If done wrong, it will delay your progress by months.',
    content: 'Most beginners make the mistake of leaning forward while letting their shoulders sag or their lower back arch. In a correct Planche Lean:\n\n1. Scapula must be fully PROTRACTED (pushing the floor away, rounding the upper back).\n2. Scapula must be DEPRESSED (pulling shoulders away from ears, lengthening the neck).\n3. Pelvis must be in Posterior Pelvic Tilt (PPT) (squeeze glutes, pull pubic bone up towards belly button, eliminating lower back arch).\n4. Elbow pits must be rotated forward (external shoulder rotation), locking the joints completely.'
  },
  {
    id: 'art-handstand',
    title: 'Mastering Handstand Balance',
    category: 'Balance & Core',
    readTime: '10 min read',
    summary: 'Balance upside down is not a passive state. Learn the active adjustments of the fingers and wrists that keep you vertical.',
    content: 'Balancing in a freestanding handstand requires active corrections. Think of your hands as feet: your heels are the palms, and your toes are your fingertips.\n\n- Under-balancing (falling back to feet): Push through the palms and shoulders.\n- Over-balancing (falling forward to arch/bridge): Clamp the fingertips hard into the ground.\n- Proper shoulder shrugging: Elevate your shoulders up to your ears. This provides a solid skeletal frame that minimizes muscle fatigue.\n- Squeeze the legs: Loose legs wobble, throwing off your balance. Keep your toes pointed and thighs locked.'
  }
];

const GLOSSARY = [
  {
    term: 'Scapular Protraction',
    definition: 'Moving the shoulder blades away from the spine, rounding the upper back. Crucial for Planche and L-Sit support.',
    icon: '🛡️'
  },
  {
    term: 'Scapular Retraction',
    definition: 'Pulling the shoulder blades together towards the spine, pinching them. Crucial for starting Front Levers and Pullups.',
    icon: '👐'
  },
  {
    term: 'Scapular Depression',
    definition: 'Pushing the shoulders downwards away from the ears. Creates a stable base and protects neck nerves.',
    icon: '⬇️'
  },
  {
    term: 'Scapular Elevation',
    definition: 'Shrugging the shoulders upwards towards the ears. Critical for handstand stability and locking overhead.',
    icon: '⬆️'
  },
  {
    term: 'Posterior Pelvic Tilt (PPT)',
    definition: 'Tucking the pelvis under, flattening the lumbar spine. Performed by contracting abs and glutes to keep the body straight.',
    icon: '🍑'
  },
  {
    term: 'False Grip',
    definition: 'Placing the wrist on top of the bar or ring rather than hanging below it. Crucial for transitioning from pull to push in Muscle-Ups.',
    icon: '✊'
  },
  {
    term: 'Straight-Arm Strength',
    definition: 'Static force generated while elbows are fully locked. Relies on connective tissue (tendons/ligaments) and antagonist muscle pairings.',
    icon: '💪'
  }
];

const Guides = () => {
  const [activeTab, setActiveTab] = useState('tutorials');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState(null);

  const filteredGlossary = GLOSSARY.filter(item => 
    item.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.definition.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="guides-container fade-in">
      <div className="guides-nav-tabs">
        <button 
          className={`guide-tab-btn ${activeTab === 'tutorials' ? 'active' : ''}`}
          onClick={() => { setActiveTab('tutorials'); setSelectedArticle(null); }}
        >
          📖 Tutorials & Guides
        </button>
        <button 
          className={`guide-tab-btn ${activeTab === 'glossary' ? 'active' : ''}`}
          onClick={() => setActiveTab('glossary')}
        >
          🔍 Terminology glossary
        </button>
      </div>

      {activeTab === 'tutorials' && (
        <div className="guides-content-panel">
          {!selectedArticle ? (
            <div className="articles-list-grid">
              {ARTICLES.map(art => (
                <div key={art.id} className="article-card glass-panel" onClick={() => setSelectedArticle(art)}>
                  <div className="art-header">
                    <span className="badge badge-purple">{art.category}</span>
                    <span className="read-time">{art.readTime}</span>
                  </div>
                  <h3 className="art-title">{art.title}</h3>
                  <p className="art-summary">{art.summary}</p>
                  <span className="read-more-lnk">Read Tutorial →</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="article-expanded-view glass-panel fade-in">
              <button className="back-to-articles-btn" onClick={() => setSelectedArticle(null)}>
                ← Back to Tutorials
              </button>
              <div className="expanded-art-header">
                <span className="badge badge-purple">{selectedArticle.category}</span>
                <span className="read-time">{selectedArticle.readTime}</span>
              </div>
              <h2 className="heading-secondary" style={{ fontSize: '2rem', margin: '12px 0 20px 0' }}>
                {selectedArticle.title}
              </h2>
              <div className="expanded-art-body">
                {selectedArticle.content.split('\n\n').map((para, idx) => (
                  <p key={idx} style={{ marginBottom: '16px', lineHeight: '1.7', color: 'var(--text-secondary)' }}>
                    {para}
                  </p>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'glossary' && (
        <div className="guides-content-panel">
          <div className="search-bar-container">
            <input 
              type="text" 
              className="glossary-search-input"
              placeholder="Search terminology (e.g. PPT, Scapula, False Grip)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="glossary-items-grid">
            {filteredGlossary.length === 0 ? (
              <div className="empty-search-state">
                No glossary terms match your search.
              </div>
            ) : (
              filteredGlossary.map((item, index) => (
                <div key={index} className="glossary-card glass-panel">
                  <div className="glossary-term-header">
                    <span className="glossary-icon">{item.icon}</span>
                    <h4 className="glossary-term">{item.term}</h4>
                  </div>
                  <p className="glossary-definition">{item.definition}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Guides;
