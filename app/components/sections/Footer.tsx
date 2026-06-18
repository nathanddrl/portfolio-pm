import { SunMark } from "../ui/SunMark";

export function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        padding: "32px",
        marginTop: 64,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 16,
        fontFamily: "var(--font-sans), ui-sans-serif, sans-serif",
        fontSize: 13,
        color: "var(--fg-3)",
        flexWrap: "wrap",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <SunMark size={20} />
        <span>© 2026 · Nathan Dudreuil</span>
      </div>
      <div style={{ display: "flex", gap: 18 }}>
        <a
          href="https://linkedin.com/in/nathan-dudreuil"
          style={{ color: "var(--fg-2)", textDecoration: "none" }}
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
        <a
          href="/cv-nathan-dudreuil.pdf"
          style={{ color: "var(--fg-2)", textDecoration: "none" }}
          target="_blank"
          rel="noopener noreferrer"
        >
          CV
        </a>
        <a
          href="mailto:dudreuil.nathan@gmail.com"
          style={{ color: "var(--fg-2)", textDecoration: "none" }}
        >
          Email
        </a>
      </div>
    </footer>
  );
}
