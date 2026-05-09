"use client";

import { useState } from "react";

interface FieldProps {
  label: string;
  type?: "text" | "email" | "number";
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  helper?: string;
  error?: string;
  as?: "input" | "textarea";
  rows?: number;
}

export function Field({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  helper,
  error,
  as = "input",
  rows = 4,
}: FieldProps) {
  const [focus, setFocus] = useState(false);

  const ring = error
    ? "0 0 0 4px rgba(194,69,58,0.14)"
    : focus
    ? "var(--shadow-glow-coral)"
    : "none";

  const borderColor = error
    ? "var(--danger-500)"
    : focus
    ? "var(--brand)"
    : "var(--border-strong)";

  const inputStyle = {
    fontFamily: "var(--font-sans), ui-sans-serif, sans-serif",
    fontSize: 15,
    padding: "10px 12px",
    borderRadius: 10,
    border: `1px solid ${borderColor}`,
    background: "var(--bg-elevated)",
    color: "var(--fg-1)",
    outline: "none",
    boxShadow: ring,
    transition: "box-shadow var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out)",
    resize: as === "textarea" ? ("vertical" as const) : undefined,
    width: "100%",
  };

  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <span style={{ fontSize: 13, fontWeight: 500, color: "var(--fg-2)", fontFamily: "var(--font-sans), ui-sans-serif, sans-serif" }}>
        {label}
      </span>
      {as === "textarea" ? (
        <textarea
          placeholder={placeholder}
          value={value}
          rows={rows}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          style={inputStyle}
        />
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          style={inputStyle}
        />
      )}
      {error ? (
        <span style={{ fontSize: 12, color: "var(--danger-500)", fontFamily: "var(--font-sans), ui-sans-serif, sans-serif" }}>
          {error}
        </span>
      ) : helper ? (
        <span style={{ fontSize: 12, color: "var(--fg-3)", fontFamily: "var(--font-sans), ui-sans-serif, sans-serif" }}>
          {helper}
        </span>
      ) : null}
    </label>
  );
}
