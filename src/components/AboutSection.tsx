"use client";

import { useRef } from 'react';
import Image from 'next/image';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
  const containerRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(textRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
        },
      }
    );

    gsap.fromTo(imageRef.current,
      { opacity: 0, scale: 0.96 },
      {
        opacity: 1,
        scale: 1,
        duration: 1.4,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
        },
      }
    );

    gsap.fromTo(statsRef.current?.children ? Array.from(statsRef.current.children) : [],
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: statsRef.current,
          start: 'top 85%',
        },
      }
    );
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      id="about"
      style={{
        width: '100%',
        padding: 'clamp(80px, 12vh, 160px) 0',
        background: 'var(--bg)',
        position: 'relative',
      }}
    >
      <div className="container">
        <div className="about-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 'clamp(40px, 6vw, 100px)',
          alignItems: 'center',
        }}>

          {/* Left: Text */}
          <div ref={textRef} style={{ display: 'flex', flexDirection: 'column', gap: 48 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <span className="section-label">THE STUDIO</span>
              <span className="red-line" />
            </div>

            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 300,
              fontSize: 'clamp(60px, 8vw, 120px)',
              lineHeight: 0.9,
              letterSpacing: '-0.02em',
              color: 'var(--text)',
              margin: 0,
              textTransform: 'uppercase',
            }}>
              THE<br />ARTIST
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <p style={{
                fontFamily: 'var(--font-mono)',
                fontWeight: 300,
                fontSize: 'clamp(15px, 1.4vw, 18px)',
                lineHeight: 1.9,
                color: 'var(--subtext)',
                margin: 0,
              }}>
                Founded on the principles of chiaroscuro — the dramatic interplay between light and dark — DarkNight Photography is an independent studio specializing in high-end editorial, weddings, and portraiture.
              </p>

              {/* Thin red rule */}
              <div style={{ width: '100%', height: 1, background: 'var(--border-red)' }} />

              <p style={{
                fontFamily: 'var(--font-mono)',
                fontWeight: 300,
                fontSize: 'clamp(15px, 1.4vw, 18px)',
                lineHeight: 1.9,
                color: 'var(--subtext)',
                margin: 0,
              }}>
                We believe real elegance requires absence. By stripping away visual noise and relying on pure geometry and light, we craft images that are impactful, minimal, and timeless.
              </p>
            </div>

            {/* Stats */}
            <div
              ref={statsRef}
              className="about-stats-row"
              style={{
                display: 'flex',
                gap: 48,
                paddingTop: 16,
                borderTop: '1px solid var(--border)',
              }}
            >
              {[
                { value: 'Chennai', label: 'Based' },
              ].map((stat) => (
                <div key={stat.value} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <span style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 300,
                    fontSize: 'clamp(28px, 3vw, 40px)',
                    color: 'var(--text)',
                    lineHeight: 1,
                    letterSpacing: '-0.02em',
                  }}>
                    {stat.value}
                  </span>
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11,
                    fontWeight: 500,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'var(--subtext)',
                  }}>
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Image */}
          <div ref={imageRef} style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <div
              className="about-image-wrap"
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: 520,
                aspectRatio: '3/4',
                overflow: 'hidden',
              }}
              onMouseEnter={(e) => {
                const img = e.currentTarget.querySelector('img');
                if (img) gsap.to(img, { filter: 'grayscale(0%) contrast(1)', duration: 0.8, ease: 'power2.out' });
              }}
              onMouseLeave={(e) => {
                const img = e.currentTarget.querySelector('img');
                if (img) gsap.to(img, { filter: 'grayscale(100%) contrast(1.1)', duration: 0.8, ease: 'power2.out' });
              }}
            >
              <Image
                src="/images/BBP08833.JPG.jpeg"
                alt="DarkNight Photography Studio Work"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{
                  objectFit: 'cover',
                  objectPosition: 'center',
                  filter: 'grayscale(100%) contrast(1.1)',
                  transition: 'transform 0.7s ease',
                }}
              />
              {/* Bottom info overlay */}
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                padding: '60px 28px 28px',
                background: 'linear-gradient(to top, rgba(8,8,8,0.9) 0%, transparent 100%)',
              }}>
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10,
                  fontWeight: 500,
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  color: 'var(--subtext)',
                }}>
                  Chennai, Tamil Nadu
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
