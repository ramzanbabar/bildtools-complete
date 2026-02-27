import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Datenschutzerklärung - BildTools',
  description: 'Datenschutzerklärung von BildTools. Erfahren Sie, wie wir Ihre Daten schützen.',
};

export const dynamic = 'force-static';

export default function PrivacyPolicyPage() {
  return (
    <div className="container py-12">
      <div className="max-w-3xl mx-auto space-y-8">
        <h1 className="text-3xl md:text-4xl font-bold">Datenschutzerklärung</h1>
        
        <div className="prose prose-lg max-w-none dark:prose-invert">
          <p className="text-sm text-muted-foreground">
            Stand: Januar 2025
          </p>

          <h2>1. Verantwortlicher</h2>
          <p>
            Verantwortlich für die Datenverarbeitung auf dieser Website ist:
          </p>
          <p>
            BildTools<br />
            E-Mail: ramzanbabar3211@gmail.com
          </p>

          <h2>2. Datenerfassung auf unserer Website</h2>
          <p>
            <strong>Browser-basierte Verarbeitung:</strong> Alle Bildbearbeitungs-Funktionen auf 
            BildTools erfolgen vollständig in Ihrem Browser (clientseitig). Ihre Bilder werden 
            NICHT auf unsere Server hochgeladen, gespeichert oder verarbeitet. Alle Daten bleiben 
            auf Ihrem lokalen Gerät.
          </p>

          <h3>2.1 Server-Log-Dateien</h3>
          <p>
            Unser Hosting-Provider erfasst automatisch Informationen und speichert diese in 
            Server-Log-Dateien, die Ihr Browser automatisch übermittelt:
          </p>
          <ul>
            <li>Browsertyp und -version</li>
            <li>verwendetes Betriebssystem</li>
            <li>Referrer URL</li>
            <li>Hostname des zugreifenden Rechners</li>
            <li>Uhrzeit der Serveranfrage</li>
            <li>IP-Adresse</li>
          </ul>

          <h3>2.2 Cookies</h3>
          <p>
            Unsere Website verwendet Cookies für:
          </p>
          <ul>
            <li>Präferenzen (Dark Mode)</li>
            <li>Technisch notwendige Funktionen</li>
          </ul>
          <p>
            Sie können Ihren Browser so einstellen, dass Sie über das Setzen von Cookies 
            informiert werden und Cookies nur im Einzelfall erlauben.
          </p>

          <h2>3. Ihre Rechte</h2>
          <p>
            Sie haben folgende Rechte bezüglich Ihrer bei uns gespeicherten personenbezogenen Daten:
          </p>
          <ul>
            <li>Recht auf Auskunft</li>
            <li>Recht auf Berichtigung</li>
            <li>Recht auf Löschung</li>
            <li>Recht auf Einschränkung der Verarbeitung</li>
            <li>Recht auf Datenübertragbarkeit</li>
            <li>Recht auf Widerspruch</li>
          </ul>

          <h2>4. Sicherheit</h2>
          <p>
            Wir verwenden technische und organisatorische Sicherheitsmaßnahmen, um Ihre Daten gegen 
            zufällige oder vorsätzliche Manipulation, Verlust, Zerstörung oder gegen den Zugriff 
            unberechtigter Personen zu schützen.
          </p>

          <h2>5. Drittanbieter</h2>
          <p>
            Unsere Website wird auf einem externen Hosting-Server gehostet. Der Hosting-Provider 
            verarbeitet alle Daten, die bei der Nutzung unserer Website erhoben werden, in unserem 
            Auftrag. Wir haben mit dem Anbieter einen Auftragsverarbeitungsvertrag abgeschlossen.
          </p>

          <h2>6. Änderung der Datenschutzerklärung</h2>
          <p>
            Wir behalten uns vor, diese Datenschutzerklärung zu ändern, um sie an geänderte 
            Rechtslagen oder bei Änderungen des Dienstes anzupassen.
          </p>

          <h2>7. Kontakt für Datenschutz</h2>
          <p>
            Bei Fragen zum Datenschutz erreichen Sie uns unter:
          </p>
          <p>
            E-Mail: <a href="mailto:ramzanbabar3211@gmail.com">ramzanbabar3211@gmail.com</a>
          </p>
        </div>
      </div>
    </div>
  );
}
