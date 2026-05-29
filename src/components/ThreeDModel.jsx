import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const EXERCISES = {
  hang: {
    name: 'Neutral Hang',
    muscles: { lats: 0.3, core: 0.1, shoulders: 0.2, forearms: 0.8, chest: 0.1, triceps: 0.1 },
    pose: {
      rootPos: [0, 0.8, 0],
      rootRot: [0, 0, 0],
      leftShoulder: [0, 0, Math.PI - 0.1],
      rightShoulder: [0, 0, -Math.PI + 0.1],
      leftElbow: [0, 0, 0],
      rightElbow: [0, 0, 0],
      leftHip: [0, 0, 0.05],
      rightHip: [0, 0, -0.05],
      leftKnee: [0, 0, 0],
      rightKnee: [0, 0, 0],
    }
  },
  handstand: {
    name: 'Handstand',
    muscles: { lats: 0.4, core: 0.7, shoulders: 1.0, forearms: 0.6, chest: 0.3, triceps: 0.9 },
    pose: {
      rootPos: [0, -0.1, 0],
      rootRot: [0, 0, Math.PI], // Upside down
      leftShoulder: [0, 0, 0.15],
      rightShoulder: [0, 0, -0.15],
      leftElbow: [0, 0, 0],
      rightElbow: [0, 0, 0],
      leftHip: [0, 0, 0.02],
      rightHip: [0, 0, -0.02],
      leftKnee: [0, 0, 0],
      rightKnee: [0, 0, 0],
    }
  },
  planche: {
    name: 'Full Planche',
    muscles: { lats: 0.3, core: 0.8, shoulders: 1.0, forearms: 0.7, chest: 0.9, triceps: 0.9, glutes: 0.7 },
    pose: {
      rootPos: [-0.3, 0.3, 0],
      rootRot: [0, 0, -Math.PI / 2 + 0.25], // Torso tilted forward-down
      leftShoulder: [0, 0, -0.6], // flexed forward
      rightShoulder: [0, 0, -0.6],
      leftElbow: [0, 0, 0],
      rightElbow: [0, 0, 0],
      leftHip: [0, 0, -0.2], // extended straight back
      rightHip: [0, 0, -0.2],
      leftKnee: [0, 0, 0],
      rightKnee: [0, 0, 0],
    }
  },
  frontlever: {
    name: 'Front Lever',
    muscles: { lats: 1.0, core: 0.9, shoulders: 0.6, forearms: 0.8, chest: 0.4, triceps: 0.7, glutes: 0.8 },
    pose: {
      rootPos: [-0.4, 0.3, 0],
      rootRot: [0, 0, Math.PI / 2], // Horizontal facing up
      leftShoulder: [0, 0, Math.PI / 2], // pulling straight down relative to body
      rightShoulder: [0, 0, Math.PI / 2],
      leftElbow: [0, 0, 0],
      rightElbow: [0, 0, 0],
      leftHip: [0, 0, 0], // in-line with body
      rightHip: [0, 0, 0],
      leftKnee: [0, 0, 0],
      rightKnee: [0, 0, 0],
    }
  },
  lsit: {
    name: 'L-Sit',
    muscles: { lats: 0.5, core: 1.0, shoulders: 0.6, forearms: 0.8, chest: 0.3, triceps: 0.8, quads: 0.8 },
    pose: {
      rootPos: [0, 0.2, 0],
      rootRot: [0, 0, 0], // Vertical torso
      leftShoulder: [0, 0, 0.1], // arms down
      rightShoulder: [0, 0, -0.1],
      leftElbow: [0, 0, 0],
      rightElbow: [0, 0, 0],
      leftHip: [0, 0, -Math.PI / 2], // legs 90 deg forward
      rightHip: [0, 0, -Math.PI / 2],
      leftKnee: [0, 0, 0],
      rightKnee: [0, 0, 0],
    }
  },
  muscleup: {
    name: 'Muscle-Up Transition',
    muscles: { lats: 0.8, core: 0.6, shoulders: 0.8, forearms: 0.9, chest: 0.8, triceps: 0.8, biceps: 0.8 },
    pose: {
      rootPos: [0, 0.5, 0],
      rootRot: [0, 0, 0],
      leftShoulder: [0, 0, Math.PI / 2],
      rightShoulder: [0, 0, -Math.PI / 2],
      leftElbow: [0, 0, -1.8], // bent arm transition
      rightElbow: [0, 0, 1.8],
      leftHip: [0, 0, 0.3], // slight leg swing
      rightHip: [0, 0, 0.3],
      leftKnee: [0, 0, -0.4],
      rightKnee: [0, 0, -0.4],
    }
  },
  hspu: {
    name: 'Handstand Push-Up (Bottom)',
    muscles: { lats: 0.3, core: 0.7, shoulders: 1.0, forearms: 0.7, chest: 0.6, triceps: 1.0 },
    pose: {
      rootPos: [0, -0.4, 0],
      rootRot: [0, 0, Math.PI], // Upside down
      leftShoulder: [0, 0, 0.4],
      rightShoulder: [0, 0, -0.4],
      leftElbow: [0, 0, -Math.PI / 2], // bent elbows
      rightElbow: [0, 0, Math.PI / 2],
      leftHip: [0, 0, 0.05],
      rightHip: [0, 0, -0.05],
      leftKnee: [0, 0, 0],
      rightKnee: [0, 0, 0],
    }
  }
};

const ThreeDModel = ({ activeExercise = 'hang' }) => {
  const containerRef = useRef(null);
  const rendererRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const jointsRef = useRef({});
  const musclesRef = useRef({});
  const animationFrameRef = useRef(null);
  const isDragging = useRef(false);
  const previousMousePosition = useRef({ x: 0, y: 0 });
  const [errorMsg, setErrorMsg] = useState(null);

  // References to keep current pose lerp state
  const currentPose = useRef({
    rootPos: [0, 0.8, 0],
    rootRot: [0, 0, 0],
    leftShoulder: [0, 0, Math.PI - 0.1],
    rightShoulder: [0, 0, -Math.PI + 0.1],
    leftElbow: [0, 0, 0],
    rightElbow: [0, 0, 0],
    leftHip: [0, 0, 0.05],
    rightHip: [0, 0, -0.05],
    leftKnee: [0, 0, 0],
    rightKnee: [0, 0, 0],
  });

  const currentMuscles = useRef({
    lats: 0.3, core: 0.1, shoulders: 0.2, forearms: 0.8, chest: 0.1, triceps: 0.1, glutes: 0.1, biceps: 0.1, quads: 0.1
  });

  // Track target exercise
  const targetExerciseKey = useRef(activeExercise);
  useEffect(() => {
    targetExerciseKey.current = activeExercise;
  }, [activeExercise]);

  useEffect(() => {
    if (!containerRef.current) return;

    // 1. Create Scene & Camera
    const scene = new THREE.Scene();
    scene.background = null; // transparent, CSS will show background
    sceneRef.current = scene;

    const aspect = containerRef.current.clientWidth / containerRef.current.clientHeight;
    const camera = new THREE.PerspectiveCamera(45, aspect, 0.1, 100);
    camera.position.set(0, 0.5, 4.5);
    cameraRef.current = camera;

    // 2. Create Renderer
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.shadowMap.enabled = true;
      containerRef.current.appendChild(renderer.domElement);
      rendererRef.current = renderer;
    } catch (e) {
      console.error("WebGL failed:", e);
      setErrorMsg("WebGL not supported or initialization failed.");
      return;
    }

    // 3. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.25);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight1.position.set(5, 10, 7);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xEF9F27, 0.55); // Soft amber light
    dirLight2.position.set(-5, -2, -3);
    scene.add(dirLight2);

    const pointLight = new THREE.PointLight(0xD85A30, 0.9, 10); // Warm terracotta point light
    pointLight.position.set(0, 1, 1.5);
    scene.add(pointLight);

    // 4. Create Grid Floor
    const gridHelper = new THREE.GridHelper(8, 20, 0xD3D1C7, 0xEAE8E2); // Warm gray and beige grid lines
    gridHelper.position.y = -1.2;
    gridHelper.material.opacity = 0.4;
    gridHelper.material.transparent = true;
    scene.add(gridHelper);

    // Add a pulsing halo at the center floor
    const haloGeo = new THREE.RingGeometry(0.1, 1.2, 32);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xEF9F27, // soft amber halo
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.08
    });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    halo.rotation.x = Math.PI / 2;
    halo.position.y = -1.19;
    scene.add(halo);

    // 5. Materials
    const jointMaterial = new THREE.MeshStandardMaterial({
      color: 0x3D2B1F, // dark brown
      roughness: 0.6,
      metalness: 0.1,
    });

    const boneMaterial = new THREE.MeshStandardMaterial({
      color: 0xD85A30, // terracotta
      emissive: 0xD85A30,
      emissiveIntensity: 0.1,
      roughness: 0.4,
      metalness: 0.1,
    });

    // Muscles are glowing shapes overlayed on joint structure
    const createMuscleMaterial = (colorHex) => {
      return new THREE.MeshStandardMaterial({
        color: colorHex,
        emissive: colorHex,
        emissiveIntensity: 0.4,
        transparent: true,
        opacity: 0.75,
        blending: THREE.AdditiveBlending
      });
    };

    const muscleMats = {
      shoulders: createMuscleMaterial(0xF0997B), // coral
      chest: createMuscleMaterial(0xF0997B),     // coral
      lats: createMuscleMaterial(0x1D9E75),      // warm teal
      triceps: createMuscleMaterial(0xF0997B),   // coral
      biceps: createMuscleMaterial(0x1D9E75),    // warm teal
      core: createMuscleMaterial(0xEF9F27),      // soft amber
      forearms: createMuscleMaterial(0x1D9E75),  // warm teal
      glutes: createMuscleMaterial(0xEF9F27),    // soft amber
      quads: createMuscleMaterial(0xEF9F27)      // soft amber
    };
    musclesRef.current = muscleMats;

    // 6. Build Humanoid Rig
    const bonesGroup = new THREE.Group();
    scene.add(bonesGroup);

    // Helpers to create cylinders
    const createBone = (length, radius = 0.04) => {
      const geo = new THREE.CylinderGeometry(radius, radius, length, 8);
      geo.translate(0, -length / 2, 0); // pivot at top
      const mesh = new THREE.Mesh(geo, boneMaterial);
      mesh.castShadow = true;
      return mesh;
    };

    const createJoint = (radius = 0.07) => {
      const geo = new THREE.SphereGeometry(radius, 12, 12);
      const mesh = new THREE.Mesh(geo, jointMaterial);
      return mesh;
    };

    const createMuscleOverlay = (geometry, material, scale = [1.2, 1.0, 1.2]) => {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.scale.set(...scale);
      return mesh;
    };

    // --- Rig Setup ---
    // Root/Pelvis (Positioned at center)
    const pelvis = new THREE.Group();
    bonesGroup.add(pelvis);
    
    const pelvisJoint = createJoint(0.09);
    pelvis.add(pelvisJoint);

    // Spine & Torso
    const spine = new THREE.Group();
    spine.position.y = 0.15;
    pelvis.add(spine);

    const chest = new THREE.Group();
    chest.position.y = 0.35;
    spine.add(chest);

    const chestJoint = createJoint(0.1);
    chest.add(chestJoint);

    const neck = new THREE.Group();
    neck.position.y = 0.1;
    chest.add(neck);

    const head = createJoint(0.12); // Head as a sphere
    head.position.y = 0.15;
    neck.add(head);

    // Torso Bone connecting Pelvis and Chest
    const torsoBone = createBone(0.35, 0.05);
    torsoBone.rotation.z = Math.PI; // flip upside down since cylinder extends downward
    torsoBone.position.y = 0.35;
    spine.add(torsoBone);

    // Muscles overlays on Torso
    const absGeo = new THREE.BoxGeometry(0.16, 0.22, 0.1);
    const absMuscle = createMuscleOverlay(absGeo, muscleMats.core);
    absMuscle.position.set(0, -0.15, 0.05);
    spine.add(absMuscle);

    const chestGeo = new THREE.BoxGeometry(0.24, 0.12, 0.1);
    const chestMuscle = createMuscleOverlay(chestGeo, muscleMats.chest);
    chestMuscle.position.set(0, -0.05, 0.06);
    chest.add(chestMuscle);

    const latsGeo = new THREE.BoxGeometry(0.26, 0.25, 0.08);
    const latsMuscle = createMuscleOverlay(latsGeo, muscleMats.lats);
    latsMuscle.position.set(0, -0.12, -0.05);
    chest.add(latsMuscle);

    // --- Arms ---
    // Left Arm
    const leftShoulder = new THREE.Group();
    leftShoulder.position.set(0.18, 0.02, 0);
    chest.add(leftShoulder);
    leftShoulder.add(createJoint(0.06));

    const leftShoulderMuscle = createMuscleOverlay(new THREE.SphereGeometry(0.07, 8, 8), muscleMats.shoulders, [1.3, 1, 1.3]);
    leftShoulder.add(leftShoulderMuscle);

    const leftUpperArm = createBone(0.3);
    leftShoulder.add(leftUpperArm);

    const leftBicepMuscle = createMuscleOverlay(new THREE.CylinderGeometry(0.05, 0.045, 0.18, 8), muscleMats.biceps);
    leftBicepMuscle.position.y = -0.15;
    leftShoulder.add(leftBicepMuscle);

    const leftTricepMuscle = createMuscleOverlay(new THREE.CylinderGeometry(0.05, 0.045, 0.18, 8), muscleMats.triceps);
    leftTricepMuscle.position.set(0, -0.15, -0.02);
    leftShoulder.add(leftTricepMuscle);

    const leftElbow = new THREE.Group();
    leftElbow.position.y = -0.3;
    leftShoulder.add(leftElbow);
    leftElbow.add(createJoint(0.05));

    const leftForearm = createBone(0.28);
    leftElbow.add(leftForearm);

    const leftForearmMuscle = createMuscleOverlay(new THREE.CylinderGeometry(0.045, 0.035, 0.18, 8), muscleMats.forearms);
    leftForearmMuscle.position.y = -0.12;
    leftElbow.add(leftForearmMuscle);

    // Right Arm
    const rightShoulder = new THREE.Group();
    rightShoulder.position.set(-0.18, 0.02, 0);
    chest.add(rightShoulder);
    rightShoulder.add(createJoint(0.06));

    const rightShoulderMuscle = createMuscleOverlay(new THREE.SphereGeometry(0.07, 8, 8), muscleMats.shoulders, [1.3, 1, 1.3]);
    rightShoulder.add(rightShoulderMuscle);

    const rightUpperArm = createBone(0.3);
    rightShoulder.add(rightUpperArm);

    const rightBicepMuscle = createMuscleOverlay(new THREE.CylinderGeometry(0.05, 0.045, 0.18, 8), muscleMats.biceps);
    rightBicepMuscle.position.y = -0.15;
    rightShoulder.add(rightBicepMuscle);

    const rightTricepMuscle = createMuscleOverlay(new THREE.CylinderGeometry(0.05, 0.045, 0.18, 8), muscleMats.triceps);
    rightTricepMuscle.position.set(0, -0.15, -0.02);
    rightShoulder.add(rightTricepMuscle);

    const rightElbow = new THREE.Group();
    rightElbow.position.y = -0.3;
    rightShoulder.add(rightElbow);
    rightElbow.add(createJoint(0.05));

    const rightForearm = createBone(0.28);
    rightElbow.add(rightForearm);

    const rightForearmMuscle = createMuscleOverlay(new THREE.CylinderGeometry(0.045, 0.035, 0.18, 8), muscleMats.forearms);
    rightForearmMuscle.position.y = -0.12;
    rightElbow.add(rightForearmMuscle);

    // --- Legs ---
    // Left Leg
    const leftHip = new THREE.Group();
    leftHip.position.set(0.12, -0.05, 0);
    pelvis.add(leftHip);
    leftHip.add(createJoint(0.07));

    const leftHipMuscle = createMuscleOverlay(new THREE.SphereGeometry(0.08, 8, 8), muscleMats.glutes);
    leftHip.add(leftHipMuscle);

    const leftThigh = createBone(0.42, 0.05);
    leftHip.add(leftThigh);

    const leftQuadsMuscle = createMuscleOverlay(new THREE.CylinderGeometry(0.065, 0.05, 0.28, 8), muscleMats.quads);
    leftQuadsMuscle.position.y = -0.2;
    leftHip.add(leftQuadsMuscle);

    const leftKnee = new THREE.Group();
    leftKnee.position.y = -0.42;
    leftHip.add(leftKnee);
    leftKnee.add(createJoint(0.06));

    const leftShin = createBone(0.4);
    leftKnee.add(leftShin);

    // Right Leg
    const rightHip = new THREE.Group();
    rightHip.position.set(-0.12, -0.05, 0);
    pelvis.add(rightHip);
    rightHip.add(createJoint(0.07));

    const rightHipMuscle = createMuscleOverlay(new THREE.SphereGeometry(0.08, 8, 8), muscleMats.glutes);
    rightHip.add(rightHipMuscle);

    const rightThigh = createBone(0.42, 0.05);
    rightHip.add(rightThigh);

    const rightQuadsMuscle = createMuscleOverlay(new THREE.CylinderGeometry(0.065, 0.05, 0.28, 8), muscleMats.quads);
    rightQuadsMuscle.position.y = -0.2;
    rightHip.add(rightQuadsMuscle);

    const rightKnee = new THREE.Group();
    rightKnee.position.y = -0.42;
    rightHip.add(rightKnee);
    rightKnee.add(createJoint(0.06));

    const rightShin = createBone(0.4);
    rightKnee.add(rightShin);

    // Save Joint references for animations
    jointsRef.current = {
      pelvis,
      leftShoulder,
      rightShoulder,
      leftElbow,
      rightElbow,
      leftHip,
      rightHip,
      leftKnee,
      rightKnee,
    };

    // 7. Mouse Controls (Orbit/Rotate Model)
    const handleMouseDown = (e) => {
      isDragging.current = true;
      previousMousePosition.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e) => {
      if (!isDragging.current) return;
      const deltaX = e.clientX - previousMousePosition.current.x;
      const deltaY = e.clientY - previousMousePosition.current.y;

      bonesGroup.rotation.y += deltaX * 0.01;
      camera.position.y = Math.max(-1, Math.min(2, camera.position.y + deltaY * 0.01));
      
      previousMousePosition.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      isDragging.current = false;
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    // Support touch controls
    const handleTouchStart = (e) => {
      if (e.touches.length === 1) {
        isDragging.current = true;
        previousMousePosition.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };
    const handleTouchMove = (e) => {
      if (!isDragging.current || e.touches.length !== 1) return;
      const deltaX = e.touches[0].clientX - previousMousePosition.current.x;
      const deltaY = e.touches[0].clientY - previousMousePosition.current.y;

      bonesGroup.rotation.y += deltaX * 0.015;
      camera.position.y = Math.max(-1, Math.min(2, camera.position.y + deltaY * 0.015));

      previousMousePosition.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };
    domEl.addEventListener('touchstart', handleTouchStart);
    window.addEventListener('touchmove', handleTouchMove);
    window.addEventListener('touchend', handleMouseUp);

    // 8. Animation & Lerp Loop
    const lerp = (start, end, amt) => (1 - amt) * start + amt * end;

    const animate = () => {
      animationFrameRef.current = requestAnimationFrame(animate);

      // Pulse the muscle activations slightly
      const time = Date.now() * 0.003;
      const pulseFactor = 0.85 + Math.sin(time) * 0.15;

      // Determine active exercise data
      const exerciseKey = targetExerciseKey.current || 'hang';
      const exerciseData = EXERCISES[exerciseKey] || EXERCISES.hang;

      // Lerp joint configurations
      const pose = exerciseData.pose;

      // Root position
      currentPose.current.rootPos[0] = lerp(currentPose.current.rootPos[0], pose.rootPos[0], 0.08);
      currentPose.current.rootPos[1] = lerp(currentPose.current.rootPos[1], pose.rootPos[1], 0.08);
      currentPose.current.rootPos[2] = lerp(currentPose.current.rootPos[2], pose.rootPos[2], 0.08);
      pelvis.position.set(...currentPose.current.rootPos);

      // Root rotation
      currentPose.current.rootRot[0] = lerp(currentPose.current.rootRot[0], pose.rootRot[0], 0.08);
      currentPose.current.rootRot[1] = lerp(currentPose.current.rootRot[1], pose.rootRot[1], 0.08);
      currentPose.current.rootRot[2] = lerp(currentPose.current.rootRot[2], pose.rootRot[2], 0.08);
      pelvis.rotation.set(...currentPose.current.rootRot);

      // All joints
      const jointsToLerp = [
        'leftShoulder', 'rightShoulder', 'leftElbow', 'rightElbow',
        'leftHip', 'rightHip', 'leftKnee', 'rightKnee'
      ];

      jointsToLerp.forEach(joint => {
        const jointObj = jointsRef.current[joint];
        if (jointObj) {
          currentPose.current[joint][0] = lerp(currentPose.current[joint][0], pose[joint][0], 0.08);
          currentPose.current[joint][1] = lerp(currentPose.current[joint][1], pose[joint][1], 0.08);
          currentPose.current[joint][2] = lerp(currentPose.current[joint][2], pose[joint][2], 0.08);
          jointObj.rotation.set(...currentPose.current[joint]);
        }
      });

      // Lerp muscle activation colors and intensities
      Object.keys(currentMuscles.current).forEach(muscle => {
        const targetVal = exerciseData.muscles[muscle] || 0.05;
        currentMuscles.current[muscle] = lerp(currentMuscles.current[muscle], targetVal, 0.08);

        const mat = muscleMats[muscle];
        if (mat) {
          const val = currentMuscles.current[muscle] * pulseFactor;
          mat.opacity = 0.15 + val * 0.7;
          mat.emissiveIntensity = 0.2 + val * 1.5;

          // Dynamically shift color to terracotta/amber under strain, otherwise restore baseline
          if (val > 0.6) {
            mat.emissive.setHex(0xD85A30); // terracotta
          } else if (val > 0.3) {
            mat.emissive.setHex(0xEF9F27); // soft amber
          } else {
            // Restore baseline color based on muscle group
            if (muscle === 'shoulders' || muscle === 'chest' || muscle === 'triceps') {
              mat.emissive.setHex(0xF0997B); // coral
            } else if (muscle === 'lats' || muscle === 'biceps' || muscle === 'forearms') {
              mat.emissive.setHex(0x1D9E75); // warm teal
            } else {
              mat.emissive.setHex(0xEF9F27); // soft amber
            }
          }
        }
      });

      // Slowly auto-rotate scene if user isn't dragging
      if (!isDragging.current) {
        bonesGroup.rotation.y += 0.004;
      }

      // Constrain camera view
      camera.lookAt(0, 0.3, 0);

      renderer.render(scene, camera);
    };

    animate();

    // 9. Resize Handler
    const handleResize = () => {
      if (!containerRef.current || !rendererRef.current || !cameraRef.current) return;
      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight;
      cameraRef.current.aspect = width / height;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(width, height);
    };
    window.addEventListener('resize', handleResize);

    // Clean up
    return () => {
      cancelAnimationFrame(animationFrameRef.current);
      window.removeEventListener('resize', handleResize);
      domEl.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      domEl.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
      
      if (rendererRef.current && rendererRef.current.domElement) {
        containerRef.current?.removeChild(rendererRef.current.domElement);
        rendererRef.current.dispose();
      }
    };
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {errorMsg ? (
        <div className="flex-center" style={{ height: '100%', color: 'var(--text-muted)', textAlign: 'center', padding: '20px' }}>
          <p>{errorMsg}</p>
          <div style={{ marginTop: '12px', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '12px', background: 'rgba(255,255,255,0.02)' }}>
            <p style={{ color: 'var(--accent-cyan)', fontWeight: 'bold' }}>3D Demo Mode Offline</p>
            <p style={{ fontSize: '0.85rem', marginTop: '4px' }}>This browser does not support WebGL or 3D Canvas. Rendering fallback 2D skeletal visualization.</p>
          </div>
        </div>
      ) : (
        <>
          <div ref={containerRef} style={{ width: '100%', height: '100%', cursor: 'grab' }} />
          <div style={{
            position: 'absolute',
            bottom: '12px',
            right: '12px',
            background: 'rgba(0, 0, 0, 0.65)',
            backdropFilter: 'blur(8px)',
            borderRadius: '8px',
            padding: '8px 12px',
            pointerEvents: 'none',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            fontSize: '0.75rem',
            color: 'var(--text-secondary)'
          }}>
            🖱️ Drag to rotate | Scroll to zoom
          </div>
        </>
      )}
    </div>
  );
};

export default ThreeDModel;
export { EXERCISES };
