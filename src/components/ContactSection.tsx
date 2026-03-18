"use client";

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const OCCASIONS = [
  'Traditional Tamil Weddings (Muhurtham & Reception)',
  'Pre-Wedding & Post-Wedding Shoots',
  'Engagements (Nischayathartham)',
  'Half-Saree Ceremonies (Manjal Neerattu Vizha)',
  'First Birthdays & Ayush Homam',
  'Ear Piercing Ceremonies (Kaadhu Kuthu)',
  'Arangetram (Classical Dance Debuts)',
  'Maternity Shoots',
  'Newborn & Toddler Portfolios',
  'Actor & Model Portfolios',
  'Fashion Brand & Lookbook Shoots',
  'Corporate Events & Conferences',
  'Food & Architecture Photography',
  'Product Photography (Jewelry, Sarees, Retail)',
  'Other',
];

const ContactSection = () => {
  const containerRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 78%',
      },
    });

    tl.fromTo(headerRef.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    );

    tl.fromTo([formRef.current, infoRef.current],
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, stagger: 0.15, ease: 'power3.out' },
      '-=0.5'
    );
  }, { scope: containerRef });

  const inputStyle: React.CSSProperties = {
    background: 'transparent',
    border: 'none',
    borderBottom: '1px solid rgba(255,255,255,0.12)',
    outline: 'none',
    padding: '10px 0 14px',
    fontFamily: 'var(--font-mono)',
    fontSize: 16,
    fontWeight: 300,
    color: 'var(--text)',
    width: '100%',
    transition: 'border-color 0.3s ease',
    appearance: 'none',
    WebkitAppearance: 'none',
  };

  const labelStyle: React.CSSProperties = {
    fontFamily: 'var(--font-mono)',
    fontSize: 10,
    fontWeight: 500,
    letterSpacing: '0.2em',
    textTransform: 'uppercase',
    color: 'var(--subtext)',
    display: 'block',
    marginBottom: 10,
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.currentTarget.style.borderBottomColor = 'var(--accent)';
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.currentTarget.style.borderBottomColor = 'rgba(255,255,255,0.12)';
  };

  return (
    <section
      ref={containerRef}
      id="contact"
      style={{
        width: '100%',
        padding: 'clamp(80px, 12vh, 160px) 0',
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

      <div className="container">

        {/* Header */}
        <div
          ref={headerRef}
          style={{ marginBottom: 'clamp(60px, 8vw, 100px)' }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 40 }}>
            <span className="section-label">LET&apos;S CREATE TOGETHER</span>
            <span className="red-line" />
          </div>

          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 300,
            fontSize: 'clamp(48px, 7vw, 100px)',
            lineHeight: 0.95,
            letterSpacing: '-0.02em',
            color: 'var(--text)',
            margin: 0,
            textTransform: 'uppercase',
          }}>
            Reserve Your{' '}
            <em style={{
              fontStyle: 'italic',
              color: 'var(--accent)',
              fontWeight: 300,
              textTransform: 'none',
            }}>
              Shoot
            </em>
          </h2>

          <p style={{
            fontFamily: 'var(--font-mono)',
            fontWeight: 300,
            fontSize: 'clamp(15px, 1.4vw, 18px)',
            color: 'var(--subtext)',
            margin: '28px 0 0',
            lineHeight: 1.75,
            maxWidth: 520,
          }}>
            Tell us about your vision and we&apos;ll craft a bespoke visual narrative.
            We respond within 2 hours — even at midnight.
          </p>
        </div>

        {/* Two Column */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.4fr 1fr',
          gap: 'clamp(40px, 6vw, 100px)',
          alignItems: 'start',
        }}>

          {/* LEFT: Form — raw, no card */}
          <div ref={formRef}>
            <form style={{ display: 'flex', flexDirection: 'column', gap: 36 }} onSubmit={(e) => e.preventDefault()}>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
                <div>
                  <label htmlFor="fullName" style={labelStyle}>Full Name *</label>
                  <input
                    type="text"
                    id="fullName"
                    placeholder="Priya Ramesh"
                    required
                    style={inputStyle}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                </div>
                <div>
                  <label htmlFor="phone" style={labelStyle}>Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    placeholder="+91 98765 43210"
                    required
                    style={inputStyle}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" style={labelStyle}>Email Address</label>
                <input
                  type="email"
                  id="email"
                  placeholder="your@email.com"
                  style={inputStyle}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
                <div>
                  <label htmlFor="date" style={labelStyle}>Event Date *</label>
                  <input
                    type="date"
                    id="date"
                    required
                    style={{
                      ...inputStyle,
                      colorScheme: 'dark',
                    }}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                </div>
                <div>
                  <label htmlFor="guests" style={labelStyle}>No. of Guests *</label>
                  <input
                    type="text"
                    id="guests"
                    placeholder="e.g. 200"
                    required
                    style={inputStyle}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="occasion" style={labelStyle}>Occasion *</label>
                <select
                  id="occasion"
                  required
                  defaultValue=""
                  style={{
                    ...inputStyle,
                    cursor: 'pointer',
                    backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23f0ebe2' stroke-width='1.5'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 4px center',
                    backgroundSize: '16px',
                    paddingRight: 24,
                  }}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                >
                  <option value="" disabled style={{ background: '#111' }}>Select an occasion</option>
                  {OCCASIONS.map((o) => (
                    <option key={o} value={o.toLowerCase().replace(/\s+/g, '-')} style={{ background: '#111' }}>{o}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="notes" style={labelStyle}>Special Requests / Event Notes</label>
                <textarea
                  id="notes"
                  rows={4}
                  placeholder="Tell us about your vision, location preferences, or any special requirements..."
                  style={{
                    ...inputStyle,
                    resize: 'vertical',
                    minHeight: 120,
                  }}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                />
              </div>

              <button
                type="submit"
                style={{
                  background: 'var(--accent)',
                  color: 'var(--text)',
                  border: 'none',
                  padding: '22px 32px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  fontWeight: 500,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  cursor: 'none',
                  transition: 'opacity 0.3s ease, transform 0.3s ease',
                  width: '100%',
                  marginTop: 8,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 16,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget).style.opacity = '0.85';
                  (e.currentTarget).style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget).style.opacity = '1';
                  (e.currentTarget).style.transform = 'translateY(0)';
                }}
              >
                SEND BOOKING ENQUIRY
                <span style={{ fontSize: 16 }}>→</span>
              </button>
            </form>
          </div>

          {/* RIGHT: Info — raw layout, no card */}
          <div
            ref={infoRef}
            style={{
              position: 'sticky',
              top: 120,
              display: 'flex',
              flexDirection: 'column',
              gap: 48,
            }}
          >
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 300,
              fontStyle: 'italic',
              fontSize: 'clamp(28px, 3vw, 40px)',
              color: 'var(--text)',
              margin: 0,
              letterSpacing: '-0.01em',
            }}>
              Get In Touch
            </h3>

            {[
              {
                label: 'PHONE',
                value: '97908 45221',
                href: 'tel:9790845221',
              },
              {
                label: 'EMAIL',
                value: 'darkknightphotography24@gmail.com',
                href: 'mailto:darkknightphotography24@gmail.com',
              },
              {
                label: 'HOURS',
                value: 'Open 24 hours, 7 days a week',
                href: null,
              },
              {
                label: 'INSTAGRAM',
                value: '@dark__knight__photography__',
                href: 'https://www.instagram.com/dark__knight__photography__',
              },
            ].map((item, i) => (
              <div key={i}>
                {i > 0 && <div style={{ borderTop: '1px solid var(--border)', marginBottom: 32 }} />}
                <span style={{
                  ...labelStyle,
                  marginBottom: 8,
                }}>
                  {item.label}
                </span>
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 15,
                      fontWeight: 300,
                      color: 'var(--text)',
                      lineHeight: 1.6,
                      display: 'block',
                      transition: 'color 0.25s ease',
                      wordBreak: 'break-all',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text)')}
                  >
                    {item.value}
                  </a>
                ) : (
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 15,
                    fontWeight: 300,
                    color: 'var(--text)',
                    lineHeight: 1.6,
                    display: 'block',
                  }}>
                    {item.value}
                  </span>
                )}
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;
