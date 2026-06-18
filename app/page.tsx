"use client";

import { useState } from "react";
import { Hero } from "./components/sections/Hero";
import { WorkCard } from "./components/sections/WorkCard";
import { ContactCard } from "./components/sections/ContactCard";
import { Toast } from "./components/sections/Toast";
import { SectionHeader } from "./components/ui/SectionHeader";

const projects = [
  {
    title: "Kioske",
    meta: "Fondateur & Product Manager · En cours",
    blurb:
      "Sur internet, le contenu est consommé vite et oublié encore plus vite. Il n'existe pas de plateforme pensée pour créer et partager des objets numériques durables, esthétiques et travaillés, l'équivalent du magazine papier mais en natif digital.",
    tags: ["Vision produit", "MVP", "Stratégie de lancement"],
    gradient: "linear-gradient(135deg, #FFE2DC 0%, #F9D5A0 100%)",
    featured: true,
    href: "/kioske",
  },
];

export default function Home() {
  const [toast, setToast] = useState(false);

  const handleSent = () => {
    setToast(true);
    setTimeout(() => setToast(false), 3500);
  };

  return (
    <>
      {/* Hero */}
      <Hero />

      {/* Work section */}
      <section
        id="work"
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "64px 32px",
        }}
      >
        <SectionHeader
          overline="Projet"
          title="Kioske."
          lead="De l'idée au cadrage complet du MVP, un projet fondé et piloté du début à la fin."
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 20,
            marginTop: 40,
          }}
        >
          {projects.map((project) => (
            <a key={project.title} href={project.href} style={{ textDecoration: "none", display: "contents" }}>
              <WorkCard {...project} />
            </a>
          ))}
        </div>
      </section>

      {/* À propos */}
      <section
        id="about"
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "64px 32px",
        }}
      >
        <SectionHeader
          overline="À propos"
          title="Développeur devenu PM."
          lead="3 ans à construire des produits en startup, côté code. Maintenant côté stratégie."
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 48,
            marginTop: 48,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <p
              style={{
                fontFamily: "var(--font-sans), ui-sans-serif, sans-serif",
                fontSize: 16,
                lineHeight: 1.65,
                color: "var(--fg-2)",
                margin: 0,
              }}
            >
              Après une formation en management de projet et 3 ans d&apos;alternance en société de développement de logiciel, j&apos;ai décidé de passer côté produit. C&apos;est la suite logique d&apos;un parcours où j&apos;ai vu de l&apos;intérieur comment les bonnes décisions produit font gagner du temps à toute une équipe, et comment les mauvaises en font perdre à tout le monde.
            </p>
            <p
              style={{
                fontFamily: "var(--font-sans), ui-sans-serif, sans-serif",
                fontSize: 16,
                lineHeight: 1.65,
                color: "var(--fg-2)",
                margin: 0,
              }}
            >
              Aujourd&apos;hui je construis Kioske, de la vision au cadrage du MVP, pour démontrer que je sais structurer un produit de bout en bout.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              {
                title: "Comprendre avant de résoudre",
                body: "Je commence toujours par comprendre le problème réel avant de sauter aux solutions.",
              },
              {
                title: "Parler le même langage que les devs",
                body: "3 ans de code en startup, ça change la façon dont on écrit les specs et dont on arbitre les compromis techniques.",
              },
              {
                title: "Viser ce qui tient à long terme",
                body: "Je vise des décisions qui font sens à 6 mois, même si elles sont inconfortables à court terme, les features pour faire plaisir ne sont pas la priorité.",
              },
            ].map(({ title, body }) => (
              <div
                key={title}
                style={{
                  background: "var(--bg-elevated)",
                  border: "1px solid var(--border)",
                  borderRadius: 14,
                  padding: "16px 20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-display), ui-serif, Georgia, serif",
                    fontWeight: 600,
                    fontSize: 15,
                    letterSpacing: "-0.01em",
                    color: "var(--fg-1)",
                  }}
                >
                  {title}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-sans), ui-sans-serif, sans-serif",
                    fontSize: 14,
                    lineHeight: 1.55,
                    color: "var(--fg-2)",
                  }}
                >
                  {body}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        style={{
          maxWidth: 1024,
          margin: "0 auto",
          padding: "64px 32px",
          display: "flex",
          gap: 40,
        }}
      >
        <SectionHeader
          overline="Contact"
          title="Parlons-en."
          lead="Que ce soit pour un projet, une opportunité ou juste pour échanger, je réponds à tout."
        />
        <ContactCard onSent={handleSent} />
      </section>

      <Toast show={toast}>Message envoyé, je reviens vers vous sous 48h.</Toast>
    </>
  );
}
