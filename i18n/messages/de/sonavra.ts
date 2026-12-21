export default {
  metaTitle: 'Sonavra — Selbst gehostete Transkription',
  metaDescription:
    'Eine technische Fallstudie von Sonavra, einem selbst gehosteten Audio-Transkriptions-Workspace mit langlebigen Hintergrundjobs und privatem Speicher.',
  pipelineTitle: 'Eigene Transkriptionspipeline',
  pipelineCopy:
    'Das Produkt ist entwickelt, um Spracherkennung ohne abhängig von einer Drittanbieter-Transkription API laufen. Dadurch wird den Betreibern mehr Kontrolle über die Datenverarbeitung und -bereitstellung gegeben.',
  durableTitle: 'Verarbeitung als langlebige Arbeit behandeln',
  durableCopy:
    'Uploads und Transkription sind separate Operationen. Verwüstete Jobzustände, retry Verhalten und restart Recovery sind für die Architektur und nicht ein Nachdenken zentral.',
  privateTitle: 'Dateien privat halten',
  privateCopy:
    'Audio gehört in private S3-kompatible Objekt-Speicherung. Vorgezeichnete Upload- und kontrollierte Retrieval-Flows halten große Dateien aus der normalen Bearbeitung von Anwendungsanfragen heraus.',
  hostingTitle: 'Selbstbewirtung praktisch machen',
  hostingCopy:
    'Lokale Entwicklung und Containerverpackungen sind Teil des Produkts. Ziel ist es, den vollen Stapel reproduzierbar und einfach zu bedienen.',
  category: 'Unabhängiges Produkt · Open Source',
  lead: 'Ein selbst gehosteter Transkriptions-Workspace, der sich um die Privatsphäre, die robuste Verarbeitung und die Kontrolle über die Infrastruktur dreht.',
  roleLabel: 'Rolle',
  role: 'Produktentwicklung · Architektur · Umsetzung',
  stackLabel: 'Stapel',
  statusLabel: 'Status',
  status: 'Aktive Entwicklung',
  challenge: 'Die Herausforderung',
  challengeTitle: 'Die Transkription sollte keine Aufgabe der Kontrolle des Workflows erfordern.',
  problem:
    'Audio hochzuladen ist der einfache Teil. Ein zuverlässiges Transkriptionsprodukt muss mit der Langzeitverarbeitung, Ausfällen, privatem Speicher, Lautsprecher-Bewusst-Ausgaben und der operativen Realität des Laufens alles auf Ihrer eigenen Infrastruktur umgehen.',
  decisions: 'Technische Entscheidungen',
  decisionsTitle: 'Entwickelt für die schwierigen Teile.',
  outcome: 'Was dies zeigt',
  outcomeTitle: 'Produktdenken, von der Schnittstelle zur Infrastruktur.',
  summary:
    'Sonavra vereint User Experience, API-Design, Datenmodellierung, eine synchrone Verarbeitung, Objektspeicherung, lokales Tooling und Bereitstellung. Es handelt sich um ein sich entwickelndes Ingenieurprojekt, nicht um einen Anspruch auf Produktionsmaßstab oder kommerzielle Annahme.',
} satisfies typeof import('../en/sonavra').default;
