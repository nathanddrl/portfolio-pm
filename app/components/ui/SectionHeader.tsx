import { Overline } from "./Overline";

interface SectionHeaderProps {
  overline?: string;
  title: string;
  lead?: string;
}

export function SectionHeader({ overline, title, lead }: SectionHeaderProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 640 }}>
      {overline && <Overline>{overline}</Overline>}
      <h2
        style={{
          fontFamily: "var(--font-display), ui-serif, Georgia, serif",
          fontWeight: 600,
          fontSize: 40,
          lineHeight: 1.1,
          letterSpacing: "-0.015em",
          margin: 0,
          color: "var(--fg-1)",
        }}
      >
        {title}
      </h2>
      {lead && (
        <p
          style={{
            fontFamily: "var(--font-sans), ui-sans-serif, sans-serif",
            fontSize: 18,
            lineHeight: 1.55,
            color: "var(--fg-2)",
            margin: 0,
            maxWidth: "56ch",
          }}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
