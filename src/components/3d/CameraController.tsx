'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useAppStore } from '@/store';
import * as THREE from 'three';

export default function CameraController() {
  const scrollProgress = useAppStore((state) => state.scrollProgress);
  const currentAct = useAppStore((state) => state.currentAct);
  
  // Create a persistent target vector for smooth interpolation
  const targetPosition = useRef(new THREE.Vector3(0, 2, 10));
  const lookAtTarget = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((state, delta) => {
    // Determine target positions based on Acts
    // Act 1: Hero
    if (currentAct === 1) {
      targetPosition.current.set(0, 0, 15);
      lookAtTarget.current.set(0, 0, 0);
    } 
    // Act 2: Philosophy
    else if (currentAct === 2) {
      targetPosition.current.set(5, 2, 5);
      lookAtTarget.current.set(0, -1, -5);
    }
    // Act 3: Projects
    else if (currentAct === 3) {
      targetPosition.current.set(-5, -2, 0);
      lookAtTarget.current.set(2, 0, -10);
    }
    // Act 4: Research
    else if (currentAct === 4) {
      targetPosition.current.set(0, 10, -5);
      lookAtTarget.current.set(0, 0, -20);
    }
    // Act 5: Contact
    else {
      targetPosition.current.set(0, 2, -25);
      lookAtTarget.current.set(0, 5, -50);
    }

    // Add parallax based on raw scroll progress to make the camera feel alive between acts
    const parallaxZ = scrollProgress * -10;
    
    // Smoothly damp the camera's position towards the target
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, targetPosition.current.x, 3, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, targetPosition.current.y, 3, delta);
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, targetPosition.current.z + parallaxZ, 3, delta);
    
    // Smoothly rotate the camera towards the lookAt target
    // We create a temporary object to calculate the target quaternion
    const tempObj = new THREE.Object3D();
    tempObj.position.copy(state.camera.position);
    tempObj.lookAt(lookAtTarget.current);
    
    state.camera.quaternion.slerp(tempObj.quaternion, delta * 2);
  });

  return null;
}
