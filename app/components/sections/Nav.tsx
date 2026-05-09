"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { SunMark } from "../ui/SunMark";
import { Icon } from "../ui/Icon";
import { Button } from "../ui/Button";
import { useTheme } from "../../providers";

const navItems = [
  { label: "Projets", href: "/" },
  { label: "Kioske", href: "/kioske" },
  { label: "À propos", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Nav() {
  const pathname = usePathname();
  const { dark, toggle } = useTheme();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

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
      <Link
        href="/"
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
      </Link>

      <nav style={{ display: "flex", gap: 26, fontFamily: "var(--font-sans), ui-sans-serif, sans-serif", fontSize: 14 }}>
        {navItems.map(({ label, href }) => {
          const active = isActive(href);
          return (
            <Link
              key={label}
              href={href}
              style={{
                color: active ? "var(--fg-1)" : "var(--fg-2)",
                fontWeight: active ? 600 : 400,
                textDecoration: "none",
                paddingBottom: 4,
                borderBottom: active ? "2px solid var(--brand)" : "2px solid transparent",
                transition: "color var(--dur-base) var(--ease-out)",
              }}
            >
              {label}
            </Link>
          );
        })}
      </nav>

      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <button
          onClick={toggle}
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
        <Button href="/contact" icon="arrowRight">
          Me contacter
        </Button>
      </div>
    </header>
  );
}
