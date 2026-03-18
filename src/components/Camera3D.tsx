"use client";

import { forwardRef } from 'react';
import { Group } from 'three';

const Camera3D = forwardRef<Group, {}>((props, ref) => {
  return (
    <group ref={ref} dispose={null}>
      {/* Camera Body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[3, 2, 1.2]} />
        <meshStandardMaterial color="#222222" roughness={0.7} metalness={0.2} />
      </mesh>

      {/* Camera Lens Barrel */}
      <mesh position={[0, 0, 0.7]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.8, 0.8, 0.4, 32]} />
        <meshStandardMaterial color="#111111" roughness={0.5} metalness={0.8} />
      </mesh>

      {/* Camera Lens Glass */}
      <mesh position={[0, 0, 0.95]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 0.1, 32]} />
        <meshPhysicalMaterial 
          color="#000000" 
          metalness={0.9} 
          roughness={0.1} 
          envMapIntensity={1.0}
          clearcoat={1.0} 
          clearcoatRoughness={0.1}
          transmission={0.9} 
          ior={1.5}
        />
      </mesh>

      {/* Red Dot (Leica aesthetic) */}
      <mesh position={[1.1, 0.7, 0.65]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.05, 16]} />
        <meshStandardMaterial color="#E10600" />
      </mesh>

      {/* Top Dial 1 */}
      <mesh position={[-1, 1.05, 0]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 0.2, 16]} />
        <meshStandardMaterial color="#444444" metalness={0.8} roughness={0.4} />
      </mesh>

      {/* Shutter Button */}
      <mesh position={[1, 1.05, 0]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.2, 16]} />
        <meshStandardMaterial color="#666666" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Viewfinder block */}
      <mesh position={[0, 1.2, 0]}>
        <boxGeometry args={[1.2, 0.6, 1.0]} />
        <meshStandardMaterial color="#222222" roughness={0.6} metalness={0.3} />
      </mesh>
    </group>
  );
});

Camera3D.displayName = 'Camera3D';

export default Camera3D;
