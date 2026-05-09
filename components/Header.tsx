"use client";

import Link from 'next/link'
import { navLinks } from '@/content/nav'

export default function Header() {
  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 'var(--z-sticky)' as string,
        height: '64px',
        borderBottom: '1px solid var(--border)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        backgroundColor: 'color-mix(in oklab, var(--bg) 70%, transparent)',
      }}
    >
      <nav
        style={{
          maxWidth: 'var(--container-xl)',
          margin: '0 auto',
          padding: '0 var(--space-5)',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Wordmark */}
        <Link
          href="/"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: '700',
            fontSize: 'var(--fs-h5)',
            color: 'var(--fg-1)',
            textDecoration: 'none',
            letterSpacing: '-0.01em',
          }}
        >
          nathan
        </Link>

        {/* Nav links */}
        <ul
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-6)',
            listStyle: 'none',
            margin: 0,
            padding: 0,
          }}
        >
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 'var(--fs-small)',
                  fontWeight: '500',
                  color: 'var(--fg-2)',
                  textDecoration: 'none',
                  transition: 'color var(--dur-fast) var(--ease-out)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = 'var(--fg-1)'
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color = 'var(--fg-2)'
                }}
              >
                {label}
              </Link>
            </li>
          ))}

          <li>
            <a
              href="/contact"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '0.5rem 1.25rem',
                backgroundColor: 'var(--brand)',
                color: 'var(--fg-on-brand)',
                fontFamily: 'var(--font-sans)',
                fontSize: 'var(--fs-small)',
                fontWeight: '500',
                textDecoration: 'none',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-sm)',
                transition: 'background-color var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out)',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.backgroundColor = 'var(--brand-hover)'
                el.style.boxShadow = 'var(--shadow-md)'
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.backgroundColor = 'var(--brand)'
                el.style.boxShadow = 'var(--shadow-sm)'
              }}
            >
              Dire bonjour
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
