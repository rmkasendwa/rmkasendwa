export default {
  metaTitle: 'Sonavra — Selvhostet transskription',
  metaDescription:
    'Sådan udviklede jeg Sonavra til transskription af lyd på egen infrastruktur med privat lager og baggrundsopgaver, der kan genoptages.',
  pipelineTitle: 'Bevar kontrollen over transskriptionen',
  pipelineCopy:
    'Talegenkendelsen kører uden en ekstern transskriptions-API. Det giver den driftsansvarlige kontrol over databehandling og udrulning.',
  durableTitle: 'Genoptag afbrudte opgaver',
  durableCopy:
    'Upload og transskription foregår hver for sig. Fra starten har arkitekturen gjort det muligt at gemme opgavernes status, prøve igen ved fejl og fortsætte efter en genstart.',
  privateTitle: 'Beskyt filerne',
  privateCopy:
    'Lydfilerne ligger i et privat, S3-kompatibelt objektlager. Forhåndssignerede links til upload og kontrolleret adgang til download gør, at store filer kan gå uden om applikationsserveren.',
  hostingTitle: 'Gør det nemt at stå for driften',
  hostingCopy:
    'Det lokale udviklingsmiljø og pakningen i containere er en del af produktet. Målet er, at hele miljøet er let at genskabe og drive.',
  category: 'Eget projekt · Open source',
  lead: 'Et værktøj til transskription på egen infrastruktur med fokus på privatliv, robust behandling og kontrol over driften.',
  roleLabel: 'Rolle',
  role: 'Produktudvikling · Arkitektur · Implementering',
  stackLabel: 'Teknologier',
  statusLabel: 'Status',
  status: 'Under udvikling',
  challenge: 'Udfordringen',
  challengeTitle: 'Bevar kontrollen over arbejdsgangen, når du transskriberer lyd.',
  problem:
    'Det er let at uploade lyd. En pålidelig løsning skal også håndtere langvarige opgaver og fejl, beskytte filerne, skelne mellem talere og fungere i daglig drift på egen infrastruktur.',
  decisions: 'Tekniske valg',
  decisionsTitle: 'Tag højde for de svære tilfælde fra starten.',
  outcome: 'Hvad projektet viser',
  outcomeTitle: 'Produktudvikling fra brugerflade til infrastruktur.',
  summary:
    'Sonavra samler brugeroplevelse, API-design, datamodellering, asynkron behandling, objektlagring, lokale værktøjer og udrulning. Projektet er stadig under udvikling og dokumenterer hverken drift i stor skala eller kommerciel udbredelse.',
} satisfies typeof import('../en/sonavra').default;
