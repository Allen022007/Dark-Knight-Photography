"use client";

import { useEffect, useRef } from 'react';

const CustomCursor = () => {
  const dotRef = useRef<SVGCircleElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    const LERP = 0.11;
    let rafId: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const onMouseDown = () => {
      const dot = dotRef.current;
      const ring = ringRef.current;
      if (dot) { dot.setAttribute('r', '3'); }
      if (ring) { ring.setAttribute('r', '22'); ring.style.opacity = '0.3'; }
    };

    const onMouseUp = () => {
      const dot = dotRef.current;
      const ring = ringRef.current;
      if (dot) { dot.setAttribute('r', '4'); }
      if (ring) { ring.setAttribute('r', '18'); ring.style.opacity = '0.6'; }
    };

    const onEnterLink = () => {
      const ring = ringRef.current;
      if (ring) { ring.setAttribute('r', '28'); ring.style.opacity = '0.2'; }
      const dot = dotRef.current;
      if (dot) { dot.setAttribute('r', '2'); }
    };

    const onLeaveLink = () => {
      const ring = ringRef.current;
      if (ring) { ring.setAttribute('r', '18'); ring.style.opacity = '0.6'; }
      const dot = dotRef.current;
      if (dot) { dot.setAttribute('r', '4'); }
    };

    const tick = () => {
      // Lerp ring toward mouse
      ringX += (mouseX - ringX) * LERP;
      ringY += (mouseY - ringY) * LERP;

      // Dot is instant
      const dot = dotRef.current;
      const ring = ringRef.current;

      if (dot) {
        dot.setAttribute('cx', String(mouseX));
        dot.setAttribute('cy', String(mouseY));
      }
      if (ring) {
        ring.setAttribute('cx', String(ringX));
        ring.setAttribute('cy', String(ringY));
      }

      // Reposition SVG viewport to follow (keep it full-screen fixed)
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);

    // Events on interactive elements
    const bindInteractive = () => {
      document.querySelectorAll('a, button, [role="button"], input, textarea, select, label').forEach((el) => {
        el.removeEventListener('mouseenter', onEnterLink);
        el.removeEventListener('mouseleave', onLeaveLink);
        el.addEventListener('mouseenter', onEnterLink);
        el.addEventListener('mouseleave', onLeaveLink);
      });
    };

    bindInteractive();
    const observer = new MutationObserver(bindInteractive);
    observer.observe(document.body, { childList: true, subtree: true });

    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 99999,
        overflow: 'visible',
      }}
      aria-hidden="true"
    >
      {/* Lagging ring */}
      <circle
        ref={ringRef}
        cx="-100"
        cy="-100"
        r="18"
        fill="none"
        stroke="#c0160f"
        strokeWidth="1.5"
        opacity="0.6"
      />
      {/* Instant dot */}
      <circle
        ref={dotRef}
        cx="-100"
        cy="-100"
        r="4"
        fill="#c0160f"
      />
    </svg>
  );
};

export default CustomCursor;
