export const prioritizationMeta = {
  version: "v1.0 — Mai 2026",
  framework: "RICE",
  featuresAnalyzed: 29,
  clusters: 7,
  inCount: 21,
  laterCount: 6,
};

export const prioritizationIntro =
  "Pourquoi ces features dans le MVP, et pas d'autres ? Chaque choix a été scoré sur le framework RICE (Reach × Impact × Confidence / Effort), aligné sur l'assumption map du projet. L'objectif : rendre les trade-offs visibles et défendables.";

export const topScores = [
  {
    feature: "Social Layer booléen",
    score: "24.0",
    note: "La feature la mieux scorée. Un seul champ en base, impact existentiel sur la stratégie Solo Mode → Big Bang Social.",
  },
  {
    feature: "État \"kiosque vide\"",
    score: "20.0",
    note: "Effort minimal, impact fort sur la première impression d'un utilisateur qui n'a encore suivi personne.",
  },
  {
    feature: "Auth (email + OAuth)",
    score: "15.0",
    note: "Fondation non négociable. Score élevé, effort maîtrisé.",
  },
  {
    feature: "Sauvegarde auto + gestion conflits",
    score: "10.0",
    note: "Confidence 100% — exigence d'éditeur moderne, pas d'hypothèse à valider.",
  },
];

export const laterFeatures = [
  {
    feature: "Style Personnel",
    trigger: "Quand les créateurs ont publié 3+ magazines et expriment un besoin de cohérence stylistique.",
  },
  {
    feature: "Versioning léger (éditeur)",
    trigger: "Dès que les créateurs publient et modifient régulièrement (>10 modifications post-publication / mois).",
  },
  {
    feature: "Système post-its",
    trigger: "Après le Big Bang Social — quand il y a assez de lecteurs pour générer des interactions.",
  },
  {
    feature: "La Pile (lecture différée)",
    trigger: "Dès que le kiosque contient >50 magazines.",
  },
  {
    feature: "Tap-to-expand",
    trigger: "Si les retours lecteurs signalent une friction sur la lisibilité mobile.",
  },
  {
    feature: "Versioning lecteur",
    trigger: "Dépend de la livraison du versioning éditeur.",
  },
];

export const tradeOffs = [
  {
    title: "Richesse de l'interaction lecteur sacrifiée",
    body: "Post-its, tap-to-expand et La Pile sont écartés du MVP. La valeur de Kioske au lancement est dans la création, pas dans la consommation sociale.",
  },
  {
    title: "Sécurité auteur pendant les modifications",
    body: "Sans versioning, modifier un magazine publié le dépublie temporairement. Cas rare en Solo Mode, acceptable si clairement communiqué dans l'UI.",
  },
];

export const acknowledgedRisks = [
  {
    code: "S4",
    label: "4 blocs suffisants pour les besoins créatifs",
    status: "Non validé",
    rationale: "Pas d'alternative raisonnable — on ne peut pas construire un éditeur sans définir un périmètre. Choix cohérent avec Kinfolk et Readymag, à valider avec les Créateurs Fondateurs.",
  },
  {
    code: "M4",
    label: "Créateurs Fondateurs comme levier d'acquisition",
    status: "Non validé",
    rationale: "Toute la stratégie de lancement repose dessus, sans plan B documenté. Identifiée comme la lacune la plus sérieuse du dossier PM actuel — à adresser via la phase de recherche utilisateur en cours.",
  },
  {
    code: "S3",
    label: "Split desktop/mobile compris et accepté par les utilisateurs",
    status: "Non validé",
    rationale: "C'est précisément pour ça que l'onboarding desktop et la preview mobile in-éditeur sont IN — ce sont les meilleurs endroits pour tester cette hypothèse en conditions réelles.",
  },
];

export const nonNegotiables = [
  {
    title: "Architecture i18n",
    body: "Zéro texte en dur dans le code dès le MVP. Coût initial modeste, coût de migration post-MVP prohibitif.",
  },
  {
    title: "Modération & signalement",
    body: "Ouvrir une plateforme sociale sans outil de signalement serait une faute légale et éthique, indépendamment du score RICE.",
  },
  {
    title: "Preview mobile dans l'éditeur",
    body: "Score moyen (3.2) mais c'est l'outil principal pour tester l'hypothèse S3 en conditions réelles.",
  },
];
