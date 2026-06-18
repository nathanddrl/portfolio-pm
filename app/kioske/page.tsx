import { Button } from "../components/ui/Button";
import { Tag } from "../components/ui/Tag";
import { Overline } from "../components/ui/Overline";
import { PrioritizationDrawer } from "../components/kioske/PrioritizationDrawer";

const decisions = [
  {
    decision: "Le versioning léger : modifier sans disparaître",
    pourquoi:
    "Sur une plateforme de contenu durable, permettre la modification post-publication sans couper la visibilité était non-négociable. Solution retenue : une v2 en draft pendant que la v1 reste active, swap à la republication, badge « mis à jour » pour la transparence. Simple à implémenter (un booléen et une copie de JSON), respectueux du lecteur en cours de lecture.",
    ecarte:
    "Modification directe sans versioning, avec le risque de casser une lecture en cours et de trahir la promesse d'un contenu durable.",
  },
  {
    decision: "Le Big Bang Social, une décision d'architecture qui sert le produit",
    pourquoi:
    "Activer la couche sociale via un seul booléen système (social_layer_active) a un effet psychologique fort : tout le monde découvre ce que les autres ont créé au même moment, sans norme préétablie. L'architecture et l'expérience utilisateur sont alignées sur ce point précis.",
    ecarte:
    "Une activation progressive de la couche sociale aurait perdu l'effet de découverte collective et l'absence de norme qui favorise la diversité du contenu.",
  },
  {
    decision: "Un algorithme chronologique assumé",
    pourquoi:
    "Le kiosque trie chronologiquement, sans algorithme de recommandation ni ranking par popularité. Décision explicite : équité de visibilité, simplicité backend, et refus délibéré de reproduire la mécanique de flux infini que Kioske cherche précisément à contourner.",
    ecarte:
    "Un algorithme de recommandation ou un ranking par popularité : contraire au positionnement, et coûteux à calibrer correctement avec peu de données au lancement.",
  },
  {
    decision: "Repousser le choix de visibilité du compte",
    pourquoi:
      "La question « compte public ou privé » est anxiogène si l'utilisateur n'a encore rien créé. Elle devient concrète et naturelle après la première sauvegarde. L'onboarding a été structuré autour de ce principe : profil → premier magazine → première page sauvegardée → alors choix de visibilité.",
    ecarte:
      "Demander la visibilité à l'inscription aurait créé une décision prématurée, avant que l'utilisateur ait ressenti la moindre valeur du produit.",
  }
];

const deliverables = [
  {
    number: "01",
    title: "Brief produit complet",
    body: "Vision, positionnement, analyse concurrentielle sur 7 acteurs (Instagram, Canva, Substack, Issuu, Medium, Notion, Lemon8), persona principal documenté, proposition de valeur articulée, modèle économique en idéation avec 4 pistes analysées.",
  },
  {
    number: "02",
    title: "Spécifications fonctionnelles, 14 modules",
    body: "Périmètre MVP défini avec précision : authentification, onboarding différencié mobile/desktop, éditeur desktop (Fabric.js, 4 types de blocs, smart guides, sauvegarde automatique), lecteur mobile, versioning léger, kiosque de découverte, graphe social, post-its à 3 niveaux de visibilité, notifications, modération & signalement, conformité RGPD. Chaque spec inclut règles métier, états système et décisions exclues du MVP avec leur justification.",
  },
  {
    number: "03",
    title: "Stratégie de lancement",
    body: "Deux phases pensées ensemble : Solo Mode, 20-30 créateurs fondateurs recrutés pour peupler le kiosque avant toute visibilité sociale, puis Big Bang Social, activation d'un booléen système, découverte simultanée par tous, absence de norme préétablie pour maximiser la diversité du contenu. Une décision d'architecture autant qu'une décision produit.",
  },
  {
    number: "04",
    title: "Architecture technique",
    body: "Stack définie et argumentée : monolithe modulaire Next.js 14 + Supabase + Vercel, monorepo pnpm workspaces, Fabric.js pour l'éditeur, renderer React DOM pur pour le lecteur (isolation stricte des deux modules), Zod comme source de vérité unique, TanStack Query, stratégie i18n dès le premier jour, pipeline CI/CD, stratégie AI-Ready avec dossier .claude/ de contexte permanent.",
  },
];

const moscow = {
  must: [
    "Authentification (email + magic link)",
    "Éditeur desktop (Fabric.js, 4 types de blocs, smart guides, sauvegarde auto)",
    "Lecteur mobile optimisé",
    "Kiosque de découverte (tri chronologique)",
    "Cycle de vie du magazine avec versioning léger",
    "Profil public créateur",
  ],
  should: [
    "Graphe social (follow/unfollow, comptes publics/privés, blocages)",
    "Onboarding différencié mobile/desktop",
    "Système de post-its à 3 niveaux de visibilité",
    "Notifications",
    "Gestion des conflits de session éditeur",
  ],
  could: [
    "Modération & signalement avancée",
    "Conformité RGPD complète (export/suppression données)",
    "Mode hors-ligne lecteur",
  ],
  wont: [
    "Algorithme de recommandation ou ranking par popularité",
    "Application mobile native (desktop-first au MVP)",
    "Marketplace de templates",
    "Stories / contenu éphémère",
  ],
};

const metrics = [
  {
    axe: "Acquisition",
    metric: "Créateurs fondateurs recrutés",
    definition: "Comptes ayant publié ≥1 magazine en Solo Mode",
    why: "Valide la capacité à amorcer le kiosque avant l'ouverture de la couche sociale",
  },
  {
    axe: "Activation",
    metric: "Taux de premier magazine publié",
    definition: "% d'inscrits ayant publié au moins 1 magazine",
    why: "Mesure si l'éditeur convainc à la première session",
  },
  {
    axe: "Rétention",
    metric: "Lecteurs actifs 30j",
    definition: "Comptes ayant ouvert ≥1 magazine sur les 30 derniers jours",
    why: "Indique si le contenu crée une habitude de lecture durable",
  },
  {
    axe: "Engagement",
    metric: "Magazines lus jusqu'au bout",
    definition: "% de magazines ouverts lus à 80%+",
    why: "Valide que le format long retient l'attention, contrairement au scroll rapide.",
  },
  {
    axe: "North Star",
    metric: "Magazines publiés et accessibles",
    definition: "Total des magazines en statut public dans le kiosque",
    why: "Le kiosque doit avoir de la substance pour attirer et retenir les lecteurs",
  },
];

const personas = [
  {
    side: "Côté créateur",
    name: "Le Lifestyle Curator",
    archetype: "20–35 ans · Urbain · Créatif dans l’âme",
    quote:
      "Sur Instagram, j’ai l’impression de rétrécir ce que je veux dire pour le faire rentrer dans un format. Je préfère passer 30 à 90 minutes sur un objet si je peux être fier du résultat au final.",
    usages: [
      "Journal intime aesthetic",
      "Carnet de voyage",
      "Revue culturelle personnelle",
      "Moodboard narratif",
      "Recommandations lifestyle",
    ],
    refs: [
      "Acheteur de Kinfolk",
      "Utilisateur de Moleskine",
      "Early adopter Lemon8",
    ],
  },
  {
    side: "Côté lecteur",
    name: "Le lecteur curieux",
    archetype: "22–32 ans · Urbain · Curieux de nature",
    quote:
      "Je sauvegarde beaucoup. Je retrouve rarement. Tout se ressemble et disparaît à la même vitesse.",
    usages: [
      "Lecture posée, hors du feed",
      "Suivi d’une dizaine de créateurs aimés",
      "Découverte d’univers éditoriaux complets",
      "Retour à des contenus durables",
    ],
    refs: [
      "Lecteur Substack régulier",
      "Sauvegarde sur Pinterest",
      "Suit ses créateurs sur Instagram",
    ],
    payoff:
      "Un kiosque à lui, avec les magazines des créateurs qu’il suit dans l’ordre où ils sont publiés. Pas d’algorithme qui décide à sa place : il ouvre, il lit, il repart.",
  },
];

const stack = [
  "Next.js 14 (App Router)",
  "TypeScript",
  "Fabric.js",
  "Supabase",
  "PostgreSQL",
  "Vercel",
  "TanStack Query",
  "Zod",
  "next-intl",
  "Vitest",
  "Playwright",
  "pnpm workspaces",
  "GitHub Actions",
];

export default function Kioske() {
  return (
    <div style={{ fontFamily: "var(--font-sans), ui-sans-serif, sans-serif" }}>

      {/* 1. Header */}
      <section
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "72px 32px 48px",
        }}
      >
        <div style={{ maxWidth: 720 }}>
          <div style={{ display: "flex", gap: 10, marginBottom: 24, flexWrap: "wrap" }}>
            <Tag>Fondateur & Product Manager</Tag>
            <Tag>Pré-développement</Tag>
            <Tag>2025 – présent</Tag>
          </div>
          <h1
            style={{
              fontFamily: "var(--font-display), ui-serif, Georgia, serif",
              fontSize: "clamp(32px, 5vw, 56px)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
              color: "var(--fg-1)",
              margin: "0 0 20px",
            }}
          >
            Kioske, plateforme sociale de magazines numériques personnels
          </h1>
          <p
            style={{
              fontSize: 18,
              lineHeight: 1.65,
              color: "var(--fg-2)",
              margin: "0 0 32px",
            }}
          >
            Sur internet, le contenu est consommé vite et oublié encore plus vite. Il n&apos;existe pas de plateforme pensée pour créer et partager des objets numériques durables, esthétiques et travaillés, l&apos;équivalent du magazine papier mais en natif digital. Kioske est cette plateforme.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Button href="/contact" icon="arrowRight">Me contacter</Button>
            <Button variant="secondary" href="https://github.com" icon="arrowUpRight">GitHub</Button>
          </div>
        </div>
      </section>

      {/* Visuel hero */}
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto 80px",
          padding: "0 32px",
        }}
      >
        <div
          style={{
            width: "100%",
            aspectRatio: "16/7",
            background: "linear-gradient(135deg, #FFE2DC 0%, #F9D5A0 60%, #A2C2E0 100%)",
            borderRadius: 20,
            border: "1px solid var(--border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span style={{ fontSize: 14, color: "rgba(0,0,0,0.4)", letterSpacing: "0.06em", textTransform: "uppercase" }}>
            Visuel hero - à remplacer
          </span>
        </div>
      </div>

      {/* 2. Mon rôle */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px 80px" }}>
        <div
          style={{
            maxWidth: 720,
            background: "var(--bg-elevated)",
            border: "1px solid var(--border)",
            borderRadius: 16,
            padding: "28px 32px",
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          <Overline>Mon rôle</Overline>
          <p style={{ fontSize: 16, lineHeight: 1.7, color: "var(--fg-1)", fontWeight: 600, margin: 0 }}>
            Fondateur & Product Manager, de l&apos;idée au cadrage complet du MVP, en autonomie totale.
          </p>
          <p style={{ fontSize: 15, lineHeight: 1.65, color: "var(--fg-2)", margin: 0 }}>
            Statut actuel : pré-développement. La direction artistique est en cours de finalisation avant le lancement du développement.
          </p>
        </div>
      </section>

      {/* 3. Le problème */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px 80px" }}>
        <div style={{ maxWidth: 720 }}>
          <Overline>Le problème</Overline>
          <h2 style={{ fontFamily: "var(--font-display), ui-serif, Georgia, serif", fontSize: 32, fontWeight: 700, letterSpacing: "-0.02em", margin: "12px 0 24px", color: "var(--fg-1)" }}>
            Le mouvement Digital Zine n&apos;a pas de maison.
          </h2>
          <p style={{ fontSize: 16, lineHeight: 1.75, color: "var(--fg-2)", margin: "0 0 16px" }}>
            Les réseaux sociaux ont optimisé pour l&apos;engagement immédiat : scroll, like, oubli. Le mouvement du Digital Zine, une génération qui redécouvre l&apos;objet éditorial comme forme d&apos;expression personnelle, n&apos;a pas de plateforme à sa mesure.
          </p>
          <p style={{ fontSize: 16, lineHeight: 1.75, color: "var(--fg-2)", margin: 0 }}>
            Instagram ne rend pas justice à la richesse de ce qu&apos;on veut exprimer. Canva permet de créer mais pas de distribuer, Substack distribue mais sans mise en page, et Issuu publie sans construire de communauté autour. Kioske se positionne dans cet angle mort : un éditeur créatif accessible, un format magazine long-form, et un réseau social pensé pour la découverte esthétique.
          </p>
        </div>
      </section>

      {/* 4. La solution */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px 80px" }}>
        <div style={{ maxWidth: 720, marginBottom: 32 }}>
          <Overline>La solution</Overline>
          <h2 style={{ fontFamily: "var(--font-display), ui-serif, Georgia, serif", fontSize: 32, fontWeight: 700, letterSpacing: "-0.02em", margin: "12px 0 24px", color: "var(--fg-1)" }}>
            Un kiosque social de magazines numériques personnels.
          </h2>
          <p style={{ fontSize: 16, lineHeight: 1.75, color: "var(--fg-2)", margin: 0 }}>
            Chaque utilisateur crée, publie et partage des magazines comme on partagerait un carnet ou un fanzine, avec une identité visuelle propre, un format durable, et une communauté qui partage le même goût pour le contenu travaillé.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <div
            style={{
              background: "var(--bg-elevated)",
              border: "1px solid var(--border)",
              borderRadius: 16,
              padding: "24px 28px",
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 700, color: "var(--brand)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 14 }}>
              Ce que Kioske est
            </div>
            <ul style={{ margin: 0, padding: "0 0 0 16px", display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                "Un éditeur de mise en page libre (desktop-first)",
                "Un espace de publication d'objets éditoriaux durables",
                "Un réseau social de découverte centré sur la couverture comme unité visuelle",
              ].map((item) => (
                <li key={item} style={{ fontSize: 14, color: "var(--fg-2)", lineHeight: 1.55 }}>{item}</li>
              ))}
            </ul>
          </div>
          <div
            style={{
              background: "var(--bg-elevated)",
              border: "1px solid var(--border)",
              borderRadius: 16,
              padding: "24px 28px",
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 700, color: "var(--fg-3)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 14 }}>
              Ce que Kioske n&apos;est pas
            </div>
            <ul style={{ margin: 0, padding: "0 0 0 16px", display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                "Instagram, sans le contenu éphémère ni le feed à scroller",
                "Canva, avec la distribution en plus de la création",
                "Substack, avec une vraie mise en page éditoriale",
                "Issuu, avec une communauté et un réseau social autour",
              ].map((item) => (
                <li key={item} style={{ fontSize: 14, color: "var(--fg-2)", lineHeight: 1.55 }}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Personas */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px 80px" }}>
        <Overline>Personas</Overline>
        <h2 style={{ fontFamily: "var(--font-display), ui-serif, Georgia, serif", fontSize: 32, fontWeight: 700, letterSpacing: "-0.02em", margin: "12px 0 8px", color: "var(--fg-1)" }}>
          Pour qui ?
        </h2>
        <p style={{ fontSize: 15, color: "var(--fg-3)", margin: "0 0 32px", maxWidth: 640 }}>
          Kioske s&apos;adresse à deux profils complémentaires : ceux qui veulent créer un objet éditorial qui leur ressemble, et ceux qui veulent le lire posément.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 20 }}>
          {personas.map((p) => (
            <article
              key={p.name}
              style={{
                background: "var(--bg-elevated)",
                border: "1px solid var(--border)",
                borderRadius: 16,
                padding: "28px 32px",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div style={{ fontSize: 11, fontWeight: 700, color: "var(--brand)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 14 }}>
                {p.side}
              </div>
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontWeight: 700, fontSize: 18, color: "var(--fg-1)", fontFamily: "var(--font-display), ui-serif, Georgia, serif", marginBottom: 4 }}>
                  {p.name}
                </div>
                <div style={{ fontSize: 13, color: "var(--fg-3)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  {p.archetype}
                </div>
              </div>
              <p style={{ fontSize: 15, fontStyle: "italic", color: "var(--fg-2)", lineHeight: 1.6, margin: "0 0 24px", borderLeft: "3px solid var(--brand)", paddingLeft: 16 }}>
                «&nbsp;{p.quote}&nbsp;»
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: p.payoff ? 24 : 0 }}>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "var(--fg-3)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10 }}>
                    Usages types
                  </div>
                  <ul style={{ margin: 0, padding: "0 0 0 16px", display: "flex", flexDirection: "column", gap: 5 }}>
                    {p.usages.map((u) => (
                      <li key={u} style={{ fontSize: 13, color: "var(--fg-2)", lineHeight: 1.45 }}>{u}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "var(--fg-3)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10 }}>
                    Références comportementales
                  </div>
                  <ul style={{ margin: 0, padding: "0 0 0 16px", display: "flex", flexDirection: "column", gap: 5 }}>
                    {p.refs.map((r) => (
                      <li key={r} style={{ fontSize: 13, color: "var(--fg-2)", lineHeight: 1.45 }}>{r}</li>
                    ))}
                  </ul>
                </div>
              </div>
              {p.payoff && (
                <div
                  style={{
                    marginTop: "auto",
                    background: "color-mix(in oklab, var(--brand) 6%, transparent)",
                    border: "1px solid color-mix(in oklab, var(--brand) 20%, transparent)",
                    borderRadius: 12,
                    padding: "14px 16px",
                  }}
                >
                  <div style={{ fontSize: 11, fontWeight: 700, color: "var(--brand)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 6 }}>
                    Ce que Kioske lui donne
                  </div>
                  <p style={{ fontSize: 13.5, color: "var(--fg-1)", lineHeight: 1.55, margin: 0 }}>
                    {p.payoff}
                  </p>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* 6. Ce que j'ai produit */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px 80px" }}>
        <Overline>Ce que j&apos;ai produit</Overline>
        <h2 style={{ fontFamily: "var(--font-display), ui-serif, Georgia, serif", fontSize: 32, fontWeight: 700, letterSpacing: "-0.02em", margin: "12px 0 8px", color: "var(--fg-1)" }}>
          Du problème au produit spécifié.
        </h2>
        <p style={{ fontSize: 15, color: "var(--fg-3)", margin: "0 0 36px", maxWidth: 560 }}>
          Kioske est en pré-développement. Voici ce que j&apos;ai construit avant d&apos;écrire la première ligne de code.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          {deliverables.map((d) => (
            <div
              key={d.number}
              style={{
                background: "var(--bg-elevated)",
                border: "1px solid var(--border)",
                borderRadius: 16,
                padding: "28px 28px 24px",
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              <div style={{ fontSize: 12, fontWeight: 700, color: "var(--brand)", letterSpacing: "0.08em" }}>
                {d.number}
              </div>
              <div style={{ fontFamily: "var(--font-display), ui-serif, Georgia, serif", fontWeight: 700, fontSize: 17, color: "var(--fg-1)", lineHeight: 1.3 }}>
                {d.title}
              </div>
              <p style={{ fontSize: 14, color: "var(--fg-2)", lineHeight: 1.65, margin: 0 }}>
                {d.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Décisions produit */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px 80px" }}>
        <Overline>Décisions produit clés</Overline>
        <h2 style={{ fontFamily: "var(--font-display), ui-serif, Georgia, serif", fontSize: 32, fontWeight: 700, letterSpacing: "-0.02em", margin: "12px 0 8px", color: "var(--fg-1)" }}>
          Ce qu&apos;on a choisi, et pourquoi.
        </h2>
        <p style={{ fontSize: 15, color: "var(--fg-3)", margin: "0 0 40px", maxWidth: 560 }}>
          Les décisions qui définissent le produit ne sont pas toujours visibles. Voici celles qui ont compté.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {decisions.map((d, i) => (
            <div
              key={i}
              style={{
                background: "var(--bg-elevated)",
                border: "1px solid var(--border)",
                borderRadius: 16,
                padding: "28px 32px",
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 32,
              }}
            >
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "var(--brand)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>
                  Décision
                </div>
                <p style={{ fontSize: 15, fontWeight: 600, color: "var(--fg-1)", fontFamily: "var(--font-display), ui-serif, Georgia, serif", margin: 0, lineHeight: 1.45 }}>
                  {d.decision}
                </p>
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "var(--fg-3)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>
                  Pourquoi
                </div>
                <p style={{ fontSize: 14, color: "var(--fg-2)", margin: 0, lineHeight: 1.6 }}>
                  {d.pourquoi}
                </p>
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "var(--fg-3)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>
                  Écarté
                </div>
                <p style={{ fontSize: 14, color: "var(--fg-2)", margin: 0, lineHeight: 1.6 }}>
                  {d.ecarte}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. MoSCoW */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px 80px" }}>
        <Overline>Priorisation features</Overline>
        <h2 style={{ fontFamily: "var(--font-display), ui-serif, Georgia, serif", fontSize: 32, fontWeight: 700, letterSpacing: "-0.02em", margin: "12px 0 8px", color: "var(--fg-1)" }}>
          MoSCoW, ce qui entre dans le MVP.
        </h2>
        <p style={{ fontSize: 15, color: "var(--fg-3)", margin: "0 0 24px", maxWidth: 640 }}>
          La logique du MVP est dictée par la stratégie de lancement en deux phases : amorcer le kiosque en Solo Mode, puis activer la couche sociale. Seul ce qui sert ce double objectif entre dans le périmètre initial.
        </p>
        <div style={{ marginBottom: 36 }}>
          <PrioritizationDrawer />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          {[
            { label: "Must have", color: "#FF6F61", items: moscow.must },
            { label: "Should have", color: "#F9A94B", items: moscow.should },
            { label: "Could have", color: "#5CA4D0", items: moscow.could },
            { label: "Won't have", color: "var(--fg-3)", items: moscow.wont },
          ].map(({ label, color, items }) => (
            <div
              key={label}
              style={{
                background: "var(--bg-elevated)",
                border: "1px solid var(--border)",
                borderRadius: 14,
                padding: "22px 24px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: color, flexShrink: 0 }} />
                <span style={{ fontWeight: 700, fontSize: 13, color: "var(--fg-1)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  {label}
                </span>
              </div>
              <ul style={{ margin: 0, padding: "0 0 0 16px", display: "flex", flexDirection: "column", gap: 6 }}>
                {items.map((item) => (
                  <li key={item} style={{ fontSize: 14, color: "var(--fg-2)", lineHeight: 1.45 }}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 9. Métriques */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px 80px" }}>
        <Overline>Métriques de succès</Overline>
        <h2 style={{ fontFamily: "var(--font-display), ui-serif, Georgia, serif", fontSize: 32, fontWeight: 700, letterSpacing: "-0.02em", margin: "12px 0 8px", color: "var(--fg-1)" }}>
          Ce que je mesurerais.
        </h2>
        <p style={{ fontSize: 15, color: "var(--fg-3)", margin: "0 0 32px", maxWidth: 600 }}>
          Kioske est en pré-développement. Ces métriques sont celles que j&apos;ai choisies de suivre dès le lancement - formulées honnêtement dans le contexte réel du projet.
        </p>
        <div style={{ border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "var(--bg-elevated)", borderBottom: "1px solid var(--border)" }}>
                {["Axe", "Métrique", "Définition", "Pourquoi ça compte"].map((h) => (
                  <th
                    key={h}
                    style={{
                      textAlign: "left",
                      padding: "14px 20px",
                      fontSize: 12,
                      fontWeight: 700,
                      color: "var(--fg-3)",
                      textTransform: "uppercase",
                      letterSpacing: "0.07em",
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {metrics.map((m, i) => (
                <tr
                  key={m.metric}
                  style={{
                    borderBottom: i < metrics.length - 1 ? "1px solid var(--border)" : undefined,
                    background: m.axe === "North Star" ? "color-mix(in oklab, var(--brand) 6%, transparent)" : undefined,
                  }}
                >
                  <td style={{ padding: "14px 20px", fontSize: 13, fontWeight: m.axe === "North Star" ? 700 : 500, color: m.axe === "North Star" ? "var(--brand)" : "var(--fg-2)", whiteSpace: "nowrap" }}>
                    {m.axe}
                  </td>
                  <td style={{ padding: "14px 20px", fontSize: 14, fontWeight: 600, color: "var(--fg-1)" }}>
                    {m.metric}
                  </td>
                  <td style={{ padding: "14px 20px", fontSize: 13, color: "var(--fg-2)", lineHeight: 1.45 }}>
                    {m.definition}
                  </td>
                  <td style={{ padding: "14px 20px", fontSize: 13, color: "var(--fg-2)", lineHeight: 1.45 }}>
                    {m.why}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 10. Stack technique */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px 80px" }}>
        <div style={{ maxWidth: 720 }}>
          <Overline>Stack technique</Overline>
          <h2 style={{ fontFamily: "var(--font-display), ui-serif, Georgia, serif", fontSize: 32, fontWeight: 700, letterSpacing: "-0.02em", margin: "12px 0 8px", color: "var(--fg-1)" }}>
            Définie avant le premier commit.
          </h2>
          <p style={{ fontSize: 15, color: "var(--fg-3)", margin: "0 0 28px" }}>
            Chaque choix est argumenté dans l&apos;architecture : monolithe modulaire, isolation stricte éditeur/lecteur, Zod comme source de vérité unique.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {stack.map((tech) => (
              <Tag key={tech} tone="outline">{tech}</Tag>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Liens */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px 80px" }}>
        <div
          style={{
            background: "var(--bg-elevated)",
            border: "1px solid var(--border)",
            borderRadius: 20,
            padding: "40px 48px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 32,
            flexWrap: "wrap",
          }}
        >
          <div>
            <div style={{ fontFamily: "var(--font-display), ui-serif, Georgia, serif", fontSize: 22, fontWeight: 700, color: "var(--fg-1)", marginBottom: 6 }}>
              Vous avez une question sur le projet ?
            </div>
            <p style={{ fontSize: 15, color: "var(--fg-2)", margin: 0 }}>
              Je suis disponible pour en discuter, par email ou sur LinkedIn.
            </p>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Button href="/contact" icon="arrowRight">Me contacter</Button>
            <Button variant="secondary" href="https://github.com" icon="arrowUpRight">GitHub du projet</Button>
          </div>
        </div>
      </section>

    </div>
  );
}
