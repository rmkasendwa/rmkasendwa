export default {
  metaTitle: 'Sonavra — Egenhostad transkribering',
  metaDescription:
    'En teknisk fallstudie av Sonavra, en självupptagen ljud transkription arbetsyta med varaktig bakgrund jobb och privat lagring.',
  pipelineTitle: 'Äger transkriptionsledningen',
  pipelineCopy:
    'Produkten är utformad för att köra taligenkänning utan att beroende på en tredje part transkription API. Detta ger operatörerna mer kontroll över hantering och distribution av data.',
  durableTitle: 'Behandla bearbetning som hållbart arbete',
  durableCopy:
    'Uppladdningar och transkription är separata operationer. Bestående jobbtillstånd, försök att bete sig och återstarta återhämtningen är centrala för arkitekturen snarare än en eftertänksamhet.',
  privateTitle: 'Behåll filer privata',
  privateCopy:
    'Ljud hör hemma i privat S3-kompatibel objektlagring. Försignerad uppladdning och kontrollerade hämtningsflöden håller stora filer utanför vanlig hantering av applikationsförfrågningar.',
  hostingTitle: 'Gör självupptagna praktiska',
  hostingCopy:
    'Lokal utveckling och förpackning av behållare ingår i produkten. Målet är att göra hela stacken reproducerbar och enkel att fungera.',
  category: 'Oberoende produkt · Öppen källa',
  lead: 'En självupptagen transkription arbetsyta utformad kring integritet, motståndskraftig bearbetning och kontroll över infrastrukturen.',
  roleLabel: 'Roll',
  role: 'Produktteknik · Arkitektur · Genomförande',
  stackLabel: 'Stack',
  statusLabel: 'Status',
  status: 'Aktiv utveckling',
  challenge: 'Utmaningen',
  challengeTitle: 'Transkription bör inte kräva att arbetsflödet överlämnas.',
  problem:
    'Att ladda upp ljud är den enkla delen. En tillförlitlig transkription produkt måste hantera långvarig bearbetning, fel, privat lagring, högtalare-medveten utgång, och den operativa verkligheten att köra allt på din egen infrastruktur.',
  decisions: 'Tekniska beslut',
  decisionsTitle: 'Designad för de svåra delarna.',
  outcome: 'Vad detta visar',
  outcomeTitle: 'Produkttänkande, från gränssnitt till infrastruktur.',
  summary:
    'Sonavra samlar användarupplevelse, API-design, datamodellering, asynkron bearbetning, objektlagring, lokalt verktyg och distribution. Det är ett projekt som utvecklas, inte ett påstående om produktionsskala eller kommersiell tillämpning.',
} satisfies typeof import('../en/sonavra').default;
