export default {
  metaTitle: 'Sonavra — Transcription auto-hébergée',
  metaDescription:
    'Comment j’ai conçu Sonavra, un espace de transcription audio auto-hébergé avec stockage privé et reprise des tâches en arrière-plan.',
  pipelineTitle: 'Maîtriser la transcription',
  pipelineCopy:
    'Sonavra exécute la reconnaissance vocale sans recourir à une API de transcription externe. L’équipe qui l’héberge garde ainsi la maîtrise du déploiement et du traitement des données.',
  durableTitle: 'Reprendre après une interruption',
  durableCopy:
    'L’envoi du fichier et sa transcription sont deux opérations distinctes. Dès le départ, j’ai prévu de conserver l’état des tâches, de relancer les traitements en échec et de reprendre après un redémarrage.',
  privateTitle: 'Protéger les fichiers',
  privateCopy:
    'Les enregistrements restent dans un stockage objet privé compatible S3. Les URL présignées pour l’envoi et l’accès contrôlé en lecture évitent de faire transiter les gros fichiers par le serveur applicatif.',
  hostingTitle: 'Simplifier l’auto-hébergement',
  hostingCopy:
    'Le développement local et la mise en conteneurs font partie du produit. L’objectif est de pouvoir reproduire tout l’environnement et l’exploiter facilement.',
  category: 'Projet indépendant · Open source',
  lead: 'Un espace de transcription à héberger soi-même, conçu pour protéger les données, résister aux interruptions et garder la maîtrise de l’infrastructure.',
  roleLabel: 'Rôle',
  role: 'Développement produit · Architecture · Réalisation',
  stackLabel: 'Technologies',
  statusLabel: 'État',
  status: 'En cours de développement',
  challenge: 'Le défi',
  challengeTitle: 'Transcrire un enregistrement tout en gardant la main sur chaque étape.',
  problem:
    'L’envoi du fichier est la partie facile. Il faut aussi gérer les traitements longs, les pannes, la confidentialité du stockage et l’identification des intervenants, tout en exploitant le système sur sa propre infrastructure.',
  decisions: 'Choix techniques',
  decisionsTitle: 'Anticiper les difficultés dès la conception.',
  outcome: 'Ce que montre le projet',
  outcomeTitle: 'Penser le produit de l’interface à l’infrastructure.',
  summary:
    'Sonavra réunit conception de l’expérience utilisateur, API, modélisation des données, traitements asynchrones, stockage objet, outils locaux et déploiement. Le projet évolue encore. Il ne permet pas de tirer de conclusions sur son adoption commerciale ou sa capacité à fonctionner à grande échelle.',
} satisfies typeof import('../en/sonavra').default;
