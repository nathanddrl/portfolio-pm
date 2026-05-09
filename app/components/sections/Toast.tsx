"use client";

import type { ReactNode } from "react";
import { Icon } from "../ui/Icon";

interface ToastProps {
  show: boolean;
  children: ReactNode;
}

export function Toast({ show, children }: ToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        position: "fixed",
        bottom: 24,
        right: 24,
        background: "var(--ink-900)",
        color: "var(--ink-50)",
        padding: "12px 16px",
        borderRadius: 12,
        boxShadow: "var(--shadow-lg)",
        fontFamily: "var(--font-sans), ui-sans-serif, sans-serif",
        fontSize: 14,
        display: "flex",
        alignItems: "center",
        gap: 10,
        opacity: show ? 1 : 0,
        transform: show ? "translateY(0)" : "translateY(8px)",
        transition: "opacity var(--dur-base) var(--ease-out), transform var(--dur-base) var(--ease-out)",
        pointerEvents: show ? "auto" : "none",
        zIndex: 1000,
      }}
    >
      <span style={{ color: "var(--sand-500)", display: "inline-flex" }}>
        <Icon name="check" size={16} />
      </span>
      {children}
    </div>
  );
}
