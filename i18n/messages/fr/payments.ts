export default {
  metaTitle: 'Parcours de paiement unifié — Étude de cas',
  metaDescription:
    'Ma contribution au développement frontend du parcours de paiement unifié de Rumble.',
  statusTitle: 'État du paiement',
  statusCopy:
    'J’ai créé des composants réutilisables qui indiquent si le paiement est en cours, a abouti ou a échoué.',
  methodsTitle: 'Moyens de paiement',
  methodsCopy:
    'J’ai développé le sélecteur de moyen de paiement et les écrans permettant d’utiliser une carte enregistrée ou d’en saisir une nouvelle.',
  walletTitle: 'Portefeuilles numériques',
  walletCopy:
    'J’ai travaillé sur l’acheminement des paiements Apple Pay et Google Pay via la passerelle de paiement.',
  integrationTitle: 'Intégration',
  integrationCopy:
    'J’ai assemblé les composants dans une interface commune et accompagné l’équipe qualité pendant les tests d’intégration.',
  category: 'Expérience professionnelle · Développement frontend',
  lead: 'Réunir les différentes étapes du paiement dans un parcours cohérent.',
  companyLabel: 'Entreprise',
  roleLabel: 'Rôle',
  role: 'Développement frontend du produit',
  focusLabel: 'Domaines',
  focus: 'React · TypeScript · Paiements',
  challenge: 'Le défi',
  challengeTitle: 'Un seul parcours de paiement, de nombreux éléments à coordonner.',
  problem:
    'Le paiement réunit le choix de l’offre, les informations de facturation, les moyens de paiement nouveaux ou enregistrés et les portefeuilles numériques. Quels que soient l’état de la transaction et les réponses des services intégrés, la personne qui paie doit pouvoir se fier à l’interface.',
  contributions: 'Mes contributions',
  contributionsTitle: 'Construire les composants du parcours de paiement.',
  lessons: 'Ce que j’ai appris',
  lessonsTitle:
    'La fiabilité du paiement repose sur une gestion précise des états et une collaboration étroite.',
  summary:
    'Chaque composant doit s’intégrer aux autres selon des règles précises. Il faut rendre visibles les chargements et les erreurs, réutiliser les solutions éprouvées et travailler avec l’équipe qualité. Cette étude décrit mes contributions sans présumer que toutes les intégrations prévues ont été mises en production.',
} satisfies typeof import('../en/payments').default;
