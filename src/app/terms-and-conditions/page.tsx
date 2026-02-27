import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Allgemeine Geschäftsbedingungen - BildTools',
  description: 'AGB und Nutzungsbedingungen für BildTools.',
};

export const dynamic = 'force-static';

export default function TermsPage() {
  return (
    <div className="container py-12">
      <div className="max-w-3xl mx-auto space-y-8">
        <h1 className="text-3xl md:text-4xl font-bold">Allgemeine Geschäftsbedingungen</h1>
        
        <div className="prose prose-lg max-w-none dark:prose-invert">
          <p className="text-sm text-muted-foreground">
            Stand: Januar 2025
          </p>

          <h2>1. Geltungsbereich</h2>
          <p>
            Diese Allgemeinen Geschäftsbedingungen (AGB) regeln die Nutzung der kostenlosen 
            Online-Bildbearbeitungs-Dienste von BildTools. Durch die Nutzung unserer Website 
            stimmen Sie diesen Bedingungen zu.
          </p>

          <h2>2. Beschreibung des Dienstes</h2>
          <p>
            BildTools bietet kostenlose Online-Werkzeuge zur Bildbearbeitung an. Die Dienste 
            umfassen unter anderem:
          </p>
          <ul>
            <li>Bildkonvertierung zwischen verschiedenen Formaten</li>
            <li>Bildkomprimierung und -optimierung</li>
            <li>Bildbearbeitung (Größe ändern, Zuschneiden, Drehen, Spiegeln)</li>
            <li>SVG-Tools</li>
            <li>Bild-Utilities</li>
            <li>GIF-Erstellung</li>
          </ul>

          <h2>3. Nutzungsvoraussetzungen</h2>
          <p>
            <strong>Kosten:</strong> Die Nutzung von BildTools ist kostenlos. Es fallen keine 
            Gebühren für die Nutzung der Werkzeuge an.
          </p>
          <p>
            <strong>Registrierung:</strong> Für die Nutzung unserer Dienste ist keine Registrierung 
            erforderlich. Alle Werkzeuge können ohne Anmeldung genutzt werden.
          </p>

          <h2>4. Nutzungsrechte und -pflichten</h2>
          <p>
            <strong>Erlaubte Nutzung:</strong> Sie dürfen unsere Dienste für private und 
            geschäftliche Zwecke nutzen. Die bearbeiteten Bilder dürfen frei verwendet werden.
          </p>
          <p>
            <strong>Verbotene Nutzung:</strong> Es ist untersagt:
          </p>
          <ul>
            <li>Die Dienste für rechtswidrige Zwecke zu nutzen</li>
            <li>Die Dienste zu überlasten oder zu missbrauchen</li>
            <li>Die Dienste für die Verbreitung von Schadsoftware zu nutzen</li>
            <li>Urheberrechte Dritter zu verletzen</li>
          </ul>

          <h2>5. Datenschutz</h2>
          <p>
            Alle Bildbearbeitungen erfolgen lokal in Ihrem Browser. Ihre Bilder werden nicht 
            auf unsere Server übertragen. Weitere Informationen finden Sie in unserer 
            Datenschutzerklärung.
          </p>

          <h2>6. Haftung</h2>
          <p>
            <strong>Haftungsausschluss:</strong> Wir übernehmen keine Haftung für:
          </p>
          <ul>
            <li>Datenverluste bei der Nutzung unserer Werkzeuge</li>
            <li>Qualitätsverluste bei der Bildbearbeitung</li>
            <li>Die Verfügbarkeit der Dienstleistungen</li>
            <li>Indirekte oder Folgeschäden</li>
          </ul>
          <p>
            Die Nutzung erfolgt auf eigene Verantwortung. Wir empfehlen, wichtige Daten vor 
            der Bearbeitung zu sichern.
          </p>

          <h2>7. Verfügbarkeit</h2>
          <p>
            Wir bemühen uns, die Dienste möglichst unterbrechungsfrei zur Verfügung zu stellen. 
            Wartungsarbeiten, Störungen oder andere Gründe können jedoch zu vorübergehenden 
            Einschränkungen führen. Ein Anspruch auf ständige Verfügbarkeit besteht nicht.
          </p>

          <h2>8. Änderung der AGB</h2>
          <p>
            Wir behalten uns vor, diese AGB jederzeit zu ändern. Die aktuellen AGB sind auf 
            unserer Website einsehbar. Bei wesentlichen Änderungen werden wir Nutzer angemessen 
            informieren.
          </p>

          <h2>9. Anwendbares Recht</h2>
          <p>
            Es gilt das Recht der Bundesrepublik Deutschland. Für Verbraucher gilt diese 
            Rechtswahl nur insoweit, als nicht der gewährte Schutz durch zwingende Bestimmungen 
            des Rechts des Staates, in dem der Verbraucher seinen gewöhnlichen Aufenthalt hat, 
            entzogen wird.
          </p>

          <h2>10. Kontakt</h2>
          <p>
            Bei Fragen zu diesen AGB erreichen Sie uns unter:
          </p>
          <p>
            E-Mail: <a href="mailto:ramzanbabar3211@gmail.com">ramzanbabar3211@gmail.com</a>
          </p>
        </div>
      </div>
    </div>
  );
}
