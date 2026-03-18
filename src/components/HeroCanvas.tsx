"use client";

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const HeroCanvas = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // ── Scene setup ──────────────────────
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setClearColor(0x000000, 0);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // ── Particle creation ────────────────
    const WHITE_COUNT = 180;
    const RED_COUNT = 100;
    const BOKEH_COUNT = 60;
    const TOTAL = WHITE_COUNT + RED_COUNT;
    const BOUNDS_X = 8;
    const BOUNDS_Y = 5;

    // Main particles
    const positions = new Float32Array(TOTAL * 3);
    const colors = new Float32Array(TOTAL * 3);
    const velocities = new Float32Array(TOTAL * 3);
    const sizes = new Float32Array(TOTAL);

    for (let i = 0; i < TOTAL; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * BOUNDS_X * 2;
      positions[i * 3 + 1] = (Math.random() - 0.5) * BOUNDS_Y * 2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4;

      velocities[i * 3]     = (Math.random() - 0.5) * 0.0006;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.0006;
      velocities[i * 3 + 2] = 0;

      if (i < WHITE_COUNT) {
        // White particles
        colors[i * 3]     = 240 / 255;
        colors[i * 3 + 1] = 235 / 255;
        colors[i * 3 + 2] = 226 / 255;
        sizes[i] = 0.018;
      } else {
        // Red particles
        colors[i * 3]     = 192 / 255;
        colors[i * 3 + 1] = 22 / 255;
        colors[i * 3 + 2] = 15 / 255;
        sizes[i] = 0.022;
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    const mat = new THREE.PointsMaterial({
      vertexColors: true,
      size: 0.02,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.13,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const points = new THREE.Points(geo, mat);
    scene.add(points);

    // ── Bokeh layer ──────────────────────
    const bokehPositions = new Float32Array(BOKEH_COUNT * 3);
    for (let i = 0; i < BOKEH_COUNT; i++) {
      bokehPositions[i * 3]     = (Math.random() - 0.5) * 14;
      bokehPositions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      bokehPositions[i * 3 + 2] = -4 + (Math.random() - 0.5) * 2;
    }

    const bokehGeo = new THREE.BufferGeometry();
    bokehGeo.setAttribute('position', new THREE.BufferAttribute(bokehPositions, 3));

    const bokehMat = new THREE.PointsMaterial({
      color: 0xf0ebe2,
      size: 0.065,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.04,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const bokeh = new THREE.Points(bokehGeo, bokehMat);
    scene.add(bokeh);

    // ── Mouse parallax ───────────────────
    let targetX = 0, targetY = 0;
    const onMouseMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    // ── Resize handler ───────────────────
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    // ── Render loop ──────────────────────
    const animate = () => {
      // Drift particles
      const pos = geo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < TOTAL; i++) {
        pos.array[i * 3]     += velocities[i * 3];
        pos.array[i * 3 + 1] += velocities[i * 3 + 1];

        // Wrap at bounds
        if (pos.array[i * 3] > BOUNDS_X) pos.array[i * 3] = -BOUNDS_X;
        if (pos.array[i * 3] < -BOUNDS_X) pos.array[i * 3] = BOUNDS_X;
        if (pos.array[i * 3 + 1] > BOUNDS_Y) pos.array[i * 3 + 1] = -BOUNDS_Y;
        if (pos.array[i * 3 + 1] < -BOUNDS_Y) pos.array[i * 3 + 1] = BOUNDS_Y;
      }
      pos.needsUpdate = true;

      // Mouse parallax
      scene.rotation.x += (targetY * 0.08 - scene.rotation.x) * 0.04;
      scene.rotation.y += (targetX * 0.12 - scene.rotation.y) * 0.04;

      renderer.render(scene, camera);
      animRef.current = requestAnimationFrame(animate);
    };
    animRef.current = requestAnimationFrame(animate);

    // ── Cleanup ──────────────────────────
    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      geo.dispose();
      mat.dispose();
      bokehGeo.dispose();
      bokehMat.dispose();
      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
};

export default HeroCanvas;
