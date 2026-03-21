"use client";

import { useRef } from 'react';
import Image from 'next/image';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Row 1: Wedding + portrait shots (larger format images)
const ROW_1 = [
  '/images/BBP01153.JPG.jpeg',
  '/images/BBP01154.JPG.jpeg',
  '/images/BBP01155.JPG.jpeg',
  '/images/BBP01156.JPG.jpeg',
  '/images/BBP01157.JPG.jpeg',
  '/images/BBP01199.JPG.jpeg',
  '/images/BBP01211.JPG.jpeg',
  '/images/BBP04461.JPG.jpeg',
  '/images/BBP04492.JPG.jpeg',
  '/images/BBP04577.JPG.jpeg',
  '/images/BBP04578.JPG.jpeg',
  '/images/BBP04592.JPG.jpeg',
];

// Row 2: More shoots
const ROW_2 = [
  '/images/BBP04599.JPG.jpeg',
  '/images/BBP04609.JPG.jpeg',
  '/images/BBP04617.JPG.jpeg',
  '/images/BBP04698.JPG.jpeg',
  '/images/BBP04711.JPG.jpeg',
  '/images/BBP08553.JPG.jpeg',
  '/images/BBP08626.JPG.jpeg',
  '/images/BBP08767.JPG.jpeg',
  '/images/BBP08833.JPG.jpeg',
  '/images/BBP08857.JPG.jpeg',
  '/images/DSC00463.JPG.jpeg',
  '/images/DSC00465.JPG.jpeg',
  '/images/DSC00474.JPG.jpeg',
  '/images/DSC00475.JPG.jpeg',
  '/images/DSC00477.JPG.jpeg',
  '/images/DSC02466.jpg.jpeg',
  '/images/DSC02469.jpg.jpeg',
  '/images/DSC02472.jpg.jpeg',
  '/images/DSC02588.jpg.jpeg',
  '/images/DSC02774.jpg.jpeg',
  '/images/DSC02775.jpg.jpeg',
  '/images/DSC02776.jpg.jpeg',
];

const GallerySection = () => {
  const containerRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(headerRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
      }
    );
  }, { scope: containerRef });

  const CARD_W = 360;
  const CARD_H = 480;
  const GAP = 20;
  const CARD_W_SM = 240;
  const CARD_H_SM = 320;

  return (
    <section
      ref={containerRef}
      id="portfolio"
      style={{
        width: '100%',
        padding: 'clamp(80px, 12vh, 140px) 0',
        background: 'var(--bg)',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div className="container" style={{ marginBottom: 'clamp(40px, 5vw, 72px)' }}>
        <div
          ref={headerRef}
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <span className="section-label">SELECTED WORKS</span>
            <span className="red-line" />
          </div>
          <p style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontWeight: 300,
            fontSize: 'clamp(18px, 2.5vw, 28px)',
            color: 'var(--subtext)',
            margin: 0,
            maxWidth: 400,
            textAlign: 'right',
            lineHeight: 1.4,
          }}>
            stories told.<br />Each one unrepeatable.
          </p>
        </div>
      </div>

      {/* Row 1 — left-to-right scroll */}
      <div
        style={{
          width: '100%',
          overflow: 'hidden',
          maskImage: 'linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)',
          marginBottom: GAP,
        }}
      >
        <div
          className="gallery-row-1-track"
          style={{
            display: 'flex',
            gap: GAP,
            width: 'max-content',
            animation: 'galleryScroll1 70s linear infinite',
          }}
        >
          {[...ROW_1, ...ROW_1].map((src, idx) => (
            <div
              key={`r1-${idx}`}
              style={{
                position: 'relative',
                width: CARD_W,
                height: CARD_H,
                flexShrink: 0,
                overflow: 'hidden',
                background: '#111',
                cursor: 'none',
              }}
              onMouseEnter={(e) => {
                const img = e.currentTarget.querySelector('img');
                if (img) gsap.to(img, { filter: 'grayscale(0%) contrast(1)', scale: 1.04, duration: 0.7, ease: 'power2.out' });
                const border = e.currentTarget.querySelector('.img-accent') as HTMLElement;
                if (border) gsap.to(border, { scaleX: 1, duration: 0.5, ease: 'power3.out' });
              }}
              onMouseLeave={(e) => {
                const img = e.currentTarget.querySelector('img');
                if (img) gsap.to(img, { filter: 'grayscale(100%) contrast(1.1)', scale: 1, duration: 0.7, ease: 'power2.out' });
                const border = e.currentTarget.querySelector('.img-accent') as HTMLElement;
                if (border) gsap.to(border, { scaleX: 0, duration: 0.4, ease: 'power3.in' });
              }}
            >
              <Image
                src={src}
                alt={`Portfolio ${idx + 1}`}
                fill
                sizes={`${CARD_W}px`}
                style={{
                  objectFit: 'cover',
                  filter: 'grayscale(100%) contrast(1.1)',
                }}
              />
              {/* Red top border accent */}
              <div
                className="img-accent"
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: 2,
                  background: 'var(--accent)',
                  transform: 'scaleX(0)',
                  transformOrigin: 'left',
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 — right-to-left scroll (opposite direction) */}
      <div
        style={{
          width: '100%',
          overflow: 'hidden',
          maskImage: 'linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)',
        }}
      >
        <div
          className="gallery-row-2-track"
          style={{
            display: 'flex',
            gap: GAP,
            width: 'max-content',
            animation: 'galleryScroll2 90s linear infinite',
          }}
        >
          {[...ROW_2, ...ROW_2].map((src, idx) => (
            <div
              key={`r2-${idx}`}
              style={{
                position: 'relative',
                width: CARD_W_SM,
                height: CARD_H_SM,
                flexShrink: 0,
                overflow: 'hidden',
                background: '#111',
                cursor: 'none',
              }}
              onMouseEnter={(e) => {
                const img = e.currentTarget.querySelector('img');
                if (img) gsap.to(img, { filter: 'grayscale(0%) contrast(1)', scale: 1.04, duration: 0.7, ease: 'power2.out' });
              }}
              onMouseLeave={(e) => {
                const img = e.currentTarget.querySelector('img');
                if (img) gsap.to(img, { filter: 'grayscale(100%) contrast(1.1)', scale: 1, duration: 0.7, ease: 'power2.out' });
              }}
            >
              <Image
                src={src}
                alt={`Portfolio ${idx + 1}`}
                fill
                sizes={`${CARD_W_SM}px`}
                style={{
                  objectFit: 'cover',
                  filter: 'grayscale(100%) contrast(1.1)',
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Keyframe animations */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes galleryScroll1 {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-50% - ${GAP / 2}px)); }
        }
        @keyframes galleryScroll2 {
          0% { transform: translateX(calc(-50% - ${GAP / 2}px)); }
          100% { transform: translateX(0); }
        }
        div:has(> div[style*="galleryScroll"]):hover div {
          animation-play-state: paused !important;
        }
      `}} />
    </section>
  );
};

export default GallerySection;
