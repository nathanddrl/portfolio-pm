"use client";

import { useState } from "react";
import { Field } from "../ui/Field";
import { Button } from "../ui/Button";

type ContactCardProps = {
  onSent?: () => void;
};

export function ContactCard({ onSent }: ContactCardProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      setError("Adresse email invalide.");
      return;
    }
    if (!message.trim()) {
      setError("Le message ne peut pas être vide.");
      return;
    }
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) throw new Error();
      setSent(true);
      onSent?.();
    } catch {
      setError("Une erreur s'est produite. Réessayez ou écrivez-moi directement.");
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div
        style={{
          background: "var(--bg-elevated)",
          border: "1px solid var(--border)",
          borderRadius: 20,
          padding: 40,
          width: "100%",
          boxShadow: "var(--shadow-sm)",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-display), ui-serif, Georgia, serif",
            fontWeight: 600,
            fontSize: 20,
            color: "var(--fg-1)",
            margin: "0 0 8px",
          }}
        >
          Message envoyé
        </p>
        <p
          style={{
            fontFamily: "var(--font-sans), ui-sans-serif, sans-serif",
            fontSize: 14,
            color: "var(--fg-2)",
            margin: 0,
          }}
        >
          Je vous réponds sous 48h.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        background: "var(--bg-elevated)",
        border: "1px solid var(--border)",
        borderRadius: 20,
        padding: 40,
        display: "flex",
        flexDirection: "column",
        gap: 20,
        boxShadow: "var(--shadow-sm)",
        width: "100%",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 4 }}>
        <h3
          style={{
            fontFamily: "var(--font-display), ui-serif, Georgia, serif",
            fontWeight: 600,
            fontSize: 28,
            letterSpacing: "-0.02em",
            margin: 0,
            color: "var(--fg-1)",
          }}
        >
          Écrivez-moi
        </h3>
        <p
          style={{
            fontFamily: "var(--font-sans), ui-sans-serif, sans-serif",
            fontSize: 15,
            color: "var(--fg-2)",
            margin: 0,
            lineHeight: 1.5,
          }}
        >
          Deux ou trois lignes suffisent. Je réponds sous 48h.
        </p>
      </div>

      <Field label="Nom" placeholder="Léa" value={name} onChange={setName} />
      <Field
        label="Email"
        type="email"
        placeholder="you@studio.com"
        value={email}
        onChange={setEmail}
        error={error && error.includes("email") ? error : ""}
      />
      <Field
        label="Message"
        as="textarea"
        rows={3}
        placeholder="Un bonjour, une opportunité, une question…"
        value={message}
        onChange={setMessage}
      />

      {error && !error.includes("email") && (
        <p
          style={{
            fontFamily: "var(--font-sans), ui-sans-serif, sans-serif",
            fontSize: 13,
            color: "var(--danger-500)",
            margin: 0,
          }}
        >
          {error}
        </p>
      )}

      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <Button type="submit" icon="arrowRight" disabled={loading}>
          {loading ? "Envoi…" : "Envoyer"}
        </Button>
        <span
          style={{
            fontFamily: "var(--font-sans), ui-sans-serif, sans-serif",
            fontSize: 12,
            color: "var(--fg-3)",
          }}
        >
          Utilisé uniquement pour vous répondre.
        </span>
      </div>
    </form>
  );
}
