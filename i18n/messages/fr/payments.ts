export default {
  metaTitle: 'Flux de paiement unifié — Étude de cas technique',
  metaDescription:
    "Les contributions d'ingénierie frontale à une expérience de paiement unifiée chez Rumble.",
  statusTitle: 'État du paiement',
  statusCopy:
    'UI réutilisable de paiement-statut construit pour le chargement, succès, et résultats de contrôle infructueux.',
  methodsTitle: 'Modes de paiement',
  methodsCopy:
    "Sélection de méthodes de paiement et détails de carte de détails d'expériences, y compris les flux de cartes enregistrés et nouveaux.",
  walletTitle: 'Intégration du portefeuille',
  walletCopy:
    "Travaillé sur Apple Pay et Google Pay routage dans l'intégration de passerelle de paiement.",
  integrationTitle: 'Intégration',
  integrationCopy:
    "Des expériences de niveau composant connecté dans un shell de caisse partagée et soutenu l'intégration QA.",
  category: 'Travail professionnel · Ingénierie frontale',
  lead: 'Apporter des interactions de paiement fragmentées dans une expérience de paiement cohérente.',
  companyLabel: 'Société',
  roleLabel: 'Rôle',
  role: 'Ingénierie des produits Frontend',
  focusLabel: 'Thème',
  focus: 'React · TypeScript · Paiements',
  challenge: 'Le défi',
  challengeTitle: 'Une expérience de paiement, plusieurs pièces mobiles.',
  problem:
    "Checkout rassemble les plans, les informations de facturation, les nouvelles méthodes de paiement et les nouvelles méthodes, portefeuilles, traitement de l'état, et états d'intégration. Le défi d'ingénierie est de rendre ces pièces cohérentes et fiables pour la personne qui paie.",
  contributions: 'Mes contributions',
  contributionsTitle: 'Construire les pièces qui font travailler la caisse.',
  lessons: "Ce que j'ai appris",
  lessonsTitle: "Les paiements exigent une gestion et une collaboration prudentes de l'État.",
  summary:
    "Les interfaces de paiement réussies dépendent de plus que le polissage des composants. Les contrats d'intégration, les états de chargement et d'erreur clairs, les modèles réutilisables et une coordination étroite avec l'AQ sont essentiels. Cette étude de cas décrit mes contributions d'ingénierie, et non une réclamation selon laquelle chaque intégration de paiement prévue expédiée.",
} satisfies typeof import('../en/payments').default;
