import type { ReactNode } from "react";

interface OverlineProps {
  children: ReactNode;
}

export function Overline({ children }: OverlineProps) {
  return (
    <div
      style={{
        fontFamily: "var(--font-sans), ui-sans-serif, sans-serif",
        fontSize: 12,
        fontWeight: 600,
        textTransform: "uppercase",
        letterSpacing: "0.12em",
        color: "var(--fg-3)",
      }}
    >
      {children}
    </div>
  );
}
