import React, { useEffect, useRef } from 'react';

const UnlockModal = ({ skill, onClose }) => {
  const canvasRef = useRef(null);

  // Play synthesized retro-futuristic chime using Web Audio API on mount
  useEffect(() => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const audioCtx = new AudioContext();

      const playTone = (freq, startTime, duration, type = 'sine') => {
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        osc.type = type;
        osc.frequency.setValueAtTime(freq, startTime);
        
        // Pitch sweep up slightly for extra lift
        osc.frequency.exponentialRampToValueAtTime(freq * 1.05, startTime + duration);

        gainNode.gain.setValueAtTime(0.15, startTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + duration - 0.05);

        osc.start(startTime);
        osc.stop(startTime + duration);
      };

      const now = audioCtx.currentTime;
      // Arpeggiated C major 9 chord with premium clean sine waves
      playTone(261.63, now, 0.4, 'sine');       // C4 (warm base)
      playTone(329.63, now + 0.1, 0.4, 'sine'); // E4
      playTone(392.00, now + 0.2, 0.5, 'sine'); // G4
      playTone(523.25, now + 0.3, 0.6, 'sine'); // C5
      playTone(659.25, now + 0.4, 0.8, 'sine'); // E5 (bright climax)
      playTone(987.77, now + 0.55, 1.2, 'sine'); // B5 (dreamy major 7 / 9 feel)
    } catch (e) {
      console.warn("Audio Context blocked by browser autoplay security:", e);
    }
  }, []);

  // Particle explosion animation loop
  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    // Resize canvas
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles = [];
    const colors = ['#00F2FE', '#00E5FF', '#F355DA', '#7000FF', '#FFB300', '#FF416C'];

    // Spawn feather sparks
    const particleCount = 120;
    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 6;
      particles.push({
        x: canvas.width / 2,
        y: canvas.height / 2 - 30,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (Math.random() * 2), // slightly upwards bias
        size: 1 + Math.random() * 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        decay: 0.01 + Math.random() * 0.018,
        gravity: 0.08,
        drag: 0.97
      });
    }

    let animId;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, index) => {
        p.vx *= p.drag;
        p.vy *= p.drag;
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(index, 1);
          return;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        
        // Draw slightly elongated feather/spark shapes instead of plain dots
        ctx.translate(p.x, p.y);
        ctx.rotate(Math.atan2(p.vy, p.vx));
        ctx.ellipse(0, 0, p.size * 2, p.size, 0, 0, Math.PI * 2);
        
        ctx.fillStyle = p.color;
        // Make active glowing particles
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.restore();
      });

      if (particles.length > 0) {
        animId = requestAnimationFrame(render);
      }
    };

    render();

    const handleResize = () => {
      if (!canvas) return;
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="unlock-overlay fade-in">
      <canvas ref={canvasRef} className="unlock-particle-canvas" />
      
      <div className="unlock-modal-card glass-panel fade-scale-in">
        <div className="unlock-wings-motif">
          {/* Animated wing shapes using SVG */}
          <svg className="wings-svg" viewBox="0 0 200 100">
            <path 
              d="M100,50 C70,10 40,20 10,50 C30,65 60,60 100,50 Z" 
              fill="none" 
              stroke="var(--accent-cyan)" 
              strokeWidth="2" 
              className="wing-left" 
            />
            <path 
              d="M100,50 C130,10 160,20 190,50 C170,65 140,60 100,50 Z" 
              fill="none" 
              stroke="var(--accent-cyan)" 
              strokeWidth="2" 
              className="wing-right" 
            />
            <circle cx="100" cy="50" r="12" fill="var(--grad-cyan)" />
          </svg>
        </div>

        <div className="unlock-label">SKILL UNLOCKED</div>
        <h1 className="unlocked-skill-title heading-primary">
          {skill?.name}
        </h1>
        <div className="unlocked-skill-pillar">
          {skill?.pillar}
        </div>
        
        <p className="unlock-congrats-text">
          Congratulations! You have demonstrated proper form parameters, met all the pre-requisite checkpoints, and unlocked the next branches on your journey.
        </p>

        <div className="unlock-badge-container">
          <div className="badge-glow-ring"></div>
          <span className="unlocked-medal">🏅</span>
        </div>

        <button className="glow-button" onClick={onClose} style={{ marginTop: '24px' }}>
          Continue Training
        </button>
      </div>
    </div>
  );
};

export default UnlockModal;
