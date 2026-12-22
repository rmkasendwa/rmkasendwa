export default {
  metaTitle: 'Notes techniques',
  metaDescription:
    'Retours d’expérience sur le développement de produits, les paiements et le traitement asynchrone.',
  jobsIntro:
    'Dans Sonavra, l’envoi et le traitement d’un fichier audio sont deux opérations distinctes. La requête peut se terminer avant la fin de la reconnaissance vocale. En enregistrant l’état de chaque tâche, on peut suivre sa progression, son échec ou sa fin, même après une interruption du processus.',
  jobsBody:
    'Comment un processus de traitement reprend-il après un redémarrage ? Que se passe-t-il en cas de nouvelle tentative ? Comment distinguer une tâche en attente d’une tâche en échec ? Ces questions se posent dès la conception, bien avant le premier incident en production.',
  checkoutIntro:
    'Un même parcours de paiement réunit les offres, les coordonnées de facturation, les moyens de paiement enregistrés ou nouveaux, la validation et le suivi du paiement. La difficulté est de préserver la cohérence de l’ensemble malgré la complexité des intégrations.',
  checkoutBody:
    'Les composants réutilisables sont surtout utiles quand chacun a un rôle précis. Il faut pouvoir faire évoluer séparément le choix du moyen de paiement, la validation des données et l’affichage du résultat.',
  workflowIntro:
    'Quand une équipe répète un processus avec quelques variantes, il est utile de pouvoir en configurer l’automatisation. Le défi est de décrire ces différences sans créer un modèle plus difficile à gérer que le processus lui-même.',
  workflowBody:
    'Je pars du travail réel de l’équipe. La configuration doit être lisible, l’exécution observable et les échecs faciles à comprendre. Je ne généralise une solution que lorsque le même besoin se présente plusieurs fois.',
  intro: 'Ce que m’apprennent les produits et les systèmes sur lesquels je travaille.',
} satisfies typeof import('../en/articles').default;
