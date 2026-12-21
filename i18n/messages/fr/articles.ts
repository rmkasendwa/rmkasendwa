export default {
  metaTitle: 'Notes techniques',
  metaDescription:
    "Perspectives pratiques en matière d'ingénierie de produits, de paiements et de transformation asynchron.",
  jobsIntro:
    "Dans Sonavra, le téléchargement et le traitement audio sont des opérations distinctes. Une demande ne devrait pas avoir à rester ouverte pendant que la reconnaissance de la parole tourne. L'état d'emploi permanent rend visible les progrès et les échecs indépendamment de la demande initiale.",
  jobsBody:
    "Les questions de conception sont pratiques : comment un travailleur récupère-t-il après un redémarrage, ce qui se passe quand un travail est réétudié et comment un utilisateur peut-il distinguer le travail en attente d'une opération ratée? Ces questions font partie de l'architecture initiale, pas seulement dans les analyses d'incidents de production.",
  checkoutIntro:
    "Une expérience de paiement unifiée rassemble les plans, les détails de facturation, les promotions, les méthodes de paiement et l'état de paiement. L'interface doit rendre ces états liés compréhensibles sans cacher la complexité des intégrations sous-jacentes.",
  checkoutBody:
    "Les éléments réutilisables sont précieux lorsqu'ils préservent des responsabilités claires. La sélection des méthodes de paiement, la validation et la rétroaction sur l'état doivent avoir des limites explicites afin que les changements apportés à une partie du contrôle n'affectent pas inutilement les autres.",
  workflowIntro:
    "L'automatisation configurable est utile lorsque les équipes ont des processus récurrents qui varient dans leurs détails. Le défi consiste à représenter ces différences sans créer une abstraction plus difficile à maintenir que le flux de travail initial.",
  workflowBody:
    'Une configuration claire, une exécution observable et des états de défaillance compréhensibles sont des objectifs de conception utiles. Commencez par le processus opérationnel réel et laissez les besoins répétés justifier une flexibilité supplémentaire.',
  intro: 'Perspectives pratiques tirées des produits et des systèmes sur lesquels je travaille.',
} satisfies typeof import('../en/articles').default;
