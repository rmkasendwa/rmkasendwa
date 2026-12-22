export default {
  metaTitle: 'Tekniska anteckningar',
  metaDescription: 'Erfarenheter av produktutveckling, betalningar och asynkron bearbetning.',
  jobsIntro:
    'I Sonavra är uppladdning och bearbetning av ljud två separata steg. Anropet kan avslutas medan taligenkänningen pågår. Med sparad jobbstatus går det att följa förloppet och se om jobbet slutförts eller misslyckats, oberoende av processen som kör det.',
  jobsBody:
    'Hur återupptar en bakgrundsprocess arbetet efter en omstart? Vad händer när ett jobb körs på nytt? Hur ser användaren skillnad på ett väntande jobb och ett som misslyckats? Vi behöver besvara frågorna redan när vi utformar systemet, innan problem uppstår i drift.',
  checkoutIntro:
    'Ett sammanhängande betalningsflöde omfattar abonnemang, faktureringsuppgifter, sparade och nya betalsätt, validering och statusmeddelanden. Utmaningen är att göra flödet enhetligt trots komplexa integrationer.',
  checkoutBody:
    'Återanvändbara komponenter fungerar bäst när ansvaret är tydligt fördelat. Det ska gå att ändra valet av betalsätt, kontrollen av inmatade uppgifter och visningen av status var för sig.',
  workflowIntro:
    'När ett team upprepar ett arbetsflöde med små variationer är det värdefullt att kunna konfigurera automatiseringen. Utmaningen är att beskriva skillnaderna utan att göra lösningen mer komplicerad än det ursprungliga arbetsflödet.',
  workflowBody:
    'Jag utgår från hur arbetet faktiskt går till. Konfigurationen ska vara tydlig, det ska gå att följa körningen och fel ska vara lätta att förstå. Först när samma behov återkommer är det värt att generalisera lösningen.',
  intro: 'Lärdomar från de produkter och system jag arbetar med.',
} satisfies typeof import('../en/articles').default;
