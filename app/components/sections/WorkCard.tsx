"use client";

import { useState } from "react";
import { Tag } from "../ui/Tag";
import { Icon } from "../ui/Icon";

interface WorkCardProps {
  title: string;
  meta: string;
  blurb?: string;
  tags: string[];
  gradient: string;
  featured?: boolean;
}

export function WorkCard({ title, meta, blurb, tags, gradient, featured }: WorkCardProps) {
  const [hover, setHover] = useState(false);

  return (
    <article
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: "var(--bg-elevated)",
        border: `1px solid ${hover ? "var(--border-strong)" : "var(--border)"}`,
        borderRadius: 20,
        padding: 18,
        boxShadow: hover ? "var(--shadow-md)" : "var(--shadow-sm)",
        transition: "box-shadow var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out)",
        display: "flex",
        flexDirection: "column",
        gap: 14,
        gridColumn: featured ? "span 2" : "span 1",
        cursor: "pointer",
      }}
    >
      <div
        style={{
          height: featured ? 220 : 160,
          borderRadius: 14,
          background: gradient,
          position: "relative",
          flexShrink: 0,
        }}
      >
        {featured && (
          <div style={{ position: "absolute", top: 12, left: 12 }}>
            <Tag tone="brand">Featured</Tag>
          </div>
        )}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 6, padding: "4px 4px 0" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            gap: 8,
          }}
        >
          <h3
            style={{
              fontFamily: "var(--font-display), ui-serif, Georgia, serif",
              fontWeight: 600,
              fontSize: featured ? 26 : 20,
              letterSpacing: "-0.015em",
              margin: 0,
              color: "var(--fg-1)",
            }}
          >
            {title}
          </h3>
          <span style={{ color: "var(--fg-3)", flexShrink: 0 }}>
            <Icon name="arrowUpRight" size={18} stroke={1.75} />
          </span>
        </div>

        <div
          style={{
            fontFamily: "var(--font-sans), ui-sans-serif, sans-serif",
            fontSize: 13,
            color: "var(--fg-3)",
          }}
        >
          {meta}
        </div>

        {blurb && (
          <p
            style={{
              fontFamily: "var(--font-sans), ui-sans-serif, sans-serif",
              fontSize: 14.5,
              lineHeight: 1.55,
              color: "var(--fg-2)",
              margin: "6px 0 0",
            }}
          >
            {blurb}
          </p>
        )}

        <div style={{ display: "flex", gap: 6, marginTop: 10, flexWrap: "wrap" }}>
          {tags.map((t) => (
            <Tag key={t} tone="outline">
              {t}
            </Tag>
          ))}
        </div>
      </div>
    </article>
  );
}
