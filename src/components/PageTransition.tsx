"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function PageTransition() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // On mount, reveal: scaleX 1→0 from right
    if (barRef.current) {
      gsap.fromTo(barRef.current,
        { scaleX: 1, transformOrigin: 'right' },
        { scaleX: 0, duration: 0.55, ease: 'power3.out', delay: 0.1 }
      );
    }
  }, []);

  return (
    <div
      ref={barRef}
      style={{
        position: 'fixed',
        inset: 0,
        background: '#c0160f',
        zIndex: 100,
        pointerEvents: 'none',
        transformOrigin: 'right',
        transform: 'scaleX(0)',
      }}
    />
  );
}
