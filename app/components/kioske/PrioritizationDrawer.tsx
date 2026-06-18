"use client";

import { useEffect, useState } from "react";
import {
  prioritizationMeta,
  prioritizationIntro,
  topScores,
  laterFeatures,
  tradeOffs,
  acknowledgedRisks,
  nonNegotiables,
} from "../../../content/kioske-prioritization";
import { Button } from "../ui/Button";
import { Overline } from "../ui/Overline";

export function PrioritizationDrawer() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    <>
      <Button onClick={() => setOpen(true)} icon="arrowRight">
        Voir la logique de priorisation
      </Button>

      <div
        aria-hidden={!open}
        onClick={() => setOpen(false)}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(20, 14, 10, 0.45)",
          backdropFilter: "blur(2px)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          transition: "opacity 240ms ease",
          zIndex: 290,
        }}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Document de priorisation Kioske"
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          height: "100dvh",
          width: "min(560px, 100vw)",
          background: "var(--bg)",
          borderLeft: "1px solid var(--border)",
          boxShadow: "-20px 0 60px rgba(20, 14, 10, 0.18)",
          transform: open ? "translateX(0)" : "translateX(100%)",
          transition: "transform 320ms cubic-bezier(0.22, 1, 0.36, 1)",
          zIndex: 300,
          display: "flex",
          flexDirection: "column",
          fontFamily: "var(--font-sans), ui-sans-serif, sans-serif",
        }}
      >
        <DrawerHeader onClose={() => setOpen(false)} />
        <DrawerBody />
      </aside>
    </>
  );
}

function DrawerHeader({ onClose }: { onClose: () => void }) {
  return (
    <div
      style={{
        padding: "24px 32px 20px",
        borderBottom: "1px solid var(--border)",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 16,
      }}
    >
      <div>
        <Overline>Document de priorisation · {prioritizationMeta.version}</Overline>
        <h2
          style={{
            fontFamily: "var(--font-display), ui-serif, Georgia, serif",
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: "var(--fg-1)",
            margin: "8px 0 0",
            lineHeight: 1.2,
          }}
        >
          La logique derrière le MVP
        </h2>
      </div>
      <button
        onClick={onClose}
        aria-label="Fermer"
        style={{
          background: "var(--bg-elevated)",
          border: "1px solid var(--border)",
          borderRadius: 999,
          width: 36,
          height: 36,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--fg-2)",
          flexShrink: 0,
          fontSize: 18,
          lineHeight: 1,
        }}
      >
        ×
      </button>
    </div>
  );
}

function DrawerBody() {
  return (
    <div style={{ overflowY: "auto", padding: "28px 32px 48px", display: "flex", flexDirection: "column", gap: 36 }}>
      <Intro />
      <KeyNumbers />
      <Section title="Les features à plus fort retour">
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {topScores.map((s) => (
            <div
              key={s.feature}
              style={{
                background: "var(--bg-elevated)",
                border: "1px solid var(--border)",
                borderRadius: 12,
                padding: "14px 16px",
                display: "flex",
                gap: 14,
                alignItems: "flex-start",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-display), ui-serif, Georgia, serif",
                  fontSize: 20,
                  fontWeight: 700,
                  color: "var(--brand)",
                  minWidth: 52,
                  lineHeight: 1,
                  paddingTop: 2,
                }}
              >
                {s.score}
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: "var(--fg-1)", marginBottom: 4 }}>{s.feature}</div>
                <div style={{ fontSize: 13, color: "var(--fg-2)", lineHeight: 1.55 }}>{s.note}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Reporté — avec une condition de déclenchement claire">
        <p style={{ fontSize: 13, color: "var(--fg-3)", margin: "0 0 14px", lineHeight: 1.6 }}>
          Aucune feature « LATER » n&apos;est abandonnée. Chacune a un signal qui déclenchera son intégration.
        </p>
        <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
          {laterFeatures.map((f) => (
            <li
              key={f.feature}
              style={{
                borderLeft: "2px solid var(--border-strong, var(--border))",
                paddingLeft: 14,
              }}
            >
              <div style={{ fontSize: 14, fontWeight: 600, color: "var(--fg-1)", marginBottom: 2 }}>{f.feature}</div>
              <div style={{ fontSize: 13, color: "var(--fg-2)", lineHeight: 1.55 }}>{f.trigger}</div>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Trade-offs assumés">
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {tradeOffs.map((t) => (
            <div key={t.title}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "var(--fg-1)", marginBottom: 4 }}>{t.title}</div>
              <p style={{ fontSize: 13, color: "var(--fg-2)", lineHeight: 1.6, margin: 0 }}>{t.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Risques identifiés et acceptés">
        <p style={{ fontSize: 13, color: "var(--fg-3)", margin: "0 0 14px", lineHeight: 1.6 }}>
          Trois hypothèses restent non validées au moment du cadrage. Elles sont nommées, suivies, et le MVP est conçu pour les tester.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {acknowledgedRisks.map((r) => (
            <div
              key={r.code}
              style={{
                background: "var(--bg-elevated)",
                border: "1px solid var(--border)",
                borderRadius: 12,
                padding: "14px 16px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: "var(--brand)",
                    letterSpacing: "0.06em",
                  }}
                >
                  {r.code}
                </span>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: "var(--fg-3)",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                  }}
                >
                  {r.status}
                </span>
              </div>
              <div style={{ fontSize: 14, fontWeight: 600, color: "var(--fg-1)", marginBottom: 4 }}>{r.label}</div>
              <p style={{ fontSize: 13, color: "var(--fg-2)", lineHeight: 1.6, margin: 0 }}>{r.rationale}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Non négociable — malgré le coût">
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {nonNegotiables.map((n) => (
            <div key={n.title}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "var(--fg-1)", marginBottom: 4 }}>{n.title}</div>
              <p style={{ fontSize: 13, color: "var(--fg-2)", lineHeight: 1.6, margin: 0 }}>{n.body}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}

function Intro() {
  return (
    <p style={{ fontSize: 15, color: "var(--fg-2)", lineHeight: 1.65, margin: 0 }}>
      {prioritizationIntro}
    </p>
  );
}

function KeyNumbers() {
  const items = [
    { label: "Features analysées", value: prioritizationMeta.featuresAnalyzed },
    { label: "Clusters", value: prioritizationMeta.clusters },
    { label: "IN — MVP", value: prioritizationMeta.inCount },
    { label: "LATER — différé", value: prioritizationMeta.laterCount },
  ];
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: 10,
      }}
    >
      {items.map((it) => (
        <div
          key={it.label}
          style={{
            background: "var(--bg-elevated)",
            border: "1px solid var(--border)",
            borderRadius: 12,
            padding: "14px 16px",
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-display), ui-serif, Georgia, serif",
              fontSize: 28,
              fontWeight: 700,
              color: "var(--fg-1)",
              lineHeight: 1,
              marginBottom: 6,
            }}
          >
            {it.value}
          </div>
          <div
            style={{
              fontSize: 11,
              fontWeight: 600,
              color: "var(--fg-3)",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            {it.label}
          </div>
        </div>
      ))}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h3
        style={{
          fontFamily: "var(--font-display), ui-serif, Georgia, serif",
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: "-0.01em",
          color: "var(--fg-1)",
          margin: "0 0 14px",
        }}
      >
        {title}
      </h3>
      {children}
    </section>
  );
}
