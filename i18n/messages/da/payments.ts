export default {
  metaTitle: 'Samlet betalingsforløb — Teknisk gennemgang',
  metaDescription: 'Mit bidrag til frontendudviklingen af et samlet betalingsforløb hos Rumble.',
  statusTitle: 'Betalingsstatus',
  statusCopy:
    'Jeg udviklede genbrugelige komponenter, der viser, om en betaling er i gang, gennemført eller mislykket.',
  methodsTitle: 'Betalingsmetoder',
  methodsCopy:
    'Jeg udviklede brugerfladen til valg af betalingsmetode og til brug af gemte eller nye betalingskort.',
  walletTitle: 'Digitale tegnebøger',
  walletCopy:
    'Jeg arbejdede med at sende betalinger fra Apple Pay og Google Pay gennem betalingsgatewayen.',
  integrationTitle: 'Integration',
  integrationCopy:
    'Jeg samlede komponenterne i én betalingsformular og hjalp testteamet med integrationstesten.',
  category: 'Erhvervserfaring · Frontendudvikling',
  lead: 'Fra adskilte betalingstrin til ét sammenhængende forløb.',
  companyLabel: 'Virksomhed',
  roleLabel: 'Rolle',
  role: 'Frontendudvikling af produktet',
  focusLabel: 'Fokus',
  focus: 'React · TypeScript · Betalinger',
  challenge: 'Udfordringen',
  challengeTitle: 'Ét betalingsforløb med mange afhængigheder.',
  problem:
    'Abonnementer, faktureringsoplysninger, nye og gemte betalingsmetoder og digitale tegnebøger skal fungere sammen. Uanset betalingsstatus og svar fra de tilknyttede tjenester skal den, der betaler, opleve et ensartet og pålideligt forløb.',
  contributions: 'Mine bidrag',
  contributionsTitle: 'Komponenterne bag betalingsforløbet.',
  lessons: 'Det lærte jeg',
  lessonsTitle: 'Betalinger kræver præcis håndtering af tilstande og tæt samarbejde.',
  summary:
    'En god betalingsløsning kræver klare aftaler om grænseflader, tydelige beskeder om ventetid og fejl, genbrugelige mønstre og tæt samarbejde med testteamet. Her beskriver jeg mit bidrag uden at tage stilling til, hvilke af de planlagte integrationer der blev sat i drift.',
} satisfies typeof import('../en/payments').default;
