'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { tools, categories, getToolsByCategory } from '@/lib/tools';
import { Search, ArrowRight, Minimize2, RefreshCw, Edit, PenTool, Settings, Film } from 'lucide-react';

const categoryIcons: Record<string, React.ReactNode> = {
  'bild-konverter': <RefreshCw className="h-6 w-6" />,
  'bild-komprimieren': <Minimize2 className="h-6 w-6" />,
  'bild-bearbeiten': <Edit className="h-6 w-6" />,
  'svg-tools': <PenTool className="h-6 w-6" />,
  'bild-utilities': <Settings className="h-6 w-6" />,
  'gif-tools': <Film className="h-6 w-6" />,
};

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTools = useMemo(() => {
    if (!searchQuery.trim()) return tools;
    
    const query = searchQuery.toLowerCase();
    return tools.filter(tool => 
      tool.name.toLowerCase().includes(query) ||
      tool.description.toLowerCase().includes(query) ||
      tool.keywords.some(kw => kw.toLowerCase().includes(query))
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-pink-600/10 dark:from-blue-900/20 dark:via-purple-900/20 dark:to-pink-900/20 py-16 md:py-24">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Kostenlose Online Bildwerkzeuge
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Konvertieren, komprimieren und bearbeiten Sie Ihre Bilder direkt im Browser. 
              Schnell, sicher und ohne Registrierung.
            </p>

            {/* Search */}
            <div className="max-w-xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Werkzeug suchen..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-14 text-lg rounded-xl border-2"
              />
            </div>

            {/* Stats */}
            <div className="flex justify-center gap-8 text-sm text-muted-foreground">
              <span>{tools.length}+ Werkzeuge</span>
              <span>•</span>
              <span>100% Kostenlos</span>
              <span>•</span>
              <span>Keine Registrierung</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      {!searchQuery && (
        <section className="py-12 md:py-16">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
                Kategorien
              </h2>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                {categories.map((category) => {
                  const toolCount = getToolsByCategory(category.slug).length;
                  return (
                    <Link
                      key={category.slug}
                      href={`/category/${category.slug}`}
                      className="group p-6 border rounded-xl hover:shadow-lg transition-all hover:border-primary"
                    >
                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-lg bg-primary/10 text-primary">
                          {categoryIcons[category.slug]}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold group-hover:text-primary transition-colors">
                            {category.name}
                          </h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            {toolCount} Werkzeuge
                          </p>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Tools Grid */}
      <section className="py-12 md:py-16 bg-muted/30">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
              {searchQuery ? `Suchergebnisse (${filteredTools.length})` : 'Alle Werkzeuge'}
            </h2>

            {filteredTools.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">
                  Keine Werkzeuge gefunden. Versuchen Sie einen anderen Suchbegriff.
                </p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-4">
                {filteredTools.map((tool) => (
                  <Link
                    key={tool.slug}
                    href={`/tools/${tool.slug}`}
                    className="group p-5 border bg-card rounded-xl hover:shadow-md transition-all hover:border-primary"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-1">
                        <h3 className="font-semibold group-hover:text-primary transition-colors">
                          {tool.name}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                          {tool.shortDescription}
                        </p>
                      </div>
                      <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SEO Content */}
      <section className="py-12 md:py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-8">
                <div className="prose prose-sm max-w-none dark:prose-invert">
                  <h2>BildTools - Ihre kostenlose Online-Plattform für Bildbearbeitung</h2>
                  <p>
                    Willkommen bei BildTools, Ihrer One-Stop-Lösung für alle Online-Bildwerkzeuge. 
                    Unsere Plattform bietet über 40 verschiedene Werkzeuge zur Bildkonvertierung, 
                    Komprimierung und Bearbeitung – alles kostenlos und ohne Registrierung.
                  </p>

                  <h3>Warum BildTools wählen?</h3>
                  <p>
                    In der heutigen digitalen Welt ist die Bearbeitung von Bildern ein alltäglicher 
                    Bedarf. Ob Sie ein Webentwickler sind, der Bilder optimieren muss, ein Designer, 
                    der Formate konvertiert, oder ein normaler Nutzer, der einfach ein Bild verkleinern 
                    möchte – BildTools bietet die passenden Werkzeuge für jeden Anwendungsfall.
                  </p>
                  <p>
                    <strong>100% Browser-basiert:</strong> Alle unsere Werkzeuge funktionieren direkt 
                    in Ihrem Browser. Das bedeutet, Ihre Bilder werden nie auf externe Server hochgeladen. 
                    Ihre Privatsphäre steht bei uns an erster Stelle.
                  </p>
                  <p>
                    <strong>Keine Installation erforderlich:</strong> Vergessen Sie teure Software oder 
                    komplizierte Installationen. Öffnen Sie einfach unser Werkzeug in Ihrem Browser und 
                    legen Sie los.
                  </p>
                  <p>
                    <strong>Kostenlos für immer:</strong> Alle Werkzeuge auf BildTools sind und bleiben 
                    kostenlos. Keine versteckten Kosten, keine Registrierungspflicht.
                  </p>

                  <h3>Unsere Werkzeug-Kategorien</h3>
                  <p>
                    <strong>Bild Konverter:</strong> Konvertieren Sie zwischen allen gängigen Bildformaten 
                    wie PNG, JPG, WebP, SVG und mehr. Perfekt für Webentwickler und Designer, die Bilder 
                    für verschiedene Plattformen optimieren müssen.
                  </p>
                  <p>
                    <strong>Bild Komprimieren:</strong> Reduzieren Sie die Dateigröße Ihrer Bilder ohne 
                    sichtbaren Qualitätsverlust. Ideal für schnellere Ladezeiten und bessere SEO-Performance.
                  </p>
                  <p>
                    <strong>Bild Bearbeiten:</strong> Ändern Sie Größe, schneiden Sie zu, drehen und 
                    spiegeln Sie Ihre Bilder. Professionelle Bearbeitung direkt im Browser.
                  </p>
                  <p>
                    <strong>SVG Tools:</strong> Optimieren, komprimieren und konvertieren Sie 
                    Vektorgrafiken für Web und Print.
                  </p>
                  <p>
                    <strong>Bild Utilities:</strong> Extrahieren Sie Farben, zeigen Sie EXIF-Daten an 
                    und nutzen Sie praktische Zusatzfunktionen für Ihre Bildanalyse.
                  </p>
                  <p>
                    <strong>GIF Tools:</strong> Erstellen und konvertieren Sie animierte GIFs aus 
                    statischen Bildern.
                  </p>

                  <h3>So verwenden Sie BildTools</h3>
                  <p>
                    Die Bedienung unserer Werkzeuge ist denkbar einfach:
                  </p>
                  <ol>
                    <li>Wählen Sie das gewünschte Werkzeug aus unserer Sammlung</li>
                    <li>Laden Sie Ihr Bild per Drag & Drop oder Dateiauswahl hoch</li>
                    <li>Nehmen Sie bei Bedarf Einstellungen vor</li>
                    <li>Laden Sie das bearbeitete Bild herunter</li>
                  </ol>
                  <p>
                    Alle Verarbeitungsschritte finden lokal in Ihrem Browser statt. Das garantiert 
                    maximale Geschwindigkeit und volle Kontrolle über Ihre Daten.
                  </p>

                  <h3>Optimiert für Web-Entwickler</h3>
                  <p>
                    Besonders für Web-Entwickler bietet BildTools wertvolle Werkzeuge zur Optimierung 
                    von Web-Grafiken. Die Bildkomprimierung verbessert die Ladezeit Ihrer Website, 
                    was positive Auswirkungen auf Google-Rankings hat. Die Konvertierung zu WebP 
                    reduziert die Dateigröße zusätzlich, ohne an Qualität zu verlieren.
                  </p>
                  <p>
                    Mit unseren SVG-Tools können Sie Vektorgrafiken optimieren und für verschiedene 
                    Anwendungsfälle vorbereiten. Der Favicon-Generator erstellt alle notwendigen 
                    Icon-Formate für Ihre Website mit nur einem Klick.
                  </p>

                  <h3>Mobile-freundlich</h3>
                  <p>
                    Alle unsere Werkzeuge sind vollständig responsive und funktionieren auf jedem 
                    Gerät – Desktop, Tablet oder Smartphone. Bearbeiten Sie Ihre Bilder von überall, 
                    ohne Kompromisse bei der Funktionalität.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-16 bg-gradient-to-br from-blue-600 to-purple-600 text-white">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold">
              Bereit, Ihre Bilder zu bearbeiten?
            </h2>
            <p className="text-lg opacity-90">
              Wählen Sie ein Werkzeug aus und legen Sie sofort los – 
              kostenlos, ohne Registrierung.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/category/bild-konverter">
                <Button size="lg" variant="secondary">
                  Bild Konverter
                </Button>
              </Link>
              <Link href="/category/bild-komprimieren">
                <Button size="lg" variant="secondary">
                  Bild Komprimieren
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
