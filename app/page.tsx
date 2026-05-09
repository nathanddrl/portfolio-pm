"use client";

import { useState, useEffect } from "react";
import { Nav } from "./components/sections/Nav";
import { Hero } from "./components/sections/Hero";
import { WorkCard } from "./components/sections/WorkCard";
import { QuoteBlock } from "./components/sections/QuoteBlock";
import { ContactCard } from "./components/sections/ContactCard";
import { Footer } from "./components/sections/Footer";
import { Toast } from "./components/sections/Toast";
import { SectionHeader } from "./components/ui/SectionHeader";

const projects = [
  {
    title: "Checkout refonte",
    meta: "Fintech · 2024",
    blurb:
      "Réduction du taux d'abandon de 38% à 19% en simplifiant le tunnel de paiement et en introduisant des micro-animations rassurantes.",
    tags: ["Conversion", "UX Research", "A/B Testing"],
    gradient: "linear-gradient(135deg, #FFE2DC 0%, #F9D5A0 100%)",
    featured: true,
  },
  {
    title: "Onboarding redesign",
    meta: "Consumer · 2023",
    blurb:
      "Refonte de l'activation utilisateur avec un onboarding progressif — time-to-value divisé par 2.",
    tags: ["Activation", "Growth", "Mobile"],
    gradient: "linear-gradient(135deg, #EAF2FA 0%, #FCF7EC 100%)",
    featured: false,
  },
  {
    title: "Mobile payments",
    meta: "Fintech · 2023",
    blurb: "Nouveau module de paiement mobile, de 0 à 50k transactions/mois en 4 sprints.",
    tags: ["B2C", "Payments", "iOS & Android"],
    gradient: "linear-gradient(135deg, #FCE8E0 0%, #FDF3DF 100%)",
    featured: false,
  },
];

export default function Home() {
  const [dark, setDark] = useState(false);
  const [toast, setToast] = useState(false);

  useEffect(() => {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(prefersDark);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  const handleSent = () => {
    setToast(true);
    setTimeout(() => setToast(false), 3500);
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Nav
        active="Work"
        dark={dark}
        onToggleTheme={() => setDark((d) => !d)}
        onCta={scrollToContact}
      />

      <main style={{ flex: 1 }}>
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
            overline="Selected work"
            title="Projects that shipped."
            lead="A handful of bets I made with product teams — and how they turned out."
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
              <WorkCard key={project.title} {...project} />
            ))}
          </div>
        </section>

        {/* Quote */}
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
          <QuoteBlock
            quote="Nathan transformed how we think about the checkout experience. He asked uncomfortable questions early — and saved us three months of rework."
            name="Marie Leconte"
            role="Head of Product, Lydia"
          />
        </div>

        {/* Contact */}
        <section
          id="contact"
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "64px 32px",
            display: "flex",
            flexDirection: "column",
            gap: 40,
          }}
        >
          <SectionHeader
            overline="Contact"
            title="Let's talk."
            lead="Que ce soit pour un projet, une opportunité ou juste échanger — je réponds à tout."
          />
          <ContactCard onSent={handleSent} />
        </section>
      </main>

      <Footer />

      <Toast show={toast}>Message envoyé — je reviens vers vous sous 48h.</Toast>
    </>
  );
}
