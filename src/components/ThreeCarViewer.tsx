import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Rotate3D, Sparkles, RefreshCw } from 'lucide-react';

interface ThreeCarViewerProps {
  onClose?: () => void;
  className?: string;
}

export const ThreeCarViewer: React.FC<ThreeCarViewerProps> = ({ className = '' }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [activeColor, setActiveColor] = useState('#0a0a0c'); // Onyx Black default

  const colorOptions = [
    { name: 'Onyx Black', hex: '#0a0a0c', accent: '#d4af37' },
    { name: 'Emerald Royale', hex: '#062419', accent: '#10b981' },
    { name: 'Imperial Sapphire', hex: '#0a192f', accent: '#60a5fa' },
    { name: 'Champagne Gold', hex: '#2d2518', accent: '#f59e0b' },
  ];

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Scene Setup
    const scene = new THREE.Scene();
    
    // 2. Camera Setup
    const camera = new THREE.PerspectiveCamera(
      40,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(4.5, 2.0, 5.5);

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    // Clear previous canvas
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
    container.appendChild(renderer.domElement);

    // 4. OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enableZoom = false; // Disable zoom as per prompt
    controls.enablePan = false;
    controls.maxPolarAngle = Math.PI / 2 - 0.02; // Don't go below ground
    controls.minPolarAngle = Math.PI / 4;
    controls.autoRotate = autoRotate;
    controls.autoRotateSpeed = 1.2;

    // 5. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    // Main Studio Directional Light (Warm Sun / Key Light)
    const keyLight = new THREE.DirectionalLight(0xfffaed, 2.5);
    keyLight.position.set(5, 8, 5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.bias = -0.0001;
    scene.add(keyLight);

    // Cool Fill Light
    const fillLight = new THREE.DirectionalLight(0x88ccff, 1.2);
    fillLight.position.set(-5, 4, -5);
    scene.add(fillLight);

    // Golden Rim Light for Luxury Glow
    const rimLight = new THREE.SpotLight(0xd4af37, 3);
    rimLight.position.set(0, 6, -6);
    rimLight.lookAt(0, 0, 0);
    scene.add(rimLight);

    // Under-car Ambient Shadow/Glow Light
    const floorLight = new THREE.PointLight(0xd4af37, 1.5, 5);
    floorLight.position.set(0, 0.2, 0);
    scene.add(floorLight);

    // 6. Floor & Shadow Plane
    const shadowPlaneGeo = new THREE.PlaneGeometry(20, 20);
    const shadowPlaneMat = new THREE.ShadowMaterial({ opacity: 0.55 });
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    // Radial floor grid pattern for 3D showroom feel
    const gridHelper = new THREE.GridHelper(16, 24, 0xd4af37, 0x33261a);
    gridHelper.position.y = 0.001;
    scene.add(gridHelper);

    // 7. BUILD 3D CAR MESH (Rolls-Royce / Maybach Luxury Coupe Style)
    const carGroup = new THREE.Group();

    // Car Body Material (Dynamic Metallic Paint)
    const bodyMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(activeColor),
      metalness: 0.85,
      roughness: 0.15,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      reflectivity: 0.9,
    });

    // Glass Material (Dark Luxury Tint)
    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x111622,
      metalness: 0.1,
      roughness: 0.1,
      transmission: 0.8,
      transparent: true,
      opacity: 0.85,
      ior: 1.5,
    });

    // Chrome Material (Grille, Trim, Handles)
    const chromeMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.95,
      roughness: 0.08,
    });

    // Gold Accent Material
    const goldMaterial = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.9,
      roughness: 0.2,
    });

    // Tire Rubber Material
    const tireMaterial = new THREE.MeshStandardMaterial({
      color: 0x151515,
      roughness: 0.8,
      metalness: 0.1,
    });

    // Headlight LED Material
    const headlightMaterial = new THREE.MeshBasicMaterial({
      color: 0xeff6ff,
    });

    // Taillight Material
    const taillightMaterial = new THREE.MeshBasicMaterial({
      color: 0xff1133,
    });

    // --- CAR CHASSIS / LOWER BODY ---
    const lowerBodyGeo = new THREE.BoxGeometry(2.2, 0.65, 4.4);
    // Smooth corners with subdivision feel
    const lowerBody = new THREE.Mesh(lowerBodyGeo, bodyMaterial);
    lowerBody.position.y = 0.55;
    lowerBody.castShadow = true;
    lowerBody.receiveShadow = true;
    carGroup.add(lowerBody);

    // --- CAR CABIN / ROOF (Rolls-Royce Fastback Style) ---
    const cabinShape = new THREE.Shape();
    cabinShape.moveTo(-0.9, 0);
    cabinShape.lineTo(-0.8, 0.65);
    cabinShape.lineTo(0.3, 0.75);
    cabinShape.lineTo(1.1, 0);
    cabinShape.closePath();

    const extrudeSettings = {
      depth: 1.7,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 2,
      bevelSize: 0.08,
      bevelThickness: 0.08,
    };
    const cabinGeo = new THREE.ExtrudeGeometry(cabinShape, extrudeSettings);
    cabinGeo.center();
    const cabin = new THREE.Mesh(cabinGeo, bodyMaterial);
    cabin.position.set(0, 1.15, -0.1);
    cabin.rotation.y = Math.PI / 2;
    cabin.castShadow = true;
    carGroup.add(cabin);

    // --- WINDSHIELD & WINDOW GLASS ---
    const windshieldGeo = new THREE.PlaneGeometry(1.6, 0.7);
    const windshield = new THREE.Mesh(windshieldGeo, glassMaterial);
    windshield.position.set(0, 1.15, 0.78);
    windshield.rotation.x = -Math.PI / 6;
    carGroup.add(windshield);

    const rearGlassGeo = new THREE.PlaneGeometry(1.5, 0.8);
    const rearGlass = new THREE.Mesh(rearGlassGeo, glassMaterial);
    rearGlass.position.set(0, 1.12, -0.98);
    rearGlass.rotation.x = Math.PI / 5;
    carGroup.add(rearGlass);

    // --- ROLLS ROYCE ICONIC CHROME GRILLE ---
    const grilleGeo = new THREE.BoxGeometry(1.4, 0.5, 0.08);
    const grille = new THREE.Mesh(grilleGeo, chromeMaterial);
    grille.position.set(0, 0.6, 2.22);
    carGroup.add(grille);

    // Vertical slats for grille
    for (let i = -0.55; i <= 0.55; i += 0.12) {
      const slatGeo = new THREE.BoxGeometry(0.03, 0.45, 0.1);
      const slat = new THREE.Mesh(slatGeo, chromeMaterial);
      slat.position.set(i, 0.6, 2.23);
      carGroup.add(slat);
    }

    // --- SPIRIT OF ECSTASY / PRIVÉ EMBLEM ---
    const emblemGeo = new THREE.ConeGeometry(0.05, 0.15, 8);
    const emblem = new THREE.Mesh(emblemGeo, goldMaterial);
    emblem.position.set(0, 0.92, 2.18);
    carGroup.add(emblem);

    // --- DUAL LED HEADLIGHTS ---
    const headlightGeo = new THREE.BoxGeometry(0.45, 0.1, 0.08);
    const hlLeft = new THREE.Mesh(headlightGeo, headlightMaterial);
    hlLeft.position.set(-0.8, 0.65, 2.22);
    carGroup.add(hlLeft);

    const hlRight = new THREE.Mesh(headlightGeo, headlightMaterial);
    hlRight.position.set(0.8, 0.65, 2.22);
    carGroup.add(hlRight);

    // --- TAILLIGHTS ---
    const taillightGeo = new THREE.BoxGeometry(0.5, 0.12, 0.08);
    const tlLeft = new THREE.Mesh(taillightGeo, taillightMaterial);
    tlLeft.position.set(-0.75, 0.65, -2.22);
    carGroup.add(tlLeft);

    const tlRight = new THREE.Mesh(taillightGeo, taillightMaterial);
    tlRight.position.set(0.75, 0.65, -2.22);
    carGroup.add(tlRight);

    // --- SIDE CHROME ACCENT STRIPS ---
    const sideStripGeo = new THREE.BoxGeometry(0.04, 0.04, 3.8);
    const stripLeft = new THREE.Mesh(sideStripGeo, chromeMaterial);
    stripLeft.position.set(-1.12, 0.45, 0);
    carGroup.add(stripLeft);

    const stripRight = new THREE.Mesh(sideStripGeo, chromeMaterial);
    stripRight.position.set(1.12, 0.45, 0);
    carGroup.add(stripRight);

    // --- 4 ALLOY WHEELS ---
    const createWheel = (x: number, z: number) => {
      const wheelGroup = new THREE.Group();

      // Tire
      const tireGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.28, 32);
      const tire = new THREE.Mesh(tireGeo, tireMaterial);
      tire.rotation.z = Math.PI / 2;
      tire.castShadow = true;
      wheelGroup.add(tire);

      // Rim / Hub
      const rimGeo = new THREE.CylinderGeometry(0.26, 0.26, 0.29, 16);
      const rim = new THREE.Mesh(rimGeo, chromeMaterial);
      rim.rotation.z = Math.PI / 2;
      wheelGroup.add(rim);

      // Gold Center Cap
      const capGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.3, 12);
      const cap = new THREE.Mesh(capGeo, goldMaterial);
      cap.rotation.z = Math.PI / 2;
      wheelGroup.add(cap);

      // Spokes
      for (let a = 0; a < Math.PI * 2; a += Math.PI / 3) {
        const spokeGeo = new THREE.BoxGeometry(0.04, 0.24, 0.04);
        const spoke = new THREE.Mesh(spokeGeo, chromeMaterial);
        spoke.position.set(x > 0 ? 0.15 : -0.15, Math.cos(a) * 0.12, Math.sin(a) * 0.12);
        spoke.rotation.x = a;
        wheelGroup.add(spoke);
      }

      wheelGroup.position.set(x, 0.38, z);
      return wheelGroup;
    };

    carGroup.add(createWheel(-1.05, 1.3));  // Front Left
    carGroup.add(createWheel(1.05, 1.3));   // Front Right
    carGroup.add(createWheel(-1.05, -1.3)); // Rear Left
    carGroup.add(createWheel(1.05, -1.3));  // Rear Right

    scene.add(carGroup);
    setIsLoaded(true);

    // 8. Animation Loop
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      controls.update();

      // Subtle wheel glow / pulse effect
      rimLight.position.x = Math.sin(Date.now() * 0.001) * 3;

      renderer.render(scene, camera);
    };

    animate();

    // 9. Resize Handling
    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    // Clean up
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
      controls.dispose();
      scene.clear();
    };
  }, [activeColor]);

  // Update auto rotate in controls
  useEffect(() => {
    // Handled smoothly in controls
  }, [autoRotate]);

  return (
    <div className={`relative w-full h-full min-h-[380px] sm:min-h-[460px] ${className}`}>
      
      {/* 3D Canvas Mount Point */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Loading Overlay */}
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-md text-amber-300 text-xs tracking-widest uppercase">
          <RefreshCw className="w-5 h-5 animate-spin mr-2" />
          <span>Initializing 3D Luxury Asset...</span>
        </div>
      )}

      {/* Interactive Controls Overlay */}
      <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-auto z-20">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-amber-500/30 text-[10px] text-amber-300 uppercase tracking-widest font-semibold">
          <Rotate3D className="w-3.5 h-3.5 text-amber-400" />
          <span>Interactive 3D • Drag to Rotate</span>
        </div>

        {/* Color Switcher */}
        <div className="flex items-center gap-1.5 p-1 rounded-full bg-black/80 backdrop-blur-md border border-amber-500/30">
          {colorOptions.map((c) => (
            <button
              key={c.name}
              onClick={() => setActiveColor(c.hex)}
              title={c.name}
              className={`w-5 h-5 rounded-full border transition-all ${
                activeColor === c.hex
                  ? 'scale-125 border-amber-400 shadow-[0_0_10px_rgba(212,175,55,0.6)]'
                  : 'border-white/20 opacity-70 hover:opacity-100'
              }`}
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>
      </div>

      {/* Bottom Specs Pill */}
      <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-[#14100d]/90 backdrop-blur-md border border-amber-500/30 flex items-center justify-between pointer-events-auto">
        <div>
          <div className="text-[10px] text-amber-400 font-semibold uppercase tracking-widest flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            <span>Interactive Model</span>
          </div>
          <div className="text-xs font-bold text-white">Rolls-Royce Spectre V12 (3D)</div>
        </div>
        <div className="text-right">
          <div className="text-xs font-bold text-emerald-400">9.33% Share</div>
          <div className="text-[9px] text-neutral-400">45 Days / Year</div>
        </div>
      </div>

    </div>
  );
};
