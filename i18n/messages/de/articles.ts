export default {
  metaTitle: 'Technische Anmerkungen',
  metaDescription:
    'Praktische Perspektiven auf Produktentwicklung, Zahlungen und asynchrone Verarbeitung.',
  jobsIntro:
    'In Sonavra sind das Hochladen von Audio und die Verarbeitung separate Operationen. Eine Anfrage sollte nicht offen bleiben müssen, während die Spracherkennung läuft. Der anhaltende Arbeitszustand macht Fortschritt und Misserfolg unabhängig von der ursprünglichen Anforderung sichtbar.',
  jobsBody:
    'Die Designfragen sind praktisch: Wie erholt sich ein Arbeiter nach einem Neustart, was passiert, wenn ein Job nachprobiert wird und wie kann ein Benutzer ausstehende Arbeiten von einem gescheiterten Betrieb unterscheiden? Diese Fragen gehören nicht nur in der ursprünglichen Architektur, sondern auch in der Produktionsrückschau.',
  checkoutIntro:
    'Eine einheitliche Zahlungserfahrung vereint Pläne, Rechnungsdetails, Promotionen, Zahlungsmethoden und Zahlungsstatus. Die Schnittstelle muss diese verwandten Staaten verständlich machen, ohne die Komplexität der zugrunde liegenden Integrationen zu verbergen.',
  checkoutBody:
    'Wiederverwendbare Komponenten sind wertvoll, wenn sie klare Verantwortungen bewahren. Auswahl der Zahlungsmethoden, Validierung und Status-Feedback sollten explizite Grenzen haben, damit Änderungen an einem Teil der Kasse nicht unnötig die anderen beeinflussen.',
  workflowIntro:
    'Konfigurierbare Automatisierung ist nützlich, wenn Teams wiederkehrende Prozesse haben, die in ihren Details variieren. Die Herausforderung besteht darin, diese Unterschiede darzustellen, ohne eine Abstraktion zu schaffen, die schwieriger zu pflegen ist als der ursprüngliche Workflow.',
  workflowBody:
    'Klare Konfiguration, beobachtbare Ausführung und verständliche Ausfallzustände sind nützliche Designziele. Beginnen Sie mit dem realen operativen Prozess und lassen Sie wiederholte Bedürfnisse zusätzliche Flexibilität rechtfertigen.',
  intro: 'Praktische Perspektiven aus den Produkten und Systemen, an denen ich arbeite.',
} satisfies typeof import('../en/articles').default;
