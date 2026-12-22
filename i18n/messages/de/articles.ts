export default {
  metaTitle: 'Technische Notizen',
  metaDescription:
    'Erfahrungen aus der Produktentwicklung, der Zahlungsabwicklung und der asynchronen Verarbeitung.',
  jobsIntro:
    'Bei Sonavra sind das Hochladen und die Verarbeitung einer Audiodatei getrennt. Die Anfrage kann enden, während die Spracherkennung noch läuft. Der gespeicherte Auftragsstatus zeigt Fortschritt, Fehler und Abschluss unabhängig vom ausführenden Prozess an.',
  jobsBody:
    'Wie setzt ein Worker seine Arbeit nach einem Neustart fort? Was passiert bei einem erneuten Versuch? Woran erkennen Nutzer, ob ein Auftrag wartet oder fehlgeschlagen ist? Diese Fragen gehören in den ersten Entwurf, lange vor dem ersten Vorfall im Betrieb.',
  checkoutIntro:
    'Im Bezahlvorgang kommen Tarife, Rechnungsdaten, gespeicherte und neue Zahlungsmittel, Eingabeprüfung und Statusmeldungen zusammen. Trotz komplexer Schnittstellen soll sich die Bedienung durchgehend einheitlich anfühlen.',
  checkoutBody:
    'Wiederverwendbare Komponenten helfen besonders, wenn ihre Aufgaben klar abgegrenzt sind. Die Auswahl des Zahlungsmittels, die Prüfung der Eingaben und die Statusanzeige sollten sich unabhängig voneinander ändern lassen.',
  workflowIntro:
    'Wiederkehrende Abläufe unterscheiden sich oft nur im Detail. Dann lohnt sich eine konfigurierbare Automatisierung. Die Kunst besteht darin, die Unterschiede abzubilden, ohne die Lösung komplizierter zu machen als den ursprünglichen Ablauf.',
  workflowBody:
    'Ich gehe vom tatsächlichen Arbeitsablauf aus. Die Konfiguration muss verständlich sein, die Ausführung nachvollziehbar und die Fehlerursache erkennbar. Erst wenn sich Anforderungen wiederholen, lohnt sich eine Abstraktion.',
  intro: 'Erfahrungen aus der Arbeit an meinen Produkten und Systemen.',
} satisfies typeof import('../en/articles').default;
