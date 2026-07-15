'use client';

import { Canvas } from '@react-three/fiber';
import { useAppStore } from '@/store';
import { Suspense } from 'react';
import CameraController from './CameraController';
import CinematicEnvironment from './CinematicEnvironment';
import { Html, useProgress } from '@react-three/drei';

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="text-[var(--color-amber)] font-mono text-sm tracking-widest whitespace-nowrap">
        {progress.toFixed(0)}% [INITIALIZING PIPELINE]
      </div>
    </Html>
  );
}

export default function Scene() {
  const { isQuickViewMode, hasWebGLSupport } = useAppStore();

  if (isQuickViewMode || !hasWebGLSupport) return null;

  return (
    <div className="fixed inset-0 -z-10 bg-[var(--color-storm-blue)] pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 15], fov: 45 }}
        dpr={[1, 2]} // Cap DPR to 2 for performance
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      >
        <Suspense fallback={<Loader />}>
          <CameraController />
          <CinematicEnvironment />
        </Suspense>
      </Canvas>
    </div>
  );
}
