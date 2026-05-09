"use client";

import { SunMark } from "../ui/SunMark";
import { Icon } from "../ui/Icon";
import { Button } from "../ui/Button";

interface NavProps {
  active?: string;
  dark: boolean;
  onToggleTheme: () => void;
  onCta: () => void;
}

const navItems = ["Work", "Writing", "About", "Contact"];

export function Nav({ active = "Work", dark, onToggleTheme, onCta }: NavProps) {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 200,
        height: 64,
        padding: "0 32px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "color-mix(in oklab, var(--bg) 70%, transparent)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <a
        href="#"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          textDecoration: "none",
          color: "var(--fg-1)",
          fontFamily: "var(--font-display), ui-serif, Georgia, serif",
          fontWeight: 700,
          fontSize: 18,
          letterSpacing: "-0.01em",
        }}
      >
        <SunMark size={26} />
        Nathan Dudreuil
      </a>

      <nav style={{ display: "flex", gap: 26, fontFamily: "var(--font-sans), ui-sans-serif, sans-serif", fontSize: 14 }}>
        {navItems.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            style={{
              color: item === active ? "var(--fg-1)" : "var(--fg-2)",
              fontWeight: item === active ? 600 : 400,
              textDecoration: "none",
              paddingBottom: 4,
              borderBottom: item === active ? "2px solid var(--brand)" : "2px solid transparent",
              transition: "color var(--dur-base) var(--ease-out)",
            }}
          >
            {item}
          </a>
        ))}
      </nav>

      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <button
          onClick={onToggleTheme}
          aria-label="Toggle theme"
          style={{
            background: "transparent",
            border: "1px solid var(--border)",
            borderRadius: 10,
            width: 36,
            height: 36,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            color: "var(--fg-1)",
            cursor: "pointer",
          }}
        >
          <Icon name={dark ? "sun" : "moon"} size={16} />
        </button>
        <Button onClick={onCta} icon="arrowRight">
          Send a note
        </Button>
      </div>
    </header>
  );
}
