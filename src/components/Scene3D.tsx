"use client";

import { useRef, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Float, PerspectiveCamera, Html } from '@react-three/drei';
import { Group } from 'three';
import { gsap } from 'gsap';
import Camera3D from './Camera3D';

const FloatingCameraWidget = () => {
  const cameraGroupRef = useRef<Group>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (!cameraGroupRef.current) return;
    cameraGroupRef.current.scale.set(0.35, 0.35, 0.35);
    cameraGroupRef.current.rotation.set(0.2, -0.6, -0.1);
  }, []);

  const handleClick = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePointerOver = () => {
    setHovered(true);
    document.body.style.cursor = 'pointer';
    if (cameraGroupRef.current) {
      gsap.to(cameraGroupRef.current.scale, {
        x: 0.4, y: 0.4, z: 0.4,
        duration: 0.3,
        ease: 'power2.out'
      });
    }
  };

  const handlePointerOut = () => {
    setHovered(false);
    document.body.style.cursor = 'auto';
    if (cameraGroupRef.current) {
      gsap.to(cameraGroupRef.current.scale, {
        x: 0.35, y: 0.35, z: 0.35,
        duration: 0.3,
        ease: 'power2.out'
      });
    }
  };

  return (
    <group 
      position={[0.5, 0, 0]} // Aligned a little bit to the right
      onClick={handleClick}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      <Float
        speed={2}
        rotationIntensity={0.2}
        floatIntensity={0.5}
      >
        <Camera3D ref={cameraGroupRef} />
        
        {/* Tooltip Popup */}
        <Html position={[0, 1.5, 0]} center className="pointer-events-none" zIndexRange={[100, 0]}>
          <div className={`bg-[#050505]/80 text-cinematic-text px-[12px] py-[8px] rounded-[4px] font-sans text-[12px] font-medium tracking-widest-md uppercase whitespace-nowrap backdrop-blur-[10px] border border-white/10 transition-all duration-300 ease-out ${hovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[10px]'}`}>
            Click here to contact
          </div>
        </Html>
      </Float>
    </group>
  );
};

const Scene3D = () => {
  return (
    <div className="w-full h-full min-h-[300px] cursor-grab active:cursor-grabbing bg-transparent">
      {/* We use pointerEvents: auto on the canvas so the 3D object can be clicked,
          but the container itself is transparent to pointer events. */}
      <Canvas style={{ pointerEvents: 'auto' }}>
        <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={40} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <Environment preset="studio" />
        <FloatingCameraWidget />
      </Canvas>
    </div>
  );
};

export default Scene3D;
