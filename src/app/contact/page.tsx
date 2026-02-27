import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kontakt - BildTools',
  description: 'Kontaktieren Sie das BildTools Team. Wir freuen uns auf Ihre Fragen und Ihr Feedback.',
};

export const dynamic = 'force-static';

export default function ContactPage() {
  return (
    <div className="container py-12">
      <div className="max-w-3xl mx-auto space-y-8">
        <h1 className="text-3xl md:text-4xl font-bold">Kontakt</h1>
        
        <div className="prose prose-lg max-w-none dark:prose-invert">
          <p>
            Wir freuen uns, von Ihnen zu hören! Ob Sie Fragen haben, Feedback geben möchten 
            oder einfach nur Hallo sagen wollen – zögern Sie nicht, uns zu kontaktieren.
          </p>

          <h2>E-Mail</h2>
          <p>
            Die einfachste Möglichkeit, uns zu erreichen, ist per E-Mail:
          </p>
          <p className="text-lg">
            <a href="mailto:ramzanbabar3211@gmail.com" className="text-primary font-medium">
              ramzanbabar3211@gmail.com
            </a>
          </p>

          <h2>Was Sie uns mitteilen können</h2>
          <ul>
            <li><strong>Fragen:</strong> Haben Sie Fragen zur Nutzung unserer Werkzeuge?</li>
            <li><strong>Feedback:</strong> Was gefällt Ihnen? Was können wir verbessern?</li>
            <li><strong>Fehlerberichte:</strong> Haben Sie einen Fehler entdeckt?</li>
            <li><strong>Feature-Wünsche:</strong> Fehlt Ihnen ein bestimmtes Werkzeug?</li>
            <li><strong>Zusammenarbeit:</strong> Interesse an einer Kooperation?</li>
          </ul>

          <h2>Antwortzeit</h2>
          <p>
            Wir bemühen uns, alle Anfragen innerhalb von 24-48 Stunden zu beantworten. 
            Bei hoher Nachfrage kann es manchmal etwas länger dauern. Wir bitten um Ihr Verständnis.
          </p>

          <h2>Social Media</h2>
          <p>
            Folgen Sie uns für Updates und Neuigkeiten über neue Werkzeuge und Funktionen.
          </p>

          <h2>Vielen Dank!</h2>
          <p>
            Vielen Dank für Ihr Interesse an BildTools. Ihr Feedback hilft uns, 
            die Plattform ständig zu verbessern und noch bessere Werkzeuge für Sie bereitzustellen.
          </p>
        </div>
      </div>
    </div>
  );
}
