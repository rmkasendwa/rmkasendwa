export default {
  metaTitle: 'Tekniske noter',
  metaDescription: 'Erfaringer med produktudvikling, betalinger og asynkron behandling.',
  jobsIntro:
    'I Sonavra er upload og behandling af lyd to separate opgaver. Forespørgslen kan afsluttes, mens talegenkendelsen stadig kører. Når vi gemmer opgavens status, kan vi følge med i forløbet og se, om opgaven er gennemført eller fejlet, uafhængigt af den proces, der udfører den.',
  jobsBody:
    'Hvordan fortsætter en baggrundsproces efter en genstart? Hvad sker der, når en opgave forsøges igen? Hvordan kan brugeren se forskel på en opgave, der venter, og en, der er fejlet? Det skal vi tage stilling til allerede under designet, før der opstår problemer i drift.',
  checkoutIntro:
    'I ét betalingsforløb skal brugeren kunne vælge abonnement, angive faktureringsoplysninger og bruge nye eller gemte betalingsmetoder. Validering og statusbeskeder skal hænge sammen på tværs af komplekse integrationer.',
  checkoutBody:
    'Genbrugelige komponenter fungerer bedst med en klar ansvarsfordeling. Vi skal kunne ændre valg af betalingsmetode, validering af felter og visning af status uafhængigt af hinanden.',
  workflowIntro:
    'Når et team gentager en arbejdsgang med små variationer, er det nyttigt at kunne konfigurere automatiseringen. Udfordringen er at beskrive forskellene uden at gøre løsningen mere kompliceret end den oprindelige arbejdsgang.',
  workflowBody:
    'Jeg tager udgangspunkt i den faktiske arbejdsgang. Konfigurationen skal være tydelig, det skal være muligt at følge forløbet, og fejl skal være lette at forstå. Først når et behov går igen, giver det mening at generalisere løsningen.',
  intro: 'Erfaringer fra de produkter og systemer, jeg arbejder med.',
} satisfies typeof import('../en/articles').default;
