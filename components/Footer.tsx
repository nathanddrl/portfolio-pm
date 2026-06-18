"use client";

import { navLinks } from '@/content/nav'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      style={{
        backgroundColor: 'var(--ink-900)',
        color: 'var(--fg-inverse)',
        padding: 'var(--space-9) var(--space-5)',
      }}
    >
      <div
        style={{
          maxWidth: 'var(--container-xl)',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--space-7)',
        }}
      >
        {/* Top row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 'var(--space-6)',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: '700',
                fontSize: 'var(--fs-h4)',
                color: 'var(--ink-50)',
                letterSpacing: '-0.01em',
              }}
            >
              nathan
            </span>
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'var(--fs-small)',
                color: 'var(--ink-400)',
                lineHeight: 'var(--lh-body)',
              }}
            >
              Product Manager - construire plus sereinement. ☕
            </span>
          </div>

          <nav style={{ display: 'flex', gap: 'var(--space-6)', flexWrap: 'wrap' }}>
            {navLinks.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 'var(--fs-small)',
                  color: 'var(--ink-400)',
                  textDecoration: 'none',
                  transition: 'color var(--dur-fast) var(--ease-out)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = 'var(--ink-50)'
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color = 'var(--ink-400)'
                }}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>

        {/* Divider */}
        <div style={{ height: '1px', backgroundColor: 'var(--ink-800)' }} />

        {/* Bottom row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 'var(--space-3)',
          }}
        >
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--fs-caption)', color: 'var(--ink-500)', margin: 0 }}>
            © {year} Nathan Dudreuil. Fait avec soin.
          </p>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--fs-caption)', color: 'var(--ink-500)', margin: 0 }}>
            Disponible pour des missions - écrivez-moi.
          </p>
        </div>
      </div>
    </footer>
  )
}
