export default {
  metaTitle: 'Tekniska anmärkningar',
  metaDescription:
    'Praktiska perspektiv på produktutveckling, betalningar och asynkron bearbetning.',
  jobsIntro:
    'I Sonavra, ladda upp ljud och bearbetning det är separata operationer. En begäran bör inte behöva vara öppen medan taligenkänning körs. En varaktig arbetsstat gör framsteg och misslyckanden synliga oberoende av den ursprungliga begäran.',
  jobsBody:
    'Designfrågorna är praktiska: hur återhämtar sig en arbetare efter en omstart, vad händer när ett jobb återställs och hur kan en användare skilja väntande arbete från en misslyckad operation? Dessa frågor hör hemma i den ursprungliga arkitekturen, inte bara i översyner av produktionsincidenter.',
  checkoutIntro:
    'En enhetlig betalningsupplevelse samlar planer, faktureringsuppgifter, kampanjer, betalningsmetoder och betalningsstatus. Gränssnittet måste göra dessa relaterade stater begripliga utan att dölja komplexiteten i de underliggande integrationerna.',
  checkoutBody:
    'Återanvändbara komponenter är värdefulla när de bevarar ett tydligt ansvar. Val av betalningsmetod, validering och återkoppling av status bör ha tydliga gränser så att ändringar i en del av kassan inte i onödan påverkar de andra.',
  workflowIntro:
    'Konfigurativ automation är användbar när team har återkommande processer som varierar i deras detaljer. Utmaningen är att representera dessa skillnader utan att skapa en abstraktion som är svårare att underhålla än det ursprungliga arbetsflödet.',
  workflowBody:
    'Tydlig konfiguration, observerbar körning och förståeliga feltillstånd är användbara designmål. Börja med den verkliga operativa processen och låt upprepade behov motivera ytterligare flexibilitet.',
  intro: 'Praktiska perspektiv hämtade från de produkter och system jag arbetar med.',
} satisfies typeof import('../en/articles').default;
