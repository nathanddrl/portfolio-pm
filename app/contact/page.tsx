import { ContactCard } from "../components/sections/ContactCard";

export default function Contact() {
  return (
    <>
      {/* ── Header ── */}
      <section
        style={{
          padding: "80px 0 64px",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div
          style={{
            maxWidth: 1024,
            margin: "0 auto",
            padding: "0 40px",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-sans), ui-sans-serif, sans-serif",
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--fg-3)",
              margin: "0 0 20px",
            }}
          >
            Contact
          </p>
          <h1
            style={{
              fontFamily: "var(--font-display), ui-serif, Georgia, serif",
              fontWeight: 600,
              fontSize: "clamp(2.5rem, 5vw, 3.25rem)",
              letterSpacing: "-0.025em",
              lineHeight: 1.1,
              color: "var(--fg-1)",
              margin: "0 0 20px",
              maxWidth: "14ch",
            }}
          >
            Travaillons ensemble.
          </h1>
          <p
            style={{
              fontFamily: "var(--font-sans), ui-sans-serif, sans-serif",
              fontSize: 18,
              lineHeight: 1.55,
              color: "var(--fg-2)",
              margin: 0,
              maxWidth: "44ch",
            }}
          >
            Opportunité, question, retour - je lis tout et je réponds sous 48h.
          </p>
        </div>
      </section>

      {/* ── Content ── */}
      <section
        style={{
          padding: "72px 0 96px",
        }}
      >
        <div
          style={{
            maxWidth: 1024,
            margin: "0 auto",
            padding: "0 40px",
            display: "grid",
            gridTemplateColumns: "1fr 340px",
            gap: 80,
            alignItems: "start",
          }}
          className="contact-grid"
        >
          {/* Form */}
          <ContactCard />

          {/* Sidebar */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 40,
              paddingTop: 8,
            }}
          >
            <div>
              <p
                style={{
                  fontFamily: "var(--font-sans), ui-sans-serif, sans-serif",
                  fontSize: 12,
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--fg-3)",
                  margin: "0 0 12px",
                }}
              >
                Email
              </p>
              <a
                href="mailto:dudreuil.nathan@gmail.com"
                style={{
                  fontFamily: "var(--font-sans), ui-sans-serif, sans-serif",
                  fontSize: 16,
                  color: "var(--brand)",
                  textDecoration: "none",
                  fontWeight: 500,
                  display: "block",
                }}
              >
                dudreuil.nathan@gmail.com
              </a>
            </div>

            <div
              style={{
                height: 1,
                background: "var(--border)",
              }}
            />

            <div>
              <p
                style={{
                  fontFamily: "var(--font-sans), ui-sans-serif, sans-serif",
                  fontSize: 12,
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--fg-3)",
                  margin: "0 0 16px",
                }}
              >
                Retrouvez-moi
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  {
                    label: "LinkedIn",
                    href: "https://linkedin.com/in/nathandudreuil",
                  },
                  {
                    label: "GitHub",
                    href: "https://github.com/nathanddrl",
                  },
                ].map(({ label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontFamily: "var(--font-sans), ui-sans-serif, sans-serif",
                      fontSize: 16,
                      color: "var(--fg-1)",
                      textDecoration: "none",
                      fontWeight: 500,
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    {label}
                    <span style={{ color: "var(--fg-3)", fontSize: 14 }}>↗</span>
                  </a>
                ))}
              </div>
            </div>

            <div
              style={{
                height: 1,
                background: "var(--border)",
              }}
            />

            <p
              style={{
                fontFamily: "var(--font-sans), ui-sans-serif, sans-serif",
                fontSize: 14,
                lineHeight: 1.6,
                color: "var(--fg-3)",
                margin: 0,
              }}
            >
              En transition vers le Product Management - open à toute discussion,
              même informelle. ☕
            </p>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 720px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
        }
      `}</style>
    </>
  );
}
