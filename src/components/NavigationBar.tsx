"use client";

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';

const NAV_LINKS = [
  { label: 'PORTFOLIO', href: '#portfolio' },
  { label: 'SERVICES', href: '#services' },
  { label: 'ABOUT', href: '#about' },
  { label: 'JOURNAL', href: '#about' },
  { label: 'CONTACT', href: '#contact' },
];

const NavigationBar = () => {
  const linksRef = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    linksRef.current.forEach((link) => {
      if (!link) return;
      const onEnter = () => gsap.to(link, { color: 'var(--accent)', duration: 0.2 });
      const onLeave = () => gsap.to(link, { color: 'var(--subtext)', duration: 0.2 });
      link.addEventListener('mouseenter', onEnter);
      link.addEventListener('mouseleave', onLeave);
      return () => {
        link.removeEventListener('mouseenter', onEnter);
        link.removeEventListener('mouseleave', onLeave);
      };
    });
  }, []);

  return (
    <header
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
        <Link href="#top" style={{ display: 'flex', alignItems: 'baseline', gap: 0 }}>
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '9.5px',
            fontWeight: 400,
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            color: 'var(--text)',
          }}>DARK</span>
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '9.5px',
            fontWeight: 400,
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            color: 'var(--accent)',
          }}> KNIGHT</span>
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '9.5px',
            fontWeight: 400,
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            color: 'rgba(240,235,226,0.18)',
            marginLeft: 12,
          }}>PHOTOGRAPHY</span>
        </Link>

        {/* Nav Links */}
        <nav style={{ display: 'flex', gap: 36, alignItems: 'center' }}>
          {NAV_LINKS.map((item, i) => (
            <Link
              key={item.label}
              href={item.href}
              ref={(el) => { if (el) linksRef.current[i] = el; }}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '8.5px',
                fontWeight: 400,
                letterSpacing: '0.3em',
                textTransform: 'uppercase',
                color: 'var(--subtext)',
                transition: 'color 0.2s',
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default NavigationBar;
