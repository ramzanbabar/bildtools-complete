import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Haftungsausschluss - BildTools',
  description: 'Haftungsausschluss und rechtliche Hinweise für BildTools.',
};

export const dynamic = 'force-static';

export default function DisclaimerPage() {
  return (
    <div className="container py-12">
      <div className="max-w-3xl mx-auto space-y-8">
        <h1 className="text-3xl md:text-4xl font-bold">Haftungsausschluss</h1>
        
        <div className="prose prose-lg max-w-none dark:prose-invert">
          <h2>1. Haftung für Inhalte</h2>
          <p>
            Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten 
            nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als 
            Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde 
            Informationen zu überwachen oder nach Umständen zu forschen, die auf eine 
            rechtswidrige Tätigkeit hinweisen.
          </p>
          <p>
            Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den 
            allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist 
            jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. 
            Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte 
            umgehend entfernen.
          </p>

          <h2>2. Haftung für Links</h2>
          <p>
            Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir 
            keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine 
            Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige 
            Anbieter oder Betreiber der Seiten verantwortlich.
          </p>

          <h2>3. Nutzung der Werkzeuge</h2>
          <p>
            Die auf BildTools bereitgestellten Werkzeuge werden "wie besehen" ohne jegliche 
            Garantie bereitgestellt. Wir übernehmen keine Haftung für:
          </p>
          <ul>
            <li>Datenverluste bei der Nutzung unserer Werkzeuge</li>
            <li>Qualitätsverluste bei der Bildbearbeitung</li>
            <li>Verfügbarkeit der Dienstleistungen</li>
            <li>Schäden, die durch die Nutzung der Werkzeuge entstehen</li>
          </ul>
          <p>
            Die Nutzung unserer Werkzeuge erfolgt auf eigene Verantwortung. Wir empfehlen, 
            wichtige Daten vor der Bearbeitung zu sichern.
          </p>

          <h2>4. Urheberrecht</h2>
          <p>
            Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten 
            unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, 
            Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes 
            bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
          </p>

          <h2>5. Markenrecht</h2>
          <p>
            Alle innerhalb des Internetangebotes genannten und ggf. durch Dritte geschützten 
            Marken- und Warenzeichen unterliegen uneingeschränkt den Bestimmungen des jeweils 
            gültigen Kennzeichenrechts und den Besitzrechten der jeweiligen eingetragenen Eigentümer.
          </p>

          <h2>6. Kontaktaufnahme</h2>
          <p>
            Bei rechtlichen Fragen erreichen Sie uns unter:
          </p>
          <p>
            E-Mail: <a href="mailto:ramzanbabar3211@gmail.com">ramzanbabar3211@gmail.com</a>
          </p>
        </div>
      </div>
    </div>
  );
}
