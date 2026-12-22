export default {
  metaTitle: 'Sonavra — Selbst gehostete Transkription',
  metaDescription:
    'Wie Sonavra als selbst gehostete Lösung für Audiotranskription mit privatem Speicher und wiederaufnehmbaren Hintergrundaufträgen entstand.',
  pipelineTitle: 'Die Transkription selbst betreiben',
  pipelineCopy:
    'Die Spracherkennung läuft ohne externe Transkriptions-API. So behalten Betreiber die Kontrolle über Datenverarbeitung und Bereitstellung.',
  durableTitle: 'Aufträge nach Unterbrechungen fortsetzen',
  durableCopy:
    'Upload und Transkription laufen getrennt. Die Architektur sieht von Anfang an vor, den Auftragsstatus zu speichern, fehlgeschlagene Schritte zu wiederholen und nach einem Neustart weiterzuarbeiten.',
  privateTitle: 'Dateien schützen',
  privateCopy:
    'Die Audiodateien liegen in einem privaten S3-kompatiblen Objektspeicher. Signierte Upload-URLs und kontrollierte Abrufe halten große Dateien aus der regulären Anfrageverarbeitung der Anwendung heraus.',
  hostingTitle: 'Den Eigenbetrieb vereinfachen',
  hostingCopy:
    'Die lokale Entwicklungsumgebung und die Container gehören zum Produkt. Ziel ist es, das gesamte System reproduzierbar einzurichten und einfach zu betreiben.',
  category: 'Eigenes Projekt · Open Source',
  lead: 'Eine selbst gehostete Arbeitsumgebung für Transkriptionen mit privater Datenhaltung, ausfallsicherer Verarbeitung und Kontrolle über die eigene Infrastruktur.',
  roleLabel: 'Aufgabe',
  role: 'Produktentwicklung · Architektur · Umsetzung',
  stackLabel: 'Technologien',
  statusLabel: 'Stand',
  status: 'In Entwicklung',
  challenge: 'Die Herausforderung',
  challengeTitle: 'Bei der Transkription die Kontrolle über den Ablauf behalten.',
  problem:
    'Audio hochzuladen ist einfach. Eine zuverlässige Lösung muss lange Verarbeitungsvorgänge und Ausfälle bewältigen, Dateien schützen, Sprecher unterscheiden und sich auf der eigenen Infrastruktur betreiben lassen.',
  decisions: 'Technische Entscheidungen',
  decisionsTitle: 'Schwierige Fälle von Anfang an berücksichtigen.',
  outcome: 'Was das Projekt zeigt',
  outcomeTitle: 'Produktentwicklung von der Oberfläche bis zur Infrastruktur.',
  summary:
    'Sonavra verbindet Bedienkonzept, API-Entwurf, Datenmodellierung, asynchrone Verarbeitung, Objektspeicher, lokale Werkzeuge und Bereitstellung. Das Projekt ist noch in Entwicklung. Aussagen über den Einsatz im großen Maßstab oder die kommerzielle Verbreitung lassen sich daraus nicht ableiten.',
} satisfies typeof import('../en/sonavra').default;
