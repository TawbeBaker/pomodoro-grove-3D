import React, { useRef, useEffect, useState, Suspense, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import type { ThreeEvent } from '@react-three/fiber';
import { OrbitControls, useGLTF, Html } from '@react-three/drei';
import { useGame } from '../contexts/useGame';
import { weatherManager, type TimeOfDay } from '../utils/weather';
import { usePlantStore, useGrowAllPlants, useUnlockPlantsFromDedication } from '../hooks/usePlantStore';
import { PlantMenu } from './PlantMenu';
import { GameOverlay } from './GameOverlay';
import { AmbientParticles } from './ParticleEffects';
import { PLANT_CATALOG } from '../types/plant';
import type { PlantInstance } from '../types/plant';
import * as THREE from 'three';

// Bright cartoony sky
function Sky({ timeOfDay }: { timeOfDay: TimeOfDay }) {
  const skyRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    if (skyRef.current) {
      const material = skyRef.current.material as THREE.MeshBasicMaterial;
      // Bright cartoony sky colors
      const skyColors: Record<string, string> = {
        dawn: '#FFE4B5',     // Bright warm
        morning: '#87CEEB',  // Bright sky blue
        noon: '#00BFFF',     // Deep sky blue
        afternoon: '#87CEEB', // Sky blue
        evening: '#FFA500',  // Bright orange
        night: '#4169E1'     // Royal blue
      };
      material.color.setStyle(skyColors[timeOfDay.id] || '#87CEEB');
    }
  }, [timeOfDay]);

  return (
    <mesh ref={skyRef}>
      <sphereGeometry args={[80, 32, 32]} />
      <meshBasicMaterial side={THREE.BackSide} />
    </mesh>
  );
}

// Interactive 3D Plant component with hover and click effects
function InteractivePlant({ 
  plant, 
  onRemove,
  onMove,
  deleteMode,
  onDragStateChange,
}: { 
  plant: PlantInstance;
  onRemove: (id: string) => void;
  onMove: (id: string, position: [number, number, number]) => void;
  deleteMode: boolean;
  onDragStateChange: (dragging: boolean) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const isDragging = useRef(false);
  const dragStarted = useRef(false);
  const pressTimeout = useRef<number | null>(null);
  const meshRef = useRef<THREE.Group>(null);
  
  // Get the correct model path based on plant size
  const plantType = PLANT_CATALOG.find(p => p.id === plant.typeId);
  const modelPath = plantType?.models[plant.size] || plantType?.models.small || '';
  
  const gltf = useGLTF(modelPath);

  useEffect(() => {
    if (meshRef.current) {
      meshRef.current.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.castShadow = true;
          child.receiveShadow = true;
        }
      });
    }
  }, [gltf.scene]);

  const baseYOffset = useMemo(() => {
    if (!gltf.scene) return 0;
    const box = new THREE.Box3().setFromObject(gltf.scene);
    return -box.min.y;
  }, [gltf.scene]);

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(true);
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = () => {
    setHovered(false);
    if (pressTimeout.current) {
      clearTimeout(pressTimeout.current);
      pressTimeout.current = null;
    }
    if (isDragging.current) {
      isDragging.current = false;
      dragStarted.current = false;
      onDragStateChange(false);
    }
    document.body.style.cursor = 'default';
  };

  const startDrag = () => {
    isDragging.current = true;
    dragStarted.current = true;
    onDragStateChange(true);
  };

  const stopDrag = () => {
    if (!isDragging.current) return;
    isDragging.current = false;
    dragStarted.current = false;
    onDragStateChange(false);
  };

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (pressTimeout.current) clearTimeout(pressTimeout.current);
    pressTimeout.current = window.setTimeout(() => {
      startDrag();
    }, 160);
  };

  const handlePointerMove = (e: ThreeEvent<PointerEvent>) => {
    if (!isDragging.current) return;
    const { x, z } = e.point;
    const distance = Math.sqrt(x * x + z * z);
    if (distance > 11) return;
    onMove(plant.id, [x, 0, z]);
  };

  const handlePointerUp = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (pressTimeout.current) {
      clearTimeout(pressTimeout.current);
      pressTimeout.current = null;
    }
    if (isDragging.current) {
      stopDrag();
      return;
    }
    if (deleteMode) {
      onRemove(plant.id);
    }
  };

  if (!gltf.scene) {
    return (
      <mesh 
        position={plant.position} 
        scale={plant.scale} 
        rotation={plant.rotation} 
        castShadow 
        receiveShadow
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshLambertMaterial color="#8B4513" />
      </mesh>
    );
  }

  return (
    <group
      ref={meshRef}
      position={[plant.position[0], plant.position[1] + baseYOffset * plant.scale, plant.position[2]]}
      rotation={plant.rotation}
      scale={hovered ? plant.scale * 1.1 : plant.scale}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
    >
      <primitive object={gltf.scene.clone()} />
    </group>
  );
}

// Bright cartoony lighting
function Lighting({ timeOfDay }: { timeOfDay: TimeOfDay }) {
  const lightColors: Record<string, string> = {
    dawn: '#FFD700',      // Bright gold
    morning: '#FFE4B5',   // Bright warm white
    noon: '#FFFFFF',      // Pure white
    afternoon: '#FFFACD', // Bright lemon
    evening: '#FFA500',   // Bright orange
    night: '#87CEEB'      // Bright sky blue
  };

  return (
    <>
      <ambientLight intensity={0.8} color={lightColors[timeOfDay.id] || '#FFFFFF'} />
      <directionalLight
        position={[5, 15, 5]}
        intensity={1.5}
        color={lightColors[timeOfDay.id] || '#FFFFFF'}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-far={50}
        shadow-camera-left={-15}
        shadow-camera-right={15}
        shadow-camera-top={15}
        shadow-camera-bottom={-15}
      />
      <pointLight position={[-8, 12, -8]} intensity={0.6} color="#FFB6C1" />
      <pointLight position={[8, 10, 8]} intensity={0.5} color="#98FB98" />
      <pointLight position={[0, 8, -10]} intensity={0.4} color="#DDA0DD" />
    </>
  );
}

// Enhanced particle system for study effects
function StudyParticles({ isStudying }: { isStudying: boolean }) {
  const particlesRef = useRef<THREE.Points>(null);
  const particleCount = 100;

  useEffect(() => {
    if (particlesRef.current) {
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);

      for (let i = 0; i < particleCount; i++) {
        // Create particles in a sphere around the grove
        const radius = 15 + Math.random() * 10;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.random() * Math.PI;

        positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = Math.random() * 8 + 2;
        positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);

        // Colorful particles
        const colorOptions = [
          [1, 0.8, 0], // Gold
          [0.5, 1, 1], // Cyan
          [1, 0.5, 1], // Magenta
          [1, 1, 0.5], // Yellow
          [0.5, 1, 0.5]  // Green
        ];
        const color = colorOptions[Math.floor(Math.random() * colorOptions.length)];
        colors[i * 3] = color[0];
        colors[i * 3 + 1] = color[1];
        colors[i * 3 + 2] = color[2];
      }

      particlesRef.current.geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      particlesRef.current.geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    }
  }, []);

  if (!isStudying) return null;

  return (
    <points ref={particlesRef}>
      <bufferGeometry />
      <pointsMaterial
        size={0.15}
        vertexColors
        transparent
        opacity={0.9}
        sizeAttenuation={true}
      />
    </points>
  );
}

// Main 3D scene with interactive plants
function Scene({ onGroundClick, deleteMode, onDragStateChange, isDragging }: { onGroundClick: (position: [number, number, number]) => void; deleteMode: boolean; onDragStateChange: (dragging: boolean) => void; isDragging: boolean }) {
  const { gameState } = useGame();
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>(weatherManager.getCurrentTimeOfDay());
  const { plants, removePlant, addFocusPoints, updatePlantPosition } = usePlantStore();
  const growAllPlants = useGrowAllPlants();
  const unlockPlants = useUnlockPlantsFromDedication();

  // Update time of day
  useEffect(() => {
    const updateTime = () => {
      setTimeOfDay(weatherManager.updateWeather(gameState.playerStats.totalDedication / 60).timeOfDay);
    };

    updateTime();
    const interval = setInterval(updateTime, 60000); // Update every minute
    return () => clearInterval(interval);
  }, [gameState.playerStats.totalDedication]);

  // Award focus points and grow plants when Pomodoro session completes
  useEffect(() => {
    if (gameState.currentSession && !gameState.currentSession.active && gameState.currentSession.endTime) {
      const sessionDuration = gameState.currentSession.duration;
      const focusEarned = Math.floor(sessionDuration / 60); // 1 FP per minute
      
      addFocusPoints(focusEarned);
      growAllPlants(focusEarned);
      
      // Unlock plants based on total dedication
      const totalMinutes = gameState.playerStats.totalDedication / 60;
      unlockPlants(totalMinutes);
    }
  }, [gameState.currentSession?.endTime]);

  // Handle ground click for plant placement
  const handleGroundClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    const point = e.point;
    // Constrain to circular garden bounds
    const distance = Math.sqrt(point.x * point.x + point.z * point.z);
    if (distance > 11) return; // Outside circular boundary
    onGroundClick([point.x, 0, point.z]);
  };

  return (
    <>
      <Lighting timeOfDay={timeOfDay} />
      
      {/* Interactive ground - circular */}
      <mesh 
        receiveShadow 
        position={[0, -0.1, 0]} 
        rotation={[-Math.PI / 2, 0, 0]}
        onClick={handleGroundClick}
      >
        <circleGeometry args={[12, 64]} />
        <meshLambertMaterial color="#90EE90" />
      </mesh>
      
      {/* Ground border */}
      <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[11.8, 12, 64]} />
        <meshBasicMaterial color="#6B8E23" />
      </mesh>
      
      <Sky timeOfDay={timeOfDay} />

      {/* Render interactive plants from store */}
      {plants.map(plant => (
        <InteractivePlant 
          key={plant.id} 
          plant={plant} 
          onRemove={removePlant}
          onMove={updatePlantPosition}
          deleteMode={deleteMode}
          onDragStateChange={onDragStateChange}
        />
      ))}

      <StudyParticles isStudying={gameState.currentSession?.active || false} />
      <AmbientParticles />

      {/* Camera controls - constrained to bounded area */}
      <OrbitControls
        enablePan={false}
        enableZoom={!isDragging}
        enableRotate={!isDragging}
        minDistance={8}
        maxDistance={20}
        minPolarAngle={Math.PI * 0.25}
        maxPolarAngle={Math.PI * 0.45}
        target={[0, 0, 0]}
        enableDamping={true}
        dampingFactor={0.05}
      />
    </>
  );
}

// Loading fallback
function Loader() {
  return (
    <Html center>
      <div style={{
        color: 'white',
        fontSize: '24px',
        fontWeight: 'bold',
        textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
      }}>
        Loading 3D Grove...
      </div>
    </Html>
  );
}

// Main 3D Grove component with interactive plant system
export const Grove3D: React.FC = () => {
  const [selectedPlantType, setSelectedPlantType] = useState<string | null>(null);
  const [deleteMode, setDeleteMode] = useState(false);
  const [backgroundColor, setBackgroundColor] = useState('#87ceeb');
  const [isDragging, setIsDragging] = useState(false);
  const { addPlant } = usePlantStore();

  useEffect(() => {
    document.documentElement.style.setProperty('--grove-bg', backgroundColor);
    document.body.style.background = backgroundColor;
  }, [backgroundColor]);

  const handlePlantSelected = (typeId: string) => {
    setSelectedPlantType(typeId);
  };

  const handleGroundClick = (position: [number, number, number]) => {
    if (selectedPlantType) {
      addPlant(selectedPlantType, position);
      setSelectedPlantType(null);
    }
  };

  return (
    <div style={{ width: '100%', height: '100vh', position: 'relative' }}>
      {/* Game stats and UI overlay */}
      <GameOverlay backgroundColor={backgroundColor} onBackgroundColorChange={setBackgroundColor} />

      {/* Delete mode toggle */}
      <button
        className={`delete-toggle ${deleteMode ? 'active' : ''}`}
        onClick={() => setDeleteMode(!deleteMode)}
        title="Toggle delete mode"
      >
        ✂️
      </button>
      
      {/* Plant selection menu */}
      <PlantMenu onPlantSelected={handlePlantSelected} />
      
      {/* Placement mode indicator */}
      {selectedPlantType && (
        <div style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          background: 'rgba(102, 126, 234, 0.9)',
          color: 'white',
          padding: '20px 40px',
          borderRadius: '15px',
          fontSize: '18px',
          fontWeight: 'bold',
          boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
          pointerEvents: 'none',
          zIndex: 999,
        }}>
          🌱 Click on the ground to place your plant
          <div style={{ fontSize: '14px', marginTop: '8px', opacity: 0.9 }}>
            Press ESC to cancel
          </div>
        </div>
      )}

      {/* 3D Canvas */}
      <Canvas
        shadows
        camera={{ position: [10, 8, 10], fov: 60 }}
        gl={{ antialias: true }}
        style={{ background: backgroundColor }}
        onPointerMissed={() => {
          if (selectedPlantType) {
            setSelectedPlantType(null);
          }
        }}
      >
        <Suspense fallback={<Loader />}>
          <Scene
            onGroundClick={handleGroundClick}
            deleteMode={deleteMode}
            onDragStateChange={setIsDragging}
            isDragging={isDragging}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};