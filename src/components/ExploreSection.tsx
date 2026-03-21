"use client";

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    num: '01',
    title: 'WEDDING & CEREMONIES',
    desc: 'Muhurtham, Reception, Nischayathartham, Half-Saree',
  },
  {
    num: '02',
    title: 'EDITORIAL PORTRAITS',
    desc: 'Actor & Model Portfolios, Fashion Lookbooks',
  },
  {
    num: '03',
    title: 'PRE & POST-WEDDING',
    desc: 'Cinematic story-driven outdoor shoots',
  },
  {
    num: '04',
    title: 'COMMERCIAL',
    desc: 'Products, Jewellery, Food & Architecture',
  },
  {
    num: '05',
    title: 'MILESTONE EVENTS',
    desc: 'Arangetram, First Birthdays, Maternity, Newborn',
  },
  {
    num: '06',
    title: 'CORPORATE',
    desc: 'Conferences, Brand Campaigns, Corporate Events',
  },
];

const ServicesSection = () => {
  const containerRef = useRef<HTMLElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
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

    rowRefs.current.forEach((row, i) => {
      if (!row) return;
      gsap.fromTo(row,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power3.out',
          delay: i * 0.05,
          scrollTrigger: {
            trigger: row,
            start: 'top 90%',
          },
        }
      );
    });
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      id="services"
      style={{
        width: '100%',
        padding: 'clamp(80px, 12vh, 160px) 0',
        background: 'var(--bg)',
      }}
    >
      <div className="container">

        {/* Header row */}
        <div
          ref={headerRef}
          className="services-header"
          style={{
            display: 'grid',
            gridTemplateColumns: '200px 1fr',
            gap: 80,
            marginBottom: 'clamp(40px, 6vw, 80px)',
            alignItems: 'end',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <span className="section-label">WHAT WE DO</span>
            <span className="red-line" />
          </div>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 300,
            fontStyle: 'italic',
            fontSize: 'clamp(36px, 5vw, 64px)',
            lineHeight: 1.1,
            letterSpacing: '-0.01em',
            color: 'var(--text)',
            margin: 0,
          }}>
            Every Story<br />Deserves to Last
          </h2>
        </div>

        {/* Service Rows */}
        <div>
          {SERVICES.map((s, i) => (
            <div
              key={s.num}
              ref={(el) => { rowRefs.current[i] = el; }}
              style={{
                borderTop: '1px solid var(--border)',
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={(e) => {
                const line = e.currentTarget.querySelector('.row-accent') as HTMLElement;
                if (line) gsap.to(line, { scaleY: 1, duration: 0.35, ease: 'power3.out' });
                const num = e.currentTarget.querySelector('.row-num') as HTMLElement;
                if (num) gsap.to(num, { color: 'var(--accent)', duration: 0.25 });
                const title = e.currentTarget.querySelector('.row-title') as HTMLElement;
                if (title) gsap.to(title, { x: 12, duration: 0.3, ease: 'power2.out' });
              }}
              onMouseLeave={(e) => {
                const line = e.currentTarget.querySelector('.row-accent') as HTMLElement;
                if (line) gsap.to(line, { scaleY: 0, duration: 0.3, ease: 'power3.in' });
                const num = e.currentTarget.querySelector('.row-num') as HTMLElement;
                if (num) gsap.to(num, { color: 'var(--subtext)', duration: 0.25 });
                const title = e.currentTarget.querySelector('.row-title') as HTMLElement;
                if (title) gsap.to(title, { x: 0, duration: 0.3, ease: 'power2.out' });
              }}
            >
              {/* Red left accent line */}
              <div
                className="row-accent"
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: 2,
                  height: '100%',
                  background: 'var(--accent)',
                  transform: 'scaleY(0)',
                  transformOrigin: 'top',
                }}
              />

              <div
              className="services-row-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: '80px 1fr auto',
                alignItems: 'center',
                gap: 40,
                padding: '32px 0 32px 24px',
              }}>
                <span
                  className="row-num"
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11,
                    fontWeight: 500,
                    letterSpacing: '0.2em',
                    color: 'var(--subtext)',
                    transition: 'color 0.25s',
                  }}
                >
                  {s.num}
                </span>

                <div>
                  <h3
                    className="row-title"
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 'clamp(16px, 2vw, 20px)',
                      fontWeight: 500,
                      letterSpacing: '0.1em',
                      color: 'var(--text)',
                      margin: 0,
                      marginBottom: 6,
                      textTransform: 'uppercase',
                    }}
                  >
                    {s.title}
                  </h3>
                  <p style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 13,
                    fontWeight: 300,
                    color: 'var(--subtext)',
                    margin: 0,
                    letterSpacing: '0.04em',
                  }}>
                    {s.desc}
                  </p>
                </div>

                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  fontWeight: 500,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'var(--accent)',
                  opacity: 0.6,
                  paddingRight: 8,
                }}>
                  →
                </span>
              </div>
            </div>
          ))}
          <div style={{ borderTop: '1px solid var(--border)' }} />
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;
