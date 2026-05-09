"use client";

import { useState } from "react";
import { Field } from "../ui/Field";
import { Button } from "../ui/Button";

interface ContactCardProps {
  onSent: () => void;
}

export function ContactCard({ onSent }: ContactCardProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      setError("Adresse email invalide.");
      return;
    }
    setError("");
    onSent();
    setName("");
    setEmail("");
    setNote("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        background: "var(--bg-elevated)",
        border: "1px solid var(--border)",
        borderRadius: 20,
        padding: 28,
        display: "flex",
        flexDirection: "column",
        gap: 16,
        boxShadow: "var(--shadow-sm)",
        maxWidth: 520,
        width: "100%",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <h3
          style={{
            fontFamily: "var(--font-display), ui-serif, Georgia, serif",
            fontWeight: 600,
            fontSize: 24,
            letterSpacing: "-0.015em",
            margin: 0,
            color: "var(--fg-1)",
          }}
        >
          Écrivez-moi
        </h3>
        <p
          style={{
            fontFamily: "var(--font-sans), ui-sans-serif, sans-serif",
            fontSize: 14,
            color: "var(--fg-2)",
            margin: 0,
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
        error={error}
      />
      <Field
        label="Message"
        as="textarea"
        rows={3}
        placeholder="Un bonjour, une opportunité, une question…"
        value={note}
        onChange={setNote}
      />

      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <Button type="submit" icon="arrowRight">
          Envoyer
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
