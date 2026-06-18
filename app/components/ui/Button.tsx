"use client";

import type { ReactNode, MouseEventHandler, CSSProperties } from "react";
import { Icon } from "./Icon";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";
type IconName = "arrowRight" | "arrowUpRight" | "mail" | "sun" | "moon" | "check" | "menu" | "download" | "sparkles";

interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: IconName;
  onClick?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  type?: "button" | "submit";
  href?: string;
  target?: string;
  rel?: string;
  style?: CSSProperties;
  disabled?: boolean;
}

const sizeStyles: Record<ButtonSize, CSSProperties> = {
  sm: { fontSize: 12.5, padding: "7px 12px", borderRadius: 10 },
  md: { fontSize: 14, padding: "10px 18px", borderRadius: 12 },
  lg: { fontSize: 16, padding: "14px 22px", borderRadius: 14 },
};

const variantStyles: Record<ButtonVariant, CSSProperties> = {
  primary:   { background: "var(--brand)", color: "var(--fg-on-brand)", boxShadow: "var(--shadow-sm)" },
  secondary: { background: "var(--bg-elevated)", color: "var(--fg-1)", borderColor: "var(--border-strong)" },
  ghost:     { background: "transparent", color: "var(--fg-1)" },
};

const hoverBg: Record<ButtonVariant, string> = {
  primary:   "var(--brand-hover)",
  secondary: "var(--ink-100)",
  ghost:     "var(--ink-100)",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  icon,
  onClick,
  type = "button",
  href,
  target,
  rel,
  style,
  disabled,
}: ButtonProps) {
  const base: CSSProperties = {
    fontFamily: "var(--font-sans), ui-sans-serif, sans-serif",
    fontWeight: 600,
    border: "1px solid transparent",
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    lineHeight: 1,
    transition: "background var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out), transform var(--dur-fast) var(--ease-out), color var(--dur-base) var(--ease-out)",
    textDecoration: "none",
    ...sizeStyles[size],
    ...variantStyles[variant],
    ...(disabled ? { opacity: 0.5, cursor: "not-allowed" } : {}),
    ...style,
  };

  const handleEnter = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    const el = e.currentTarget as HTMLElement;
    el.style.background = hoverBg[variant];
    if (variant === "primary") el.style.boxShadow = "var(--shadow-md)";
  };

  const handleLeave = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    const el = e.currentTarget as HTMLElement;
    const v = variantStyles[variant];
    el.style.background = v.background as string;
    el.style.boxShadow = (v.boxShadow as string) || "none";
    el.style.transform = "none";
  };

  const handleDown = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    (e.currentTarget as HTMLElement).style.transform = "scale(0.98)";
  };

  const handleUp = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    (e.currentTarget as HTMLElement).style.transform = "none";
  };

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel ?? (target === "_blank" ? "noopener noreferrer" : undefined)}
        style={base}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        onMouseDown={handleDown}
        onMouseUp={handleUp}
      >
        {children}
        {icon && <Icon name={icon} size={size === "sm" ? 14 : 16} />}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={base}
      onMouseEnter={disabled ? undefined : handleEnter}
      onMouseLeave={disabled ? undefined : handleLeave}
      onMouseDown={disabled ? undefined : handleDown}
      onMouseUp={disabled ? undefined : handleUp}
    >
      {children}
      {icon && <Icon name={icon} size={size === "sm" ? 14 : 16} />}
    </button>
  );
}
