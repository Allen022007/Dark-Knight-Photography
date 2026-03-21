"use client";

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/* ── Live timecode at 24fps ──────────────── */
const useTimecode = () => {
  const [tc, setTc] = useState('00:00:00:00 — SCENE 01');
  useEffect(() => {
    let frame = 0;
    const id = setInterval(() => {
      frame++;
      const f = String(frame % 24).padStart(2, '0');
      const s = String(Math.floor(frame / 24) % 60).padStart(2, '0');
      const m = String(Math.floor(frame / 1440) % 60).padStart(2, '0');
      const h = String(Math.floor(frame / 86400)).padStart(2, '0');
      setTc(`${h}:${m}:${s}:${f} — SCENE 01`);
    }, 1000 / 24);
    return () => clearInterval(id);
  }, []);
  return tc;
};

/* ── HeroSection ─────────────────────────── */
const HeroSection = () => {
  const timecode = useTimecode();
  const containerRef = useRef<HTMLElement>(null);

  // Element refs for GSAP timeline
  const wipeRef     = useRef<HTMLDivElement>(null);
  const topBarRef   = useRef<HTMLDivElement>(null);
  const botBarRef   = useRef<HTMLDivElement>(null);
  const eyebrowRef  = useRef<HTMLDivElement>(null);
  const title1Ref   = useRef<HTMLHeadingElement>(null);
  const title2Ref   = useRef<HTMLHeadingElement>(null);
  const underlineRef= useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const dividerRef  = useRef<HTMLDivElement>(null);
  const ctaRef      = useRef<HTMLDivElement>(null);
  const scrollRef   = useRef<HTMLDivElement>(null);
  const scrollLine  = useRef<HTMLDivElement>(null);
  const cornerRefs  = useRef<(HTMLDivElement | null)[]>([]);
  const leftRule    = useRef<HTMLDivElement>(null);
  const rightRule   = useRef<HTMLDivElement>(null);
  const statRef     = useRef<HTMLDivElement>(null);
  const navLinkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const NOTCH = 8;

  // Master GSAP timeline
  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // t=0 — Red page wipe exits
    tl.fromTo(wipeRef.current,
      { scaleX: 1 },
      { scaleX: 0, transformOrigin: 'right', duration: 1.1, ease: 'power3.inOut' },
      0
    );

    // t=0.5 — Letterbox bars enter
    tl.fromTo(topBarRef.current,
      { y: '-100%' },
      { y: '0%', duration: 0.9, ease: 'power3.out' },
      0.5
    );
    tl.fromTo(botBarRef.current,
      { y: '100%' },
      { y: '0%', duration: 0.9, ease: 'power3.out' },
      0.5
    );

    // t=0.85 — Nav links stagger
    tl.fromTo(navLinkRefs.current.filter(Boolean),
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, stagger: 0.07, duration: 0.6 },
      0.85
    );

    // t=1.0 — Eyebrow
    tl.fromTo(eyebrowRef.current,
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7 },
      1.0
    );

    // t=1.2 — Title line 1 (DARK KNIGHT)
    tl.fromTo(title1Ref.current,
      { y: '100%', opacity: 0 },
      { y: 0, opacity: 1, duration: 1.1, ease: 'power4.out' },
      1.2
    );

    // t=1.35 — Title line 2 (PHOTOGRAPHY)
    tl.fromTo(title2Ref.current,
      { y: '100%', opacity: 0 },
      { y: 0, opacity: 1, duration: 1.1, ease: 'power4.out' },
      1.35
    );

    // t=1.8 — Red underline
    tl.fromTo(underlineRef.current,
      { scaleX: 0 },
      { scaleX: 0.65, transformOrigin: 'left', duration: 1.0 },
      1.8
    );

    // t=2.0 — Subtitle, divider, CTAs
    tl.fromTo([subtitleRef.current, dividerRef.current, ctaRef.current].filter(Boolean),
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.12, duration: 0.85 },
      2.0
    );

    // t=2.3 — Corner marks, rules, floating stat
    tl.fromTo([...cornerRefs.current.filter(Boolean), leftRule.current, rightRule.current, statRef.current].filter(Boolean),
      { opacity: 0 },
      { opacity: 1, stagger: 0.06, duration: 0.6 },
      2.3
    );

    // t=2.7 — Scroll indicator line grows + pulse
    tl.fromTo(scrollLine.current,
      { height: 0 },
      { height: 38, duration: 0.8, ease: 'power3.out' },
      2.7
    );
    tl.fromTo(scrollRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.6 },
      2.7
    );

    // After timeline, start scroll pulse
    tl.call(() => {
      gsap.to(scrollRef.current, {
        opacity: 0.3,
        repeat: -1,
        yoyo: true,
        duration: 1.1,
        ease: 'sine.inOut',
      });
    });

    return () => { tl.kill(); };
  }, []);

  const NAV_LINKS = [
    { label: 'PORTFOLIO', href: '#portfolio' },
    { label: 'SERVICES', href: '#services' },
    { label: 'ABOUT', href: '#about' },
    { label: 'JOURNAL', href: '#about' },
    { label: 'CONTACT', href: '#contact' },
  ];

  return (
    <>
      {/* ── Red sweep wipe ───────────────────── */}
      <div
        ref={wipeRef}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'var(--accent)',
          zIndex: 9000,
          pointerEvents: 'none',
          transformOrigin: 'right',
        }}
      />

      {/* ── Fixed TOP letterbox bar ──────────── */}
      <header
        ref={topBarRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: 'var(--bar-h)',
          background: '#080808',
          borderBottom: '1px solid rgba(255,255,255,0.04)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          transform: 'translateY(-100%)',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
          }}
        >
          {/* Text Logo */}
          <a href="#top" style={{ display: 'flex', alignItems: 'baseline', gap: 0 }}>
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '9.5px',
              fontWeight: 400,
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              color: 'var(--text)',
            }}>DARK KNIGHT</span>
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '9.5px',
              fontWeight: 400,
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              color: 'var(--accent)',
              marginLeft: 6,
            }}>PHOTOGRAPHY</span>
          </a>

          {/* Nav Links */}
          <nav className="hero-nav-links" style={{ display: 'flex', gap: 36, alignItems: 'center' }}>
            {NAV_LINKS.map((item, i) => (
              <a
                key={item.label}
                href={item.href}
                ref={(el) => { if (el) navLinkRefs.current[i] = el; }}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '8.5px',
                  fontWeight: 400,
                  letterSpacing: '0.3em',
                  textTransform: 'uppercase',
                  color: 'rgba(240,235,226,0.42)',
                  opacity: 0,
                }}
                onMouseEnter={(e) => gsap.to(e.currentTarget, { color: '#c0160f', duration: 0.3 })}
                onMouseLeave={(e) => gsap.to(e.currentTarget, { color: 'rgba(240,235,226,0.42)', duration: 0.3 })}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* ── Fixed BOTTOM letterbox bar ────────── */}
      <div
        ref={botBarRef}
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          width: '100%',
          height: 'var(--bar-h)',
          background: '#080808',
          borderTop: '1px solid rgba(255,255,255,0.04)',
          zIndex: 900,
          display: 'flex',
          alignItems: 'center',
          transform: 'translateY(100%)',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
          }}
        >
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 8,
            letterSpacing: '0.2em',
            color: 'rgba(192,22,15,0.4)',
            userSelect: 'none',
          }}>
            {timecode}
          </span>
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 8,
            letterSpacing: '0.18em',
            color: 'rgba(240,235,226,0.25)',
            userSelect: 'none',
          }}>
            DARKKNIGHT.IN · 24.0 FPS · 4K
          </span>
        </div>
      </div>

      {/* ── Main Hero Section ────────────────── */}
      <section
        ref={containerRef}
        id="top"
        style={{
          position: 'relative',
          width: '100%',
          height: '100dvh',
          background: 'var(--bg)',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Vignette */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at center, transparent 30%, rgba(8,8,8,0.7) 100%)',
          zIndex: 1, pointerEvents: 'none',
        }} />

        {/* Red atmospheric glow */}
        <div style={{
          position: 'absolute', bottom: '-10%', left: '-5%',
          width: '60%', height: '60%',
          background: 'radial-gradient(ellipse at 30% 80%, rgba(192,22,15,0.22) 0%, transparent 65%)',
          zIndex: 1, pointerEvents: 'none',
          animation: 'glowPulse 4s ease-in-out infinite',
        }} />

        {/* Aperture rings */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 1, pointerEvents: 'none', width: 600, height: 600,
        }}>
          <svg width="600" height="600" viewBox="0 0 600 600">
            <circle cx="300" cy="300" r="260" fill="none" stroke="rgba(192,22,15,0.06)" strokeWidth="1" />
            <circle cx="300" cy="300" r="200" fill="none" stroke="rgba(240,235,226,0.04)" strokeWidth="1" strokeDasharray="8 4" />
            <circle cx="300" cy="300" r="140" fill="none" stroke="rgba(192,22,15,0.08)" strokeWidth="1" strokeDasharray="3 6" />
          </svg>
          <div style={{ position: 'absolute', inset: 0 }}>
            <svg width="600" height="600" viewBox="0 0 600 600"
              style={{ animation: 'rotateCW 40s linear infinite', transformOrigin: '300px 300px' }}>
              <circle cx="300" cy="300" r="260" fill="none" stroke="rgba(192,22,15,0.05)" strokeWidth="0.5" strokeDasharray="1 30" />
            </svg>
          </div>
          <div style={{ position: 'absolute', inset: 0 }}>
            <svg width="600" height="600" viewBox="0 0 600 600"
              style={{ animation: 'rotateCCW 60s linear infinite', transformOrigin: '300px 300px' }}>
              <circle cx="300" cy="300" r="200" fill="none" stroke="rgba(240,235,226,0.03)" strokeWidth="0.5" strokeDasharray="4 12" />
            </svg>
          </div>
        </div>

        {/* Corner frame marks */}
        {[
          { top: 'calc(var(--bar-h) + 16px)', left: '4.5vw', bt: true, bl: true },
          { top: 'calc(var(--bar-h) + 16px)', right: '4.5vw', bt: true, br: true },
          { bottom: 'calc(var(--bar-h) + 16px)', left: '4.5vw', bb: true, bl: true },
          { bottom: 'calc(var(--bar-h) + 16px)', right: '4.5vw', bb: true, br: true },
        ].map((pos, i) => {
          const { bt, bl, br, bb, ...position } = pos;
          return (
            <div
              key={i}
              ref={(el) => { cornerRefs.current[i] = el; }}
              style={{
                position: 'absolute',
                ...position,
                width: 16,
                height: 16,
                zIndex: 3,
                pointerEvents: 'none',
                opacity: 0,
                borderTop: bt ? '1px solid rgba(192,22,15,0.35)' : 'none',
                borderBottom: bb ? '1px solid rgba(192,22,15,0.35)' : 'none',
                borderLeft: bl ? '1px solid rgba(192,22,15,0.35)' : 'none',
                borderRight: br ? '1px solid rgba(192,22,15,0.35)' : 'none',
              }}
            />
          );
        })}

        {/* Left vertical rule */}
        <div ref={leftRule} style={{
          position: 'absolute', left: '4.5vw', top: '50%',
          transform: 'translateY(-50%)', width: 1, height: '26vh',
          background: 'linear-gradient(to bottom, transparent, rgba(192,22,15,0.5) 50%, transparent)',
          zIndex: 3, pointerEvents: 'none', opacity: 0,
        }} />

        {/* Right vertical rule */}
        <div ref={rightRule} style={{
          position: 'absolute', right: '4.5vw', top: '50%',
          transform: 'translateY(-50%)', width: 1, height: '26vh',
          background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.12) 50%, transparent)',
          zIndex: 3, pointerEvents: 'none', opacity: 0,
        }} />

        {/* Floating aperture stat */}
        <div ref={statRef} style={{
          position: 'absolute', left: '4.5vw', top: '50%',
          transform: 'translateY(-50%) translateY(-80px)',
          zIndex: 3, pointerEvents: 'none', opacity: 0,
          display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4,
        }}>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: 34,
            color: 'rgba(192,22,15,0.18)',
            lineHeight: 1,
          }}>∅</span>
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 7,
            letterSpacing: '0.35em',
            textTransform: 'uppercase',
            color: 'rgba(240,235,226,0.18)',
          }}>f/1.4</span>
        </div>

        {/* ── CENTER CONTENT ─────────────────── */}
        <div style={{
          position: 'relative', zIndex: 10,
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          textAlign: 'center',
          paddingTop: 'var(--bar-h)', paddingBottom: 'var(--bar-h)',
        }}>

          {/* Eyebrow */}
          <div ref={eyebrowRef} style={{
            display: 'flex', alignItems: 'center', gap: 16,
            marginBottom: 28, opacity: 0,
          }}>
            <span style={{ display: 'block', width: 32, height: 1, background: 'var(--accent)' }} />
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 9,
              letterSpacing: '0.55em',
              textTransform: 'uppercase',
              color: 'var(--accent)',
            }}>The Art of Vision</span>
            <span style={{ display: 'block', width: 32, height: 1, background: 'var(--accent)' }} />
          </div>

          {/* Title Line 1: DARK KNIGHT — solid */}
          <div style={{ overflow: 'hidden', lineHeight: 0.88 }}>
            <h1 ref={title1Ref} style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(80px, 13vw, 170px)',
              fontWeight: 400,
              color: 'var(--text)',
              letterSpacing: '0.04em',
              lineHeight: 0.88,
              margin: 0,
              transform: 'translateY(100%)',
              opacity: 0,
            }}>
              DARK KNIGHT
            </h1>
          </div>

          {/* Title Line 2: PHOTOGRAPHY — ghost outline + red underline */}
          <div style={{ overflow: 'hidden', lineHeight: 0.92, position: 'relative', marginTop: 4 }}>
            <h1 ref={title2Ref} style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(48px, 8vw, 110px)',
              fontWeight: 400,
              WebkitTextStroke: '1.5px var(--text)',
              color: 'transparent',
              letterSpacing: '0.06em',
              lineHeight: 0.92,
              margin: 0,
              transform: 'translateY(100%)',
              opacity: 0,
            }}>
              PHOTOGRAPHY
            </h1>
            {/* Red underline — scaleX to 0.65 */}
            <div ref={underlineRef} style={{
              position: 'absolute', bottom: 0, left: 0,
              width: '100%', height: 2,
              background: 'var(--accent)',
              transform: 'scaleX(0)',
              transformOrigin: 'left',
            }} />
          </div>

          {/* Subtitle */}
          <p ref={subtitleRef} style={{
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            fontWeight: 300,
            fontSize: 'clamp(15px, 1.7vw, 22px)',
            color: 'var(--text)',
            opacity: 0,
            marginTop: 28,
            letterSpacing: '0.12em',
          }}>
            Cinematic Photography & Visual Storytelling — Chennai
          </p>

          {/* Red dot divider */}
          <div ref={dividerRef} style={{
            display: 'flex', alignItems: 'center', gap: 10,
            margin: '24px 0', opacity: 0,
          }}>
            <div style={{ width: 40, height: 1, background: 'rgba(192,22,15,0.4)' }} />
            <div style={{ width: 4, height: 4, background: 'var(--accent)' }} />
            <div style={{ width: 40, height: 1, background: 'rgba(192,22,15,0.4)' }} />
          </div>

          {/* CTAs */}
          <div ref={ctaRef} className="hero-cta-row" style={{
            display: 'flex', gap: 16, opacity: 0,
          }}>
            <a href="#portfolio" style={{
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              background: 'var(--accent)', color: 'var(--text)',
              fontFamily: 'var(--font-mono)',
              fontSize: '8.5px', letterSpacing: '0.38em',
              textTransform: 'uppercase', padding: '16px 32px',
              clipPath: `polygon(0 0, calc(100% - ${NOTCH}px) 0, 100% ${NOTCH}px, 100% 100%, ${NOTCH}px 100%, 0 calc(100% - ${NOTCH}px))`,
              whiteSpace: 'nowrap',
            }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.82')}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
            >
              VIEW PORTFOLIO
            </a>
            <a href="#contact" style={{
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              background: 'transparent', color: 'rgba(240,235,226,0.45)',
              fontFamily: 'var(--font-mono)',
              fontSize: '8.5px', letterSpacing: '0.38em',
              textTransform: 'uppercase', padding: '16px 28px',
              border: '1px solid rgba(240,235,226,0.15)',
              clipPath: `polygon(0 0, calc(100% - ${NOTCH}px) 0, 100% ${NOTCH}px, 100% 100%, ${NOTCH}px 100%, 0 calc(100% - ${NOTCH}px))`,
              whiteSpace: 'nowrap',
            }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.borderColor = 'rgba(192,22,15,0.5)')}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.borderColor = 'rgba(240,235,226,0.15)')}
            >
              GET IN TOUCH
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div ref={scrollRef} style={{
          position: 'absolute',
          bottom: 'calc(var(--bar-h) + 4vh)',
          left: '50%', transform: 'translateX(-50%)',
          zIndex: 3,
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
          opacity: 0,
        }}>
          <div ref={scrollLine} style={{
            width: 1, height: 0, background: 'var(--accent)',
          }} />
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 7, letterSpacing: '0.45em',
            textTransform: 'uppercase', color: 'rgba(192,22,15,0.38)',
            writingMode: 'vertical-rl',
            transform: 'rotate(180deg)',
          }}>
            Scroll
          </span>
        </div>

      </section>
    </>
  );
};

export default HeroSection;
