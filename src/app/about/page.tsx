import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Über uns - BildTools',
  description: 'Erfahren Sie mehr über BildTools und unsere Mission, kostenlose Bildwerkzeuge für jedermann bereitzustellen.',
};

export const dynamic = 'force-static';

export default function AboutPage() {
  return (
    <div className="container py-12">
      <div className="max-w-3xl mx-auto space-y-8">
        <h1 className="text-3xl md:text-4xl font-bold">Über uns</h1>
        
        <div className="prose prose-lg max-w-none dark:prose-invert">
          <p>
            Willkommen bei BildTools – Ihrer kostenlosen Online-Plattform für professionelle 
            Bildbearbeitung direkt im Browser. Wir haben es uns zur Aufgabe gemacht, leistungsstarke 
            Bildwerkzeuge für jedermann zugänglich zu machen.
          </p>

          <h2>Unsere Mission</h2>
          <p>
            In der heutigen digitalen Welt ist die Bearbeitung von Bildern ein alltäglicher Bedarf. 
            Viele Menschen benötigen Bildwerkzeuge, möchten aber keine teure Software kaufen oder 
            komplexe Anwendungen installieren. Genau hier setzt BildTools an.
          </p>
          <p>
            Wir bieten über 40 verschiedene Bildwerkzeuge, die direkt im Browser funktionieren – 
            kostenlos, ohne Registrierung und ohne Installation. Von Bildkonvertierung über 
            Komprimierung bis hin zu fortgeschrittener Bearbeitung: Bei uns finden Sie alles, 
            was Sie brauchen.
          </p>

          <h2>Was uns auszeichnet</h2>
          <ul>
            <li>
              <strong>Privatsphäre:</strong> Alle Bildverarbeitung erfolgt lokal in Ihrem Browser. 
              Ihre Bilder werden niemals auf unsere Server hochgeladen oder dort gespeichert.
            </li>
            <li>
              <strong>Kostenlos:</strong> Alle Werkzeuge sind und bleiben kostenlos. Keine versteckten 
              Kosten, keine Premium-Versionen.
            </li>
            <li>
              <strong>Einfachheit:</strong> Intuitive Benutzeroberfläche, die keine technischen 
              Vorkenntnisse erfordert.
            </li>
            <li>
              <strong>Geschwindigkeit:</strong> Browser-basierte Verarbeitung für maximale Performance.
            </li>
            <li>
              <strong>Vielfalt:</strong> Über 40 Werkzeuge für jeden Bildbearbeitungsbedarf.
            </li>
          </ul>

          <h2>Unser Team</h2>
          <p>
            BildTools wird von einem engagierten Team entwickelt, das sich für die 
            Demokratisierung von Bildbearbeitungs-Tools einsetzt. Wir glauben, dass jeder 
            Zugang zu professionellen Werkzeugen haben sollte – unabhängig vom Budget oder 
            technischen Kenntnissen.
          </p>

          <h2>Kontakt</h2>
          <p>
            Haben Sie Fragen, Anregungen oder Feedback? Wir freuen uns von Ihnen zu hören! 
            Kontaktieren Sie uns unter:{' '}
            <a href="mailto:ramzanbabar3211@gmail.com">ramzanbabar3211@gmail.com</a>
          </p>

          <h2>Danke!</h2>
          <p>
            Vielen Dank, dass Sie BildTools nutzen. Wir hoffen, dass unsere Werkzeuge Ihnen 
            bei Ihren täglichen Bildbearbeitungs-Aufgaben helfen. Ihr Feedback hilft uns, 
            die Plattform ständig zu verbessern.
          </p>
        </div>
      </div>
    </div>
  );
}
