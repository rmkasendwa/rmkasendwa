export default {
  metaTitle: 'Sonavra — Transcription auto-hébergée',
  metaDescription:
    "Une étude de cas d'ingénierie de Sonavra, un espace de travail auto-organisé de transcription audio avec des emplois de fond durables et de stockage privé.",
  pipelineTitle: 'Posséder le pipeline de transcription',
  pipelineCopy:
    "Le produit est conçu pour exécuter la reconnaissance vocale sans dépendre d'une API de transcription tierce. Cela donne aux opérateurs un meilleur contrôle sur la manipulation et le déploiement des données.",
  durableTitle: 'Traiter la transformation comme un travail durable',
  durableCopy:
    "Les chargements et la transcription sont des opérations distinctes. Les états de travail, les comportements de réessayer et la récupération de redémarrage sont au cœur de l'architecture plutôt que d'une réflexion.",
  privateTitle: 'Gardez les fichiers privés',
  privateCopy:
    "Audio appartient au stockage privé d'objets compatibles S3. Les flux de téléchargement et de récupération contrôlés présignés permettent de ne pas traiter les grands fichiers des demandes d'application ordinaires.",
  hostingTitle: "Rendre pratique l'auto-hébergement",
  hostingCopy:
    "Le développement local et l'emballage des contenants font partie du produit. L'objectif est de rendre la pile complète reproductible et simple à utiliser.",
  category: 'Produit indépendant · Open source',
  lead: "Un espace de travail auto-organisé de transcription conçu autour de la vie privée, le traitement résilient et le contrôle de l'infrastructure.",
  roleLabel: 'Rôle',
  role: 'Ingénierie des produits · Architecture · Mise en œuvre',
  stackLabel: 'Pioche',
  statusLabel: 'État',
  status: 'Développement actif',
  challenge: 'Le défi',
  challengeTitle:
    'La transcription ne devrait pas exiger le contrôle de la reddition du flux de travail.',
  problem:
    "Télécharger l'audio est la partie facile. Un produit fiable de transcription doit gérer le traitement à long terme, les échecs, le stockage privé, la sortie de haut-parleur-connaisseur, et la réalité opérationnelle de tout exécuter sur votre propre infrastructure.",
  decisions: 'Décisions techniques',
  decisionsTitle: 'Conçu pour les pièces difficiles.',
  outcome: 'Ce que cela démontre',
  outcomeTitle: "La pensée produit, de l'interface à l'infrastructure.",
  summary:
    "Sonavra rassemble l'expérience utilisateur, la conception d'API, la modélisation de données, le traitement asynchronous, le stockage d'objets, l'outillage local et le déploiement. Il s'agit d'un projet d'ingénierie en évolution, et non d'une revendication d'échelle de production ou d'adoption commerciale.",
} satisfies typeof import('../en/sonavra').default;
