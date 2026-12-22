export default {
  metaTitle: 'Sammanhållet betalningsflöde — Fallstudie',
  metaDescription:
    'Mitt bidrag till frontendutvecklingen av ett enhetligt betalningsflöde hos Rumble.',
  statusTitle: 'Betalningsstatus',
  statusCopy:
    'Jag utvecklade återanvändbara komponenter som visar om en betalning pågår, har slutförts eller har misslyckats.',
  methodsTitle: 'Betalsätt',
  methodsCopy:
    'Jag utvecklade gränssnittet för att välja betalsätt, använda sparade kort och ange nya kortuppgifter.',
  walletTitle: 'Digitala plånböcker',
  walletCopy:
    'Jag arbetade med att styra betalningar från Apple Pay och Google Pay genom betalningsgatewayen.',
  integrationTitle: 'Integration',
  integrationCopy:
    'Jag samlade komponenterna i ett gemensamt gränssnitt och hjälpte testteamet med integrationstesterna.',
  category: 'Yrkesprojekt · Frontendutveckling',
  lead: 'Från separata betalningssteg till ett sammanhängande flöde.',
  companyLabel: 'Företag',
  roleLabel: 'Roll',
  role: 'Frontendutveckling av produkten',
  focusLabel: 'Fokus',
  focus: 'React · TypeScript · Betalningar',
  challenge: 'Utmaningen',
  challengeTitle: 'Ett betalningsflöde med många beroenden.',
  problem:
    'Abonnemang, faktureringsuppgifter, sparade och nya betalsätt samt digitala plånböcker ska fungera tillsammans. Oavsett betalningens status och svaren från anslutna tjänster ska den som betalar uppleva ett enhetligt och tillförlitligt flöde.',
  contributions: 'Mina bidrag',
  contributionsTitle: 'Komponenterna bakom betalningsflödet.',
  lessons: 'Mina lärdomar',
  lessonsTitle: 'Betalningar kräver noggrann hantering av tillstånd och nära samarbete.',
  summary:
    'Ett bra betalningsgränssnitt kräver tydliga överenskommelser om hur systemen samverkar, begripliga laddnings- och felmeddelanden, återanvändbara mönster och nära samarbete med testteamet. Fallstudien beskriver mina bidrag utan att förutsätta att alla planerade integrationer togs i drift.',
} satisfies typeof import('../en/payments').default;
