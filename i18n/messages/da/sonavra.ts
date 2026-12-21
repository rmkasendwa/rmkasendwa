export default {
  metaTitle: 'Sonavra — Selvhostet transskription',
  metaDescription:
    'En ingeniør-case-undersøgelse af Sonavra, en selvværd audio transskription arbejdsområde med holdbar baggrund job og privat opbevaring.',
  pipelineTitle: 'Ej transskriptionsledningen',
  pipelineCopy:
    'Produktet er designet til at køre talegenkendelse uden at afhænge af en tredjeparts transskription API. Det giver operatørerne mere kontrol over datahåndtering og -anvendelse.',
  durableTitle: 'Behandle behandling som slidstærkt arbejde',
  durableCopy:
    'Uploads og transskription er separate operationer. Persiled job stater, retry behavior, og genstart opsving er centrale for arkitekturen snarere end en eftertanke.',
  privateTitle: 'Hold filer private',
  privateCopy:
    'Audio hører til i privat S3-kompatibelt objekt opbevaring. Forudsigneret upload og kontrollerede hentningsstrømme holder store filer ude af normal applikationsanmodning håndtering.',
  hostingTitle: 'Gør selvværd praktisk',
  hostingCopy:
    'Lokal udvikling og emballage er en del af produktet. Målet er at gøre den fulde stack reproducerbar og ligetil at betjene.',
  category: 'Uafhængigt produkt · Open source',
  lead: 'En selv-hostet transskription arbejdsområde designet omkring privatlivets fred, robust behandling, og kontrol over infrastrukturen.',
  roleLabel: 'Rolle',
  role: 'Produktteknik · Arkitektur · Gennemførelse',
  stackLabel: 'Stack',
  statusLabel: 'Status',
  status: 'Aktiv udvikling',
  challenge: 'Udfordringen',
  challengeTitle: 'Trancription bør ikke kræve overgivelse kontrol over arbejdsgangen.',
  problem:
    'Uploader lyd er den nemme del. Et pålideligt transskriptionsprodukt skal håndtere langløbende behandling, fejl, privat opbevaring, højttalerbevidst output og den operationelle virkelighed med at køre alt på din egen infrastruktur.',
  decisions: 'Tekniske beslutninger',
  decisionsTitle: 'Designet til de vanskelige dele.',
  outcome: 'Hvad dette viser',
  outcomeTitle: 'Produkt tænkning, fra grænseflade til infrastruktur.',
  summary:
    'Sonavra samler brugeroplevelse, API-design, datamodellering, asynkron behandling, objektlagring, lokal værktøjshåndtering og implementering. Det er et udviklingsprojekt, ikke en påstand om produktionsskala eller kommerciel vedtagelse.',
} satisfies typeof import('../en/sonavra').default;
