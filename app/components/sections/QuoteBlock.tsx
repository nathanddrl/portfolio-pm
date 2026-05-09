import { Icon } from "../ui/Icon";

interface QuoteBlockProps {
  quote: string;
  name: string;
  role: string;
}

export function QuoteBlock({ quote, name, role }: QuoteBlockProps) {
  return (
    <section
      style={{
        background: "var(--cream-100)",
        borderRadius: 24,
        padding: "56px 48px",
        margin: "32px 0",
      }}
    >
      <div
        style={{
          maxWidth: 820,
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        <Icon name="sparkles" size={28} style={{ color: "var(--brand)" }} />
        <blockquote
          style={{
            fontFamily: "var(--font-display), ui-serif, Georgia, serif",
            fontWeight: 500,
            fontSize: 32,
            lineHeight: 1.25,
            letterSpacing: "-0.015em",
            color: "var(--fg-1)",
            margin: 0,
            textWrap: "balance",
          } as React.CSSProperties}
        >
          &ldquo;{quote}&rdquo;
        </blockquote>
        <footer
          style={{
            fontFamily: "var(--font-sans), ui-sans-serif, sans-serif",
            fontSize: 14,
            color: "var(--fg-2)",
          }}
        >
          <strong style={{ color: "var(--fg-1)" }}>{name}</strong> — {role}
        </footer>
      </div>
    </section>
  );
}
