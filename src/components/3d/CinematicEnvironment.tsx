'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sparkles, Stars } from '@react-three/drei';
import * as THREE from 'three';

export default function CinematicEnvironment() {
  const monolithsRef = useRef<THREE.Group>(null);
  
  // Generate random positions for monolithic structures
  const monoliths = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => {
      return {
        position: [
          (Math.random() - 0.5) * 40,
          (Math.random() - 0.5) * 20,
          -Math.random() * 50 - 10
        ] as [number, number, number],
        scale: [
          Math.random() * 2 + 1,
          Math.random() * 10 + 5,
          Math.random() * 2 + 1
        ] as [number, number, number],
        rotation: [
          Math.random() * Math.PI * 0.1,
          Math.random() * Math.PI * 2,
          Math.random() * Math.PI * 0.1
        ] as [number, number, number]
      };
    });
  }, []);

  useFrame((state, delta) => {
    if (monolithsRef.current) {
      // Very slow ambient rotation of the entire environment
      monolithsRef.current.rotation.y += delta * 0.05;
    }
  });

  return (
    <>
      {/* Fog to create depth and mystery (Storm Blue color) */}
      <fog attach="fog" args={['#0F172A', 10, 50]} />
      
      {/* Lighting setup */}
      <ambientLight intensity={0.2} color="#94A3B8" />
      <directionalLight 
        position={[10, 20, 10]} 
        intensity={1.5} 
        color="#F59E0B" // Amber
        castShadow
      />
      <spotLight 
        position={[-10, 5, -10]} 
        intensity={2} 
        color="#14532D" // Deep Moss
        distance={30}
        angle={Math.PI / 3}
        penumbra={1}
      />

      {/* Abstract Monolithic Structures */}
      <group ref={monolithsRef}>
        {monoliths.map((props, i) => (
          <Float key={i} speed={1} rotationIntensity={0.2} floatIntensity={0.5}>
            <mesh position={props.position} scale={props.scale} rotation={props.rotation}>
              <boxGeometry />
              <meshStandardMaterial 
                color="#334155" 
                roughness={0.7} 
                metalness={0.8}
                envMapIntensity={0.5}
              />
            </mesh>
          </Float>
        ))}
      </group>

      {/* Atmosphere Particles */}
      <Sparkles count={500} scale={50} size={2} speed={0.4} opacity={0.3} color="#D97706" />
      <Stars radius={50} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
    </>
  );
}
