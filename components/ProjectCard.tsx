"use client";

import { MouseEvent } from "react";

export interface Project {
  tag: string;
  title: string;
  excerpt: string;
  outcome: string;
  year: string;
  href?: string;
}

export default function ProjectCard({ project }: { project: Project }) {
  const onMouseEnter = (e: MouseEvent<HTMLElement>) => {
    const el = e.currentTarget as HTMLElement;
    el.style.boxShadow = "var(--shadow-md)";
    el.style.borderColor = "var(--border-strong)";
  };

  const onMouseLeave = (e: MouseEvent<HTMLElement>) => {
    const el = e.currentTarget as HTMLElement;
    el.style.boxShadow = "var(--shadow-sm)";
    el.style.borderColor = "var(--border)";
  };

  return (
    <article
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{
        backgroundColor: "var(--bg-elevated)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)",
        padding: "var(--space-6)",
        boxShadow: "var(--shadow-sm)",
        transition: `box-shadow var(--dur-base) var(--ease-out),
                     border-color var(--dur-base) var(--ease-out)`,
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-4)",
      }}
    >
      {/* Header row */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: "var(--space-3)",
        }}
      >
        <span className="overline">{project.tag}</span>
        <span
          style={{
            fontSize: "var(--fs-caption)",
            color: "var(--fg-3)",
            fontFamily: "var(--font-sans)",
            whiteSpace: "nowrap",
          }}
        >
          {project.year}
        </span>
      </div>

      {/* Title */}
      <h4
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "var(--fs-h4)",
          fontWeight: "600",
          color: "var(--fg-1)",
          margin: 0,
          lineHeight: "var(--lh-heading)",
          letterSpacing: "-0.01em",
        }}
      >
        {project.title}
      </h4>

      {/* Excerpt */}
      <p
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: "var(--fs-body)",
          color: "var(--fg-2)",
          lineHeight: "var(--lh-body)",
          margin: 0,
          flexGrow: 1,
        }}
      >
        {project.excerpt}
      </p>

      {/* Outcome badge */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--space-2)",
          padding: "0.375rem 0.75rem",
          backgroundColor: "var(--sand-100)",
          borderRadius: "var(--radius-sm)",
          alignSelf: "flex-start",
        }}
      >
        <span
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            backgroundColor: "var(--sand-600)",
            display: "inline-block",
            flexShrink: 0,
          }}
        />
        <span
          style={{
            fontSize: "var(--fs-small)",
            color: "var(--ink-700)",
            fontWeight: "500",
            fontFamily: "var(--font-sans)",
          }}
        >
          {project.outcome}
        </span>
      </div>

      {/* Link */}
      <a
        href={project.href ?? "#"}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.375rem",
          fontSize: "var(--fs-small)",
          fontWeight: "500",
          color: "var(--brand)",
          textDecoration: "none",
          transition: `color var(--dur-fast) var(--ease-out)`,
          alignSelf: "flex-start",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.color = "var(--brand-hover)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.color = "var(--brand)";
        }}
      >
        Lire l'étude de cas
        <span aria-hidden="true" style={{ fontSize: "1.1em" }}>→</span>
      </a>
    </article>
  );
}
