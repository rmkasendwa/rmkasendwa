export default {
  metaTitle: 'Tekniske noter',
  metaDescription: 'Praktiske perspektiver for produktteknik, betalinger og asynkron behandling.',
  jobsIntro:
    'I Sonavra, uploade lyd og behandling er det separate operationer. En anmodning bør ikke være åben, mens talegenkendelse kører. At insistere på jobstat gør fremskridt og fiasko synlig uafhængigt af den oprindelige anmodning.',
  jobsBody:
    'Designspørgsmålene er praktiske: hvordan kommer en arbejder sig efter en genstart, hvad sker der, når et job er genstartet, og hvordan kan en bruger skelne ventende arbejde fra en fejlslagen operation? Disse spørgsmål hører til i den oprindelige arkitektur, ikke kun i produktionshændelse anmeldelser.',
  checkoutIntro:
    'En samlet betalingsoplevelse samler planer, fakturering detaljer, kampagner, betalingsmetoder og betalingsstatus. Interfacet skal gøre disse relaterede stater forståelige uden at skjule kompleksiteten af de underliggende integrationer.',
  checkoutBody:
    'Genbrugelige komponenter er værdifulde, når de bevarer et klart ansvar. Udvælgelse, validering og tilbagemelding af betalingsmetoder bør have klare grænser, så ændringer i en del af kassen ikke påvirker de andre unødigt.',
  workflowIntro:
    'Fornuftig automatisering er nyttig, når teams har tilbagevendende processer, der varierer i deres detaljer. Udfordringen er at repræsentere disse forskelle uden at skabe en abstraktion, der er harder at opretholde end den oprindelige arbejdsgang.',
  workflowBody:
    'Klar konfiguration, observerbar udførelse og forståelige fejltilstande er nyttige designmål. Start med den virkelige driftsproces og lad gentagne behov retfærdiggøre yderligere fleksibilitet.',
  intro: 'Praktiske perspektiver fra de produkter og systemer, jeg arbejder på.',
} satisfies typeof import('../en/articles').default;
