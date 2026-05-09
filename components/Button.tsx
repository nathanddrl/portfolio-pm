"use client";

import { CSSProperties, MouseEvent, ReactNode } from "react";

type ButtonVariant = "primary" | "ghost";

interface ButtonProps {
  variant?: ButtonVariant;
  href?: string;
  children: ReactNode;
  onClick?: () => void;
  style?: CSSProperties;
}

const base: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "0.5rem",
  padding: "0.75rem 1.5rem",
  fontFamily: "var(--font-sans)",
  fontSize: "var(--fs-body)",
  fontWeight: "500",
  lineHeight: 1,
  borderRadius: "var(--radius-md)",
  textDecoration: "none",
  cursor: "pointer",
  border: "1.5px solid transparent",
  transition: `background-color var(--dur-base) var(--ease-out),
               box-shadow var(--dur-base) var(--ease-out),
               border-color var(--dur-base) var(--ease-out),
               transform var(--dur-fast) var(--ease-out)`,
  userSelect: "none",
};

const variants: Record<ButtonVariant, CSSProperties> = {
  primary: {
    backgroundColor: "var(--brand)",
    color: "var(--fg-on-brand)",
    boxShadow: "var(--shadow-sm)",
    borderColor: "transparent",
  },
  ghost: {
    backgroundColor: "transparent",
    color: "var(--fg-1)",
    borderColor: "var(--border-strong)",
    boxShadow: "none",
  },
};

const hoverStyles: Record<ButtonVariant, Partial<CSSProperties>> = {
  primary: {
    backgroundColor: "var(--brand-hover)",
    boxShadow: "var(--shadow-md)",
  },
  ghost: {
    backgroundColor: "var(--ink-100)",
    borderColor: "var(--ink-300)",
  },
};

const pressStyles: Record<ButtonVariant, Partial<CSSProperties>> = {
  primary: {
    backgroundColor: "var(--brand-press)",
    boxShadow: "var(--shadow-xs)",
    transform: "scale(0.98)",
  },
  ghost: {
    backgroundColor: "var(--ink-200)",
    transform: "scale(0.98)",
  },
};

export default function Button({
  variant = "primary",
  href,
  children,
  onClick,
  style,
}: ButtonProps) {
  const combined = { ...base, ...variants[variant], ...style };

  const onMouseEnter = (e: MouseEvent<HTMLElement>) => {
    const el = e.currentTarget as HTMLElement;
    const h = hoverStyles[variant];
    if (h.backgroundColor) el.style.backgroundColor = h.backgroundColor;
    if (h.boxShadow) el.style.boxShadow = h.boxShadow;
    if (h.borderColor) el.style.borderColor = h.borderColor;
  };

  const onMouseLeave = (e: MouseEvent<HTMLElement>) => {
    const el = e.currentTarget as HTMLElement;
    const v = variants[variant];
    el.style.backgroundColor = (v.backgroundColor as string) ?? "";
    el.style.boxShadow = (v.boxShadow as string) ?? "";
    el.style.borderColor = (v.borderColor as string) ?? "";
    el.style.transform = "";
  };

  const onMouseDown = (e: MouseEvent<HTMLElement>) => {
    const el = e.currentTarget as HTMLElement;
    const p = pressStyles[variant];
    if (p.backgroundColor) el.style.backgroundColor = p.backgroundColor;
    if (p.boxShadow) el.style.boxShadow = p.boxShadow ?? "";
    if (p.transform) el.style.transform = p.transform;
  };

  const onMouseUp = (e: MouseEvent<HTMLElement>) => onMouseLeave(e);

  if (href) {
    return (
      <a
        href={href}
        style={combined}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        onMouseDown={onMouseDown}
        onMouseUp={onMouseUp}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      onClick={onClick}
      style={combined}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onMouseDown={onMouseDown}
      onMouseUp={onMouseUp}
    >
      {children}
    </button>
  );
}
