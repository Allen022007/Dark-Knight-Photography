"use client";

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const QUOTES = [
  {
    text: 'Photography is not the act of capturing light. It is the architectural discipline of freezing a specific truth in an otherwise chaotic world.',
    indent: false,
  },
  {
    text: 'Every subject possesses a silent narrative. Our lens acts as the interpreter — stripping the superfluous to reveal the raw, unpolished core of the moment.',
    indent: true,
  },
  {
    text: 'We do not document. We construct a lasting visual legacy.',
    indent: false,
  },
];

const StorytellingSection = () => {
  const containerRef = useRef<HTMLElement>(null);
  const quoteRefs = useRef<(HTMLParagraphElement | null)[]>([]);
  const labelRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Label reveal
    gsap.fromTo(labelRef.current,
      { opacity: 0, x: -20 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
      }
    );

    // Quotes — scrub per element
    quoteRefs.current.forEach((el, i) => {
      if (!el) return;
      gsap.fromTo(el,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            end: 'top 50%',
            scrub: i === 1 ? 1.5 : 1,
          },
        }
      );
    });
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      style={{
        width: '100%',
        padding: 'clamp(100px, 16vh, 200px) 0',
        background: 'var(--bg)',
        position: 'relative',
      }}
    >
      {/* Thin top border */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 'var(--gutter)',
        right: 'var(--gutter)',
        height: '1px',
        background: 'var(--border)',
      }} />

      <div className="container storytelling-grid" style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 80, alignItems: 'start' }}>

        {/* Left: Sticky label */}
        <div
          ref={labelRef}
          className="storytelling-label"
          style={{
            position: 'sticky',
            top: 160,
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          <span className="section-label">OUR ETHOS</span>
          <span className="red-line" />
        </div>

        {/* Right: Quotes */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(60px, 10vw, 120px)' }}>
          {QUOTES.map((q, i) => (
            <p
              key={i}
              ref={(el) => { quoteRefs.current[i] = el; }}
              style={{
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                fontWeight: 300,
                fontSize: 'clamp(28px, 4vw, 54px)',
                lineHeight: 1.35,
                letterSpacing: '-0.01em',
                color: i === 1 ? 'var(--subtext)' : 'var(--text)',
                margin: 0,
                marginLeft: q.indent ? 'clamp(40px, 8vw, 140px)' : 0,
                maxWidth: 900,
              }}
            >
              {q.text}
            </p>
          ))}
        </div>
      </div>

      {/* Thin bottom border */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 'var(--gutter)',
        right: 'var(--gutter)',
        height: '1px',
        background: 'var(--border)',
      }} />
    </section>
  );
};

export default StorytellingSection;
