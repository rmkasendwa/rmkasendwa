export default {
  metaTitle: 'Sonavra — Egenhostad transkribering',
  metaDescription:
    'Så utvecklade jag Sonavra för ljudtranskribering i egen drift med privat lagring och bakgrundsjobb som kan återupptas.',
  pipelineTitle: 'Behåll kontrollen över transkriberingen',
  pipelineCopy:
    'Taligenkänningen fungerar utan ett externt API för transkribering. Den som driver systemet styr hur data hanteras och hur tjänsten driftsätts.',
  durableTitle: 'Återuppta avbrutna jobb',
  durableCopy:
    'Uppladdning och transkribering är separata steg. Redan från början utformade jag systemet för att spara jobbstatus, göra nya försök vid fel och återuppta arbetet efter en omstart.',
  privateTitle: 'Skydda filerna',
  privateCopy:
    'Ljudfilerna finns i ett privat S3-kompatibelt objektlager. Försignerade länkar för uppladdning och kontrollerad åtkomst vid hämtning gör att stora filer kan gå förbi applikationsservern.',
  hostingTitle: 'Förenkla egen drift',
  hostingCopy:
    'Den lokala utvecklingsmiljön och paketeringen i containrar ingår i produkten. Målet är att hela miljön ska vara enkel att återskapa och driva.',
  category: 'Eget projekt · Öppen källkod',
  lead: 'En miljö för transkribering i egen drift med fokus på integritet, robust bearbetning och kontroll över infrastrukturen.',
  roleLabel: 'Roll',
  role: 'Produktutveckling · Arkitektur · Genomförande',
  stackLabel: 'Teknik',
  statusLabel: 'Status',
  status: 'Under utveckling',
  challenge: 'Utmaningen',
  challengeTitle: 'Transkribera ljud utan att förlora kontrollen över arbetsflödet.',
  problem:
    'Att ladda upp ljud är den enkla delen. En tillförlitlig tjänst måste också hantera långa körningar och avbrott, skydda filerna, skilja mellan talare och fungera i daglig drift på egen infrastruktur.',
  decisions: 'Tekniska vägval',
  decisionsTitle: 'Ta höjd för svåra fall redan från början.',
  outcome: 'Vad projektet visar',
  outcomeTitle: 'Produktutveckling från gränssnitt till infrastruktur.',
  summary:
    'Sonavra förenar användarupplevelse, API-design, datamodellering, asynkron bearbetning, objektlagring, lokala verktyg och driftsättning. Projektet är under utveckling och visar ännu inte hur tjänsten fungerar i stor skala eller vilken kommersiell spridning den har.',
} satisfies typeof import('../en/sonavra').default;
