import React, { useState, useRef, useEffect } from 'react';
import ThreeDModel from './ThreeDModel';

const SKILLS = [
  // Pillar 1: Balance & Core (Handstands)
  {
    id: 'hs-crow',
    name: 'Crow Pose',
    pillar: 'Balance & Core',
    level: 'Beginner',
    description: 'Basic arm balance to build wrist strength, shoulder stability, and balance awareness.',
    prerequisites: [],
    coordinates: { x: 120, y: 80 },
    exerciseKey: 'hang',
    premium: false,
    cues: [
      'Place hands shoulder-width apart, fingers spread wide.',
      'Rest knees on the back of your triceps near the armpits.',
      'Lean forward slowly, shifting weight from feet to hands.',
      'Gaze slightly forward, not straight down, and engage core.'
    ],
    checklist: ['10-second support hold', 'No wrist pain', 'Even breathing']
  },
  {
    id: 'hs-wall',
    name: 'Wall Handstand',
    pillar: 'Balance & Core',
    level: 'Beginner',
    description: 'Aligning the body vertically against a wall to build overhead shoulder endurance and proper handstand shape.',
    prerequisites: ['hs-crow'],
    coordinates: { x: 120, y: 220 },
    exerciseKey: 'handstand',
    premium: false,
    cues: [
      'Walk your feet up the wall while hands walk closer to the wall.',
      'Keep chest facing the wall (chest-to-wall handstand).',
      'Push the ground away actively, elevating the scapula.',
      'Squeeze thighs, glutes, and tuck ribs to maintain straight line.'
    ],
    checklist: ['30-second chest-to-wall hold', 'Proper shoulder shrug elevation', 'No lower back arching']
  },
  {
    id: 'hs-free',
    name: 'Freestanding Handstand',
    pillar: 'Balance & Core',
    level: 'Intermediate',
    description: 'Balancing upside down vertically without any wall assistance, utilizing finger adjustments.',
    prerequisites: ['hs-wall'],
    coordinates: { x: 120, y: 380 },
    exerciseKey: 'handstand',
    premium: false,
    cues: [
      'Kick up with control, shoulders slightly in front of fingers.',
      'Grip the floor hard with your fingertips (your brakes).',
      'Look at the space between your thumbs.',
      'Squeeze the core and toes together to make the body one solid unit.'
    ],
    checklist: ['Consistent 15-second hold', 'Control of exit (kick-down or cartwheel)', 'Proper shoulder activation']
  },
  {
    id: 'hs-press',
    name: 'Press Handstand',
    pillar: 'Balance & Core',
    level: 'Advanced',
    description: 'Lifting the lower body from a standing position into a freestanding handstand with straight arms.',
    prerequisites: ['hs-free'],
    coordinates: { x: 60, y: 540 },
    exerciseKey: 'handstand',
    premium: true,
    cues: [
      'Lean forward, shifting center of gravity over shoulders.',
      'Compress your abs (hip compression) to bring hips high.',
      'Elevate and shrug shoulders to push actively throughout.',
      'Float the feet off the floor, straddle wide, and press up.'
    ],
    checklist: ['5 repetitions from floor', 'Locked-out elbows throughout', 'Deep forward fold flexibility']
  },
  {
    id: 'hs-oahs',
    name: 'One-Arm Handstand',
    pillar: 'Balance & Core',
    level: 'Master',
    description: 'The pinnacle of handstand balance: shifting the center of mass onto a single arm and holding it.',
    prerequisites: ['hs-free'],
    coordinates: { x: 180, y: 540 },
    exerciseKey: 'handstand',
    premium: true,
    cues: [
      'Start in a solid freestanding handstand.',
      'Shift your weight laterally over the support hand.',
      'Rotate your hips slightly (handstand flag shape).',
      'Slowly tent fingers of the secondary hand, then lift.'
    ],
    checklist: ['60-second freestanding handstand', 'Solid lateral weight shift capacity', '3-second freestanding hold']
  },

  // Pillar 2: Pushing (Planche)
  {
    id: 'pl-lean',
    name: 'Planche Lean',
    pillar: 'Pushing',
    level: 'Beginner',
    description: 'Static plank lean to condition the wrists, shoulders, and biceps tendons for horizontal loading.',
    prerequisites: [],
    coordinates: { x: 340, y: 80 },
    exerciseKey: 'hang',
    premium: false,
    cues: [
      'Protracted and depressed scapula (dome the upper back, push shoulders down).',
      'Rotate hands outwards slightly to relieve wrist pressure.',
      'Lean forward until shoulders are far in front of hands.',
      'Maintain posterior pelvic tilt (squeezed glutes and abs).'
    ],
    checklist: ['30-second hold at 45-degree angle', 'Perfect hollow body form', 'Fully locked-out elbows']
  },
  {
    id: 'pl-tuck',
    name: 'Tuck Planche',
    pillar: 'Pushing',
    level: 'Intermediate',
    description: 'Lifting the entire body off the ground with shoulders leaning forward, keeping knees tucked under the chest.',
    prerequisites: ['pl-lean'],
    coordinates: { x: 340, y: 220 },
    exerciseKey: 'planche',
    premium: false,
    cues: [
      'Start from a planche lean or crow pose stance.',
      'Lean forward significantly and depress your shoulders.',
      'Pull your knees towards your chest and pull hips up.',
      'Keep elbows locked straight; do not let them bend.'
    ],
    checklist: ['15-second clean hold', 'Hips parallel to shoulder height', 'No scapula retraction']
  },
  {
    id: 'pl-advtuck',
    name: 'Advanced Tuck Planche',
    pillar: 'Pushing',
    level: 'Intermediate',
    description: 'Extending the back outward, shifting knees back so the hips sit at a 90-degree angle with the torso.',
    prerequisites: ['pl-tuck'],
    coordinates: { x: 340, y: 380 },
    exerciseKey: 'planche',
    premium: true,
    cues: [
      'Maintain scapula protraction under heavy loading.',
      'Push your knees back, extending your spine.',
      'Increase the forward lean angle to offset the extended leg weight.',
      'Squeeze the core tightly to prevent hip sagging.'
    ],
    checklist: ['10-second hold', 'Flat back (neutral thoracic spine)', 'Locked straight arms']
  },
  {
    id: 'pl-straddle',
    name: 'Straddle Planche',
    pillar: 'Pushing',
    level: 'Advanced',
    description: 'Extending the body horizontally with legs spread wide in a straddle position to reduce leverage weight.',
    prerequisites: ['pl-advtuck'],
    coordinates: { x: 340, y: 540 },
    exerciseKey: 'planche',
    premium: true,
    cues: [
      'Lean forward even further as you straddle legs.',
      'Squeeze your glutes to raise legs to horizontal line.',
      'Point your toes and lock knees fully.',
      'Pucker chest and maintain scapula depression.'
    ],
    checklist: ['5-second hold', 'Body perfectly horizontal', 'Consistent locked-arm execution']
  },
  {
    id: 'pl-full',
    name: 'Full Planche',
    pillar: 'Pushing',
    level: 'Master',
    description: 'The ultimate horizontal hold: body perfectly straight, parallel to the ground, supported only by hands.',
    prerequisites: ['pl-straddle'],
    coordinates: { x: 340, y: 700 },
    exerciseKey: 'planche',
    premium: true,
    cues: [
      'Bring legs together from straddle with maximum tension.',
      'Squeeze glutes, lower back, and thighs to form one rod.',
      'Maintain maximum forward shoulder lean.',
      'Elbow pits rotated forward (external shoulder rotation).'
    ],
    checklist: ['3-second freestanding hold', 'Legs fully together', 'Clean horizontal bodyline']
  },

  // Pillar 3: Pulling (Front Lever & Muscle Up)
  {
    id: 'fl-scap',
    name: 'Scapula Pulls',
    pillar: 'Pulling',
    level: 'Beginner',
    description: 'Conditioning the upper back muscles to retract and depress the scapula under bodyweight hang.',
    prerequisites: [],
    coordinates: { x: 560, y: 80 },
    exerciseKey: 'hang',
    premium: false,
    cues: [
      'Hang from bar with active grip.',
      'Pull your shoulder blades down and back without bending arms.',
      'Hold the top position for a second.',
      'Lower under control to a passive hang.'
    ],
    checklist: ['15 reps in a row', 'Zero elbow bend', 'Symmetrical scapular movement']
  },
  {
    id: 'fl-tuck',
    name: 'Tuck Front Lever',
    pillar: 'Pulling',
    level: 'Intermediate',
    description: 'Holding the torso horizontal to the ground with knees tucked tightly to the chest, suspended from a bar.',
    prerequisites: ['fl-scap'],
    coordinates: { x: 560, y: 220 },
    exerciseKey: 'frontlever',
    premium: false,
    cues: [
      'Pull straight arms down, engaging lats dynamically.',
      'Tuck knees to chest and round your upper back.',
      'Pull hips up until your torso is horizontal.',
      'Keep looking at your knees or the ceiling.'
    ],
    checklist: ['20-second hold', 'Arms fully locked', 'Hips in-line with shoulders']
  },
  {
    id: 'fl-advtuck',
    name: 'Advanced Tuck Front Lever',
    pillar: 'Pulling',
    level: 'Intermediate',
    description: 'Opening the hips to 90 degrees, flattening the back while keeping the torso horizontal.',
    prerequisites: ['fl-tuck'],
    coordinates: { x: 500, y: 380 },
    exerciseKey: 'frontlever',
    premium: true,
    cues: [
      'Pull arms down to bar with maximum lat engagement.',
      'Open the knees away from the chest, flattening your back.',
      'Keep thighs 90 degrees relative to your spine.',
      'Retract your scapula (do not let chest cave in).'
    ],
    checklist: ['12-second hold', 'Perfect horizontal bodyline', 'Arms locked straight']
  },
  {
    id: 'fl-straddle',
    name: 'Straddle Front Lever',
    pillar: 'Pulling',
    level: 'Advanced',
    description: 'Torso and legs held horizontal with legs spread wide in a straddle alignment.',
    prerequisites: ['fl-advtuck'],
    coordinates: { x: 500, y: 540 },
    exerciseKey: 'frontlever',
    premium: true,
    cues: [
      'Spread legs wide to reduce torque requirements.',
      'Squeeze glutes to pull legs up into horizontal alignment.',
      'Pull bar down actively to hips.',
      'Look at your toes to check body height.'
    ],
    checklist: ['8-second hold', 'Hips fully open (no sagging)', 'Locked elbows']
  },
  {
    id: 'fl-full',
    name: 'Full Front Lever',
    pillar: 'Pulling',
    level: 'Master',
    description: 'Body suspended fully horizontal to the ground, legs together, holding onto a bar with straight arms.',
    prerequisites: ['fl-straddle'],
    coordinates: { x: 500, y: 700 },
    exerciseKey: 'frontlever',
    premium: true,
    cues: [
      'Bring legs together with full full-body tension.',
      'Retract and depress scapula to lock upper back.',
      'Pull bar down towards thighs with locked arms.',
      'Squeeze abs and glutes to prevent hip arching.'
    ],
    checklist: ['5-second hold', 'Legs fully closed', 'Flawless horizontal alignment']
  },

  // Muscle Up Branch off Scapula Pulls
  {
    id: 'mu-pullup',
    name: 'Chest-to-Bar Pullup',
    pillar: 'Pulling',
    level: 'Intermediate',
    description: 'Explosive vertical pullups targeting the lower chest to build vertical pulling speed.',
    prerequisites: ['fl-scap'],
    coordinates: { x: 650, y: 220 },
    exerciseKey: 'hang',
    premium: false,
    cues: [
      'Pull dynamically and explosively.',
      'Pull the elbows down and back, driving chest to the bar.',
      'Lean back slightly at the top to clear the bar.',
      'Return to bottom with control, maintaining muscle tension.'
    ],
    checklist: ['10 clean chest-to-bar reps', 'Dynamic explosive speed', 'Zero leg kipping']
  },
  {
    id: 'mu-neg',
    name: 'Muscle-Up Negatives',
    pillar: 'Pulling',
    level: 'Intermediate',
    description: 'Slowly lowering through the transition phase of a muscle-up to build eccentric dip-to-pull transition strength.',
    prerequisites: ['mu-pullup'],
    coordinates: { x: 650, y: 380 },
    exerciseKey: 'muscleup',
    premium: false,
    cues: [
      'Start in support hold on top of the bar.',
      'Lower slowly into the dip, keeping elbows close to body.',
      'Transition extremely slowly past the chest level.',
      'Shift hands from over-the-bar to hanging grip smoothly.'
    ],
    checklist: ['5 slow controlled negatives (5s each)', 'No elbow pain', 'Controlled grip transitions']
  },
  {
    id: 'mu-full',
    name: 'Bar Muscle-Up',
    pillar: 'Pulling',
    level: 'Advanced',
    description: 'An explosive vertical pull combined with a rapid chest transition and support dip to stand on top of the bar.',
    prerequisites: ['mu-neg'],
    coordinates: { x: 650, y: 540 },
    exerciseKey: 'muscleup',
    premium: true,
    cues: [
      'Start with a slight active swing (hollow to arch).',
      'Pull explosively behind the bar, not just upwards.',
      'Drive elbows over the bar rapidly (the transition).',
      'Press out the dip into full support hold.'
    ],
    checklist: ['5 continuous repetitions', 'Clean transition without chicken-winging', 'Solid straight-arm support top']
  },

  // Pillar 4: Vertical Pushing (HSPU)
  {
    id: 'hs-pike',
    name: 'Pike Pushup',
    pillar: 'Vertical Pushing',
    level: 'Beginner',
    description: 'Hinged vertical pushup focusing on shoulder flexion and head-to-hands tripod path.',
    prerequisites: [],
    coordinates: { x: 780, y: 80 },
    exerciseKey: 'hang',
    premium: false,
    cues: [
      'Start in a downward dog shape, hands shoulder-width.',
      'Look at your feet, keeping spine straight.',
      'Lower head forward, creating a tripod shape with hands.',
      'Push back up and through, returning head between arms.'
    ],
    checklist: ['12 clean repetitions', 'Proper tripod path (no elbow flare)', 'Shoulders shrugged at lock-out']
  },
  {
    id: 'hs-pikedef',
    name: 'Deficit Pike Pushup',
    pillar: 'Vertical Pushing',
    level: 'Intermediate',
    description: 'Pike pushups performed on parallettes or blocks to increase the shoulder range of motion.',
    prerequisites: ['hs-pike'],
    coordinates: { x: 780, y: 220 },
    exerciseKey: 'hang',
    premium: false,
    cues: [
      'Elevate feet on box or perform on parallettes.',
      'Lower head past hand level to increase shoulder depth.',
      'Engage core to prevent hip sag.',
      'Press up actively, pushing head through.'
    ],
    checklist: ['8 deep repetitions', 'Chest passing below hand level', 'Stable shoulder mechanics']
  },
  {
    id: 'hs-wallhspu',
    name: 'Wall Handstand Pushup',
    pillar: 'Vertical Pushing',
    level: 'Intermediate',
    description: 'Pressing bodyweight vertically while inverted against a wall, building raw push strength.',
    prerequisites: ['hs-pikedef', 'hs-wall'],
    coordinates: { x: 780, y: 380 },
    exerciseKey: 'hspu',
    premium: true,
    cues: [
      'Kick up to wall handstand, stomach facing wall preferred.',
      'Lower under control, keeping elbows tucked to 45 degrees.',
      'Touch head lightly to ground in front of hands (tripod).',
      'Press up explosively to active handstand.'
    ],
    checklist: ['5 full range repetitions', 'Locked elbows at top', 'Stomach-to-wall alignment']
  },
  {
    id: 'hs-freehspu',
    name: 'Freestanding HSPU',
    pillar: 'Vertical Pushing',
    level: 'Advanced',
    description: 'The ultimate vertical push: pressing bodyweight upside down while maintaining freestanding handstand balance.',
    prerequisites: ['hs-wallhspu', 'hs-free'],
    coordinates: { x: 780, y: 540 },
    exerciseKey: 'hspu',
    premium: true,
    cues: [
      'Enter freestanding handstand and find balance.',
      'Lower slowly, shifting shoulders forward to offset weight.',
      'Once head is near ground, press back and up.',
      'Re-align shoulders and hips at the top lockout.'
    ],
    checklist: ['2 clean freestanding reps', 'Full range of motion', 'Complete balance preservation']
  },

  // Pillar 5: Leg Control & Flexibility (L-Sit / V-Sit / Manna)
  {
    id: 'ls-support',
    name: 'Parallel Bar Support',
    pillar: 'Leg Control & Flex',
    level: 'Beginner',
    description: 'Isometric support hold building scapula depression and straight-arm alignment.',
    prerequisites: [],
    coordinates: { x: 960, y: 80 },
    exerciseKey: 'hang',
    premium: false,
    cues: [
      'Mount parallel bars or rings.',
      'Lock elbows completely, turn wrists out slightly.',
      'Push shoulders down away from ears (active scapula depression).',
      'Keep chest out, look forward, and squeeze legs.'
    ],
    checklist: ['45-second hold', 'No shoulder shrugging', 'Stable holding posture']
  },
  {
    id: 'ls-tuck',
    name: 'Tuck L-Sit',
    pillar: 'Leg Control & Flex',
    level: 'Beginner',
    description: 'Isometric hold in bar support, pulling knees up to chest to load hip flexors and abs.',
    prerequisites: ['ls-support'],
    coordinates: { x: 960, y: 220 },
    exerciseKey: 'lsit',
    premium: false,
    cues: [
      'From active support, tuck knees to chest.',
      'Keep shoulders depressed (do not sink down).',
      'Flex abs and pull hips forward slightly.',
      'Breathe shallowly from the chest.'
    ],
    checklist: ['20-second clean hold', 'Hips elevated off bars', 'Consistent active support']
  },
  {
    id: 'ls-full',
    name: 'Full L-Sit',
    pillar: 'Leg Control & Flex',
    level: 'Intermediate',
    description: 'Supporting bodyweight with arms straight, holding legs parallel to the ground at a 90-degree hip fold.',
    prerequisites: ['ls-tuck'],
    coordinates: { x: 960, y: 380 },
    exerciseKey: 'lsit',
    premium: false,
    cues: [
      'Extend legs straight out from tuck position.',
      'Lock knees completely and point toes.',
      'Push hands down and pull hips forward to elevate legs.',
      'Keep chest elevated and neck neutral.'
    ],
    checklist: ['15-second hold', 'Legs perfectly parallel to floor', 'Locked knees']
  },
  {
    id: 'ls-vsit',
    name: 'V-Sit',
    pillar: 'Leg Control & Flex',
    level: 'Advanced',
    description: 'Compressing the body further: holding legs high, close to chest, at a 45-degree or higher angle.',
    prerequisites: ['ls-full'],
    coordinates: { x: 960, y: 540 },
    exerciseKey: 'lsit',
    premium: true,
    cues: [
      'Actively compress torso against thighs.',
      'Push hips forward past hands to offset leg angle.',
      'Raise straight legs upwards towards face.',
      'Requires intense hip flexor strength and hamstring flexibility.'
    ],
    checklist: ['8-second hold', 'Leg angle > 45 degrees above parallel', 'Chest-to-thigh proximity']
  },
  {
    id: 'ls-manna',
    name: 'Manna',
    pillar: 'Leg Control & Flex',
    level: 'Master',
    description: 'Inverting the body, lifting hips forward and overhead until legs are horizontal above the head.',
    prerequisites: ['ls-vsit'],
    coordinates: { x: 960, y: 700 },
    exerciseKey: 'lsit',
    premium: true,
    cues: [
      'Perform active retraction and extreme shoulder extension.',
      'Push hips forward and lift them up over shoulders.',
      'Rotate pelvis to bring legs flat overhead.',
      'Keep legs fully locked and toes pointed.'
    ],
    checklist: ['3-second hold', 'Hips shoulder height or higher', 'Legs parallel to ground overhead']
  }
];

const SkillTree = ({ unlockedSkills, onSelectNode, completedSkills, activeTrainings }) => {
  const [selectedNode, setSelectedNode] = useState(SKILLS[0]);
  const [pan, setPan] = useState({ x: 50, y: 50 });
  const [zoom, setZoom] = useState(0.8);
  const isDragging = useRef(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const treeContainerRef = useRef(null);

  // Checklist progress state (per-skill, per-item)
  const [checklistProgress, setChecklistProgress] = useState(() => {
    try {
      const saved = localStorage.getItem('wingssw_checklist_progress');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem('wingssw_checklist_progress', JSON.stringify(checklistProgress));
  }, [checklistProgress]);

  const toggleChecklistItem = (skillId, idx) => {
    setChecklistProgress(prev => {
      const current = prev[skillId] || [];
      const updated = [...current];
      updated[idx] = !updated[idx];
      return { ...prev, [skillId]: updated };
    });
  };

  // Mouse pan handlers
  const handleMouseDown = (e) => {
    // Only pan on left click and not on nodes
    if (e.button !== 0) return;
    if (e.target.closest('.skill-node-card')) return;
    isDragging.current = true;
    dragStart.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    setPan({
      x: e.clientX - dragStart.current.x,
      y: e.clientY - dragStart.current.y
    });
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  // Touch pan handlers
  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    if (e.target.closest('.skill-node-card')) return;
    isDragging.current = true;
    dragStart.current = { x: e.touches[0].clientX - pan.x, y: e.touches[0].clientY - pan.y };
  };

  const handleTouchMove = (e) => {
    if (!isDragging.current || e.touches.length !== 1) return;
    setPan({
      x: e.touches[0].clientX - dragStart.current.x,
      y: e.touches[0].clientY - dragStart.current.y
    });
  };

  // Zoom handlers
  const handleZoomIn = () => setZoom(z => Math.min(1.2, z + 0.1));
  const handleZoomOut = () => setZoom(z => Math.max(0.5, z - 0.1));
  const handleResetPan = () => {
    setPan({ x: 50, y: 50 });
    setZoom(0.8);
  };

  const selectNode = (node) => {
    setSelectedNode(node);
    onSelectNode(node);
  };

  // Check if a skill is unlocked (meaning prerequisites are completed)
  const isSkillUnlocked = (skill) => {
    if (skill.prerequisites.length === 0) return true;
    return skill.prerequisites.every(prereqId => completedSkills.includes(prereqId));
  };

  return (
    <div className="skill-tree-layout">
      {/* 1. Skill Tree Navigation Panel */}
      <div 
        className="skill-tree-canvas-container"
        ref={treeContainerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseUp}
        style={{ cursor: isDragging.current ? 'grabbing' : 'grab' }}
      >
        {/* Canvas Background Dust / Glow elements inside tree */}
        <div className="grid-overlay"></div>

        {/* Floating controls */}
        <div className="canvas-controls">
          <button className="canvas-ctrl-btn" onClick={handleZoomIn} title="Zoom In">+</button>
          <button className="canvas-ctrl-btn" onClick={handleZoomOut} title="Zoom Out">-</button>
          <button className="canvas-ctrl-btn reset-btn" onClick={handleResetPan} title="Reset View">⊙</button>
          <span className="zoom-indicator">{Math.round(zoom * 100)}%</span>
        </div>

        {/* Interactive SVG Links & HTML Nodes Container */}
        <div 
          className="skill-tree-canvas"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transformOrigin: '0 0'
          }}
        >
          {/* SVG Connections Layer */}
          <svg className="connections-svg" style={{ width: 1200, height: 950 }}>
            <defs>
              <linearGradient id="unlocked-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#D85A30" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#EF9F27" stopOpacity="0.8" />
              </linearGradient>
              <linearGradient id="available-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#D3D1C7" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#EF9F27" stopOpacity="0.6" />
              </linearGradient>
            </defs>

            {SKILLS.map(skill => {
              return skill.prerequisites.map(prereqId => {
                const parent = SKILLS.find(s => s.id === prereqId);
                if (!parent) return null;

                const startX = parent.coordinates.x + 40; // centered in node card (80px width)
                const startY = parent.coordinates.y + 40;
                const endX = skill.coordinates.x + 40;
                const endY = skill.coordinates.y + 40;

                const isCompleted = completedSkills.includes(parent.id) && completedSkills.includes(skill.id);
                const isAvailable = completedSkills.includes(parent.id) && isSkillUnlocked(skill);

                // Draw Bezier curves for organic branching feel
                const midY = (startY + endY) / 2;
                const d = `M ${startX} ${startY} C ${startX} ${midY}, ${endX} ${midY}, ${endX} ${endY}`;

                let strokeColor = 'rgba(61,43,31,0.06)';
                let isGlow = false;
                let strokeDash = '0';

                if (isCompleted) {
                  strokeColor = 'url(#unlocked-grad)';
                  isGlow = true;
                } else if (isAvailable) {
                  strokeColor = '#EF9F27';
                  strokeDash = '5, 5';
                  isGlow = true;
                }

                return (
                  <path 
                    key={`${parent.id}-${skill.id}`}
                    d={d}
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth={isGlow ? 3 : 1.5}
                    strokeDasharray={strokeDash}
                    style={{ transition: 'var(--transition-smooth)' }}
                  />
                );
              });
            })}
          </svg>

          {/* HTML Nodes Layer */}
          {SKILLS.map(skill => {
            const isCompleted = completedSkills.includes(skill.id);
            const isUnlocked = isSkillUnlocked(skill);
            const isActive = activeTrainings.includes(skill.id);
            const isSelected = selectedNode?.id === skill.id;

            let nodeClass = 'locked';
            let borderStyle = 'var(--border-color)';
            let glowColor = 'none';

            if (isCompleted) {
              nodeClass = 'completed';
              borderStyle = 'var(--accent-teal)';
              glowColor = '0 4px 10px rgba(29, 158, 117, 0.15)';
            } else if (isActive) {
              nodeClass = 'active';
              borderStyle = 'var(--accent-orange)';
              glowColor = '0 4px 10px rgba(216, 90, 48, 0.15)';
            } else if (isUnlocked) {
              nodeClass = 'available';
              borderStyle = 'var(--accent-cyan)';
              glowColor = '0 4px 10px rgba(239, 159, 39, 0.12)';
            }

            // Assign color coordinate variables based on Pillar
            let themeColor = 'var(--accent-cyan)';
            if (skill.pillar === 'Pushing') themeColor = 'var(--accent-purple)';
            if (skill.pillar === 'Pulling') themeColor = 'var(--accent-teal)';
            if (skill.pillar === 'Vertical Pushing') themeColor = 'var(--accent-red)';
            if (skill.pillar === 'Leg Control & Flex') themeColor = 'var(--accent-gold)';

            return (
              <div 
                key={skill.id}
                className={`skill-node-card ${nodeClass} ${isSelected ? 'selected' : ''}`}
                style={{
                  left: skill.coordinates.x,
                  top: skill.coordinates.y,
                  borderColor: isSelected ? 'var(--text-primary)' : borderStyle,
                  boxShadow: isSelected ? `0 6px 15px ${themeColor}` : glowColor,
                }}
                onClick={() => selectNode(skill)}
              >
                {/* Visual completion circle trail */}
                <svg className="node-progress-svg" viewBox="0 0 80 80">
                  <circle cx="40" cy="40" r="37" fill="none" stroke="rgba(255,255,255,0.02)" strokeWidth="3" />
                  <circle 
                    cx="40" 
                    cy="40" 
                    r="37" 
                    fill="none" 
                    stroke={themeColor} 
                    strokeWidth="3.5"
                    strokeDasharray="232.5" // 2 * pi * r
                    strokeDashoffset={isCompleted ? 0 : isActive ? 116.25 : 232.5} // Mock progress fill
                    strokeLinecap="round"
                    style={{ transition: 'stroke-dashoffset 0.8s ease' }}
                  />
                </svg>

                <div className="node-content">
                  {/* Lock badge for premium */}
                  {skill.premium && (
                    <span className="premium-lock" title="Premium Dynamic Skill">⭐</span>
                  )}
                  
                  {/* Status Indicator */}
                  <div className="node-status-icon">
                    {isCompleted ? '✓' : skill.premium ? '🔒' : isActive ? '🎯' : '•'}
                  </div>
                  
                  <div className="node-title">{skill.name}</div>
                </div>

                {/* Sub-label showing pillar */}
                <div className="node-pillar-label" style={{ color: themeColor }}>
                  {skill.level}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Side Panel Details View */}
      {selectedNode && (
        <div className="skill-details-panel glass-panel">
          <div className="details-header">
            <span className="badge badge-cyan">{selectedNode.pillar}</span>
            <span className="badge badge-purple">{selectedNode.level}</span>
            {selectedNode.premium && (
              <span className="badge badge-gold">PREMIUM</span>
            )}
          </div>

          <h2 className="heading-secondary" style={{ marginTop: '8px' }}>
            {selectedNode.name}
          </h2>
          <p className="details-desc">{selectedNode.description}</p>

          {/* 3D Demo Preview Block */}
          <div className="details-3d-preview">
            <ThreeDModel activeExercise={selectedNode.exerciseKey} />
            <div className="preview-anatomy-label">
              3D MUSCLE VISUALIZER: {selectedNode.exerciseKey.toUpperCase()}
            </div>
          </div>

          {/* Form cues & Prerequisites Tab */}
          <div className="details-accordion">
            <div className="accordion-section">
              <h3 className="section-title">🗝️ Prerequisites</h3>
              {selectedNode.prerequisites.length === 0 ? (
                <p className="accordion-text text-green">None. This is a baseline entry node.</p>
              ) : (
                <ul className="accordion-list">
                  {selectedNode.prerequisites.map(prereqId => {
                    const prereq = SKILLS.find(s => s.id === prereqId);
                    const isPrereqMet = completedSkills.includes(prereqId);
                    return (
                      <li key={prereqId} className={isPrereqMet ? 'met' : 'unmet'}>
                        {isPrereqMet ? '✓' : '✗'} {prereq?.name} ({prereq?.level})
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="accordion-section">
              <h3 className="section-title">💪 Form Checklist</h3>
              <ul className="checklist-list">
                {selectedNode.checklist.map((item, idx) => {
                  const progress = checklistProgress[selectedNode.id] || [];
                  const isChecked = progress[idx] || false;
                  return (
                    <li key={idx}>
                      <label className="daily-checkbox-label">
                        <input 
                          type="checkbox" 
                          checked={isChecked}
                          onChange={() => toggleChecklistItem(selectedNode.id, idx)}
                        />
                        <span className="custom-checkbox"></span>
                        <span className="checklist-text">{item}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="accordion-section">
              <h3 className="section-title">💡 Technique Cues</h3>
              <ol className="cues-list">
                {selectedNode.cues.map((cue, idx) => (
                  <li key={idx}>{cue}</li>
                ))}
              </ol>
            </div>
          </div>

          {/* Complete/Train Button */}
          <div className="details-action-area">
            {completedSkills.includes(selectedNode.id) ? (
              <div className="complete-banner">
                🌟 Skill Unlocked & Mastered!
              </div>
            ) : isSkillUnlocked(selectedNode) ? (
              <button 
                className="glow-button"
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={() => onSelectNode(selectedNode, 'unlock')}
              >
                Mark as Mastered
              </button>
            ) : (
              <button 
                className="glow-button-secondary"
                style={{ width: '100%', justifyContent: 'center', opacity: 0.5, cursor: 'not-allowed' }}
                disabled
              >
                🔒 Prerequisites Locked
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SkillTree;
export { SKILLS };
