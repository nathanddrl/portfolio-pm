# CLAUDE.md - Portfolio PM de Nathan

## Contexte

Portfolio personnel de Nathan, en transition vers le Product Management après 3 ans de développement full stack en startups. Cible : recruteurs PM. Le site doit être sobre, direct, personnel - pas corporate.

Stack : Next.js (App Router), Tailwind CSS, déployé sur Vercel.

---

## Architecture des pages

```
/           Home
/kioske     Case study Kioske (page principale)
/about      À propos
/contact    Contact
```

Pas de blog. Pas de page projets liste. 4 pages, c'est tout.

---

## Page : Home (`/`)

**Hero**
- Nom + titre : "Nathan - Product Manager"
- Phrase de positionnement courte (1-2 lignes) : ancienne identité dev, nouvelle posture PM, Kioske comme preuve concrète
- CTA principal → `/kioske` ("Voir le case study")
- CTA secondaire → `/contact` ("Me contacter")

**Aperçu Kioske**
- 1 card projet : titre, tagline, badge "Case study", CTA → `/kioske`
- Placeholder visuel

**Stack technique**
- Liste sobre : React, Next.js, Node.js, TypeScript, PostgreSQL, Git
- 1 ligne de contexte : "3 ans de full stack en startup - ça change la façon dont je pense les specs et parle aux devs."
- Lien GitHub externe

---

## Page : Case study Kioske (`/kioske`)

Page centrale du site. Construite en sections scrollables.

**1. Header**
- Titre : "Kioske - Repenser le contenu social à l'ère de l'éphémère"
- Tagline : une phrase sur le problème résolu
- Métadonnées : Rôle `Product Owner / Developer` · Statut `En cours` · Période
- Visuel hero pleine largeur (placeholder mockup)

**2. Le problème**
- 150-200 mots
- Contexte marché + problème utilisateur précis + pourquoi maintenant
- Ton direct, zéro jargon

**3. Personas**
- 2 cards : "Le créateur lifestyle" + "Le lecteur curieux"
- Chaque card : nom fictif, citation courte, besoins, frustrations. 5-6 lignes max.

**4. La solution**
- 3-4 phrases de description produit
- Placeholders mockups : éditeur desktop + vue mobile
- Slot vidéo démo prévu, contenu à venir

**5. Décisions produit clés**
- 3-4 blocs structurés :
  ```
  Décision : [titre]
  Pourquoi : [raisonnement]
  Écarté   : [alternative rejetée + pourquoi]
  ```
- Donner de l'espace à cette section - c'est la plus différenciante

**6. Priorisation features**
- Tableau MoSCoW : Must / Should / Could / Won't
- 2-3 lignes sur la logique MVP en intro

**7. Métriques de succès**
- Tableau : métrique + définition + why it matters
- Axes : Acquisition, Activation, Rétention, Engagement, North Star
- Formulé honnêtement : "ce que je mesurerais" - le produit est en cours de build

**8. Ce que j'ai appris**
- 2-3 points de recul, prose courte, ton personnel

**9. Liens**
- GitHub du projet + lien produit (placeholders si pas encore publics)

---

## Page : À propos (`/about`)

- Placeholder photo
- 1 paragraphe intro : parcours, ce qui a mené vers le PM
- Timeline courte : formation → 3 ans alternance full stack startups → transition PM + Kioske
- 3 points "ce que j'apporte" - formulés sans platitudes, ancrés dans le réel
- Centres d'intérêt courts : voyages, basket, gaming
- Lien de téléchargement CV PDF (placeholder)

---

## Page : Contact (`/contact`)

- Email affiché en clair
- Lien LinkedIn + GitHub
- Formulaire simple optionnel : nom + email + message
- Page minimaliste

---

## Règles de développement

- App Router Next.js uniquement - pas de `pages/`
- Tailwind pour le style - pas de CSS modules sauf exception justifiée
- Composants dans `/components`, pages dans `/app`
- Pas de librairie UI externe (shadcn, MUI, etc.) - tout custom
- Contenu extrait dans `/content` (JSON ou TS) - rien en dur dans les pages
- Responsive mobile first
- Pas d'animations complexes - sobriété avant tout
- Les placeholders visuels doivent être des zones clairement identifiées et faciles à remplacer

---

## Ton et style

Direct, sobre, légèrement personnel. Pas corporate. Pas de jargon PM forcé. Chaque mot sur le site doit avoir une raison d'être là.
