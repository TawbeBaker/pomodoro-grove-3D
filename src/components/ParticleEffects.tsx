import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Growth celebration particles
export function GrowthParticles({ position }: { position: [number, number, number] }) {
  const particlesRef = useRef<THREE.Points>(null);
  const timeRef = useRef(0);

  useFrame((_state, delta) => {
    if (!particlesRef.current) return;
    
    timeRef.current += delta;
    const particles = particlesRef.current;
    const positions = particles.geometry.attributes.position;

    // Animate particles upward and outward
    for (let i = 0; i < positions.count; i++) {
      const i3 = i * 3;
      positions.array[i3 + 1] += delta * 2; // Move up
      
      // Fade out particles
      if (positions.array[i3 + 1] > 3) {
        positions.array[i3 + 1] = 0;
      }
    }
    
    positions.needsUpdate = true;
    
    // Fade out entire effect after 2 seconds
    if (timeRef.current > 2 && particles.material && !Array.isArray(particles.material)) {
      particles.material.opacity = Math.max(0, 1 - (timeRef.current - 2));
    }
  });

  const particleCount = 50;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount; i++) {
    // Create particles in a circle around the growth point
    const angle = (i / particleCount) * Math.PI * 2;
    const radius = Math.random() * 0.5;
    
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = Math.random() * 0.5;
    positions[i * 3 + 2] = Math.sin(angle) * radius;

    // Golden sparkles
    colors[i * 3] = 1;
    colors[i * 3 + 1] = 0.8 + Math.random() * 0.2;
    colors[i * 3 + 2] = 0;
  }

  return (
    <points ref={particlesRef} position={position}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          count={particleCount}
          array={colors}
          itemSize={3}
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.2}
        vertexColors
        transparent
        opacity={1}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Ambient floating particles for magical atmosphere
export function AmbientParticles() {
  const particlesRef = useRef<THREE.Points>(null);

  useFrame(() => {
    if (!particlesRef.current) return;
    
    particlesRef.current.rotation.y += 0.0002;
  });

  const particleCount = 50;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount; i++) {
    // Distribute particles in the garden area
    positions[i * 3] = (Math.random() - 0.5) * 25;
    positions[i * 3 + 1] = Math.random() * 10 + 2;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 25;

    // Soft pastel colors
    const colorChoice = Math.random();
    if (colorChoice < 0.33) {
      // Soft gold
      colors[i * 3] = 1;
      colors[i * 3 + 1] = 0.9;
      colors[i * 3 + 2] = 0.6;
    } else if (colorChoice < 0.66) {
      // Soft cyan
      colors[i * 3] = 0.6;
      colors[i * 3 + 1] = 0.9;
      colors[i * 3 + 2] = 1;
    } else {
      // Soft pink
      colors[i * 3] = 1;
      colors[i * 3 + 1] = 0.7;
      colors[i * 3 + 2] = 0.9;
    }
  }

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          count={particleCount}
          array={colors}
          itemSize={3}
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        vertexColors
        transparent
        opacity={0.4}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
