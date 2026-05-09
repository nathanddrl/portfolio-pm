import type { ReactNode } from "react";

type TagTone = "neutral" | "brand" | "info" | "success" | "sand" | "outline";

interface TagProps {
  children: ReactNode;
  tone?: TagTone;
}

const tones: Record<TagTone, { bg: string; color: string; border?: string }> = {
  neutral: { bg: "var(--ink-100)", color: "var(--ink-700)" },
  brand:   { bg: "var(--coral-100)", color: "var(--coral-700)" },
  info:    { bg: "var(--info-100)", color: "var(--info-500)" },
  success: { bg: "var(--success-100)", color: "#2F7855" },
  sand:    { bg: "var(--sand-100)", color: "#A66E1E" },
  outline: { bg: "transparent", color: "var(--ink-700)", border: "var(--border-strong)" },
};

export function Tag({ children, tone = "neutral" }: TagProps) {
  const t = tones[tone];
  return (
    <span
      style={{
        fontFamily: "var(--font-sans), ui-sans-serif, sans-serif",
        fontSize: 12,
        fontWeight: 500,
        padding: "4px 10px",
        borderRadius: 999,
        background: t.bg,
        color: t.color,
        border: t.border ? `1px solid ${t.border}` : "1px solid transparent",
        lineHeight: 1.3,
        display: "inline-block",
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </span>
  );
}
