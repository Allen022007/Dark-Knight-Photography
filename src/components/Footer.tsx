"use client";

import Image from 'next/image';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer
      style={{
        width: '100%',
        background: 'var(--bg)',
        borderTop: '1px solid var(--accent)',
        padding: '16px 0',
        marginBottom: 'var(--bar-h)',
      }}
    >
      <div
        className="container footer-inner"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 24,
        }}
      >
        {/* Logo */}
        <Link href="#top" style={{ display: 'flex', alignItems: 'center' }}>
          <Image
            src="/images/logo.jpg"
            alt="DarkNight Photography"
            width={120}
            height={34}
            placeholder="empty"
            style={{
              objectFit: 'contain',
              mixBlendMode: 'screen' as const,
              opacity: 0.75,
            }}
          />
        </Link>

        {/* Copyright */}
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 11,
          fontWeight: 400,
          letterSpacing: '0.1em',
          color: 'var(--subtext)',
          textAlign: 'center',
        }}>
          © {new Date().getFullYear()} DarkNight Photography. All rights reserved.
        </span>

        {/* Instagram */}
        <a
          href="https://www.instagram.com/dark__knight__photography__?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            fontWeight: 500,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'var(--subtext)',
            transition: 'color 0.25s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--subtext)')}
        >
          Instagram →
        </a>
      </div>
    </footer>
  );
};

export default Footer;
