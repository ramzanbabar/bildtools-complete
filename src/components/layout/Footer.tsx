import Link from 'next/link';
import { categories } from '@/lib/tools';

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-purple-600">
                <span className="text-sm font-bold text-white">BT</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                BildTools
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Kostenlose Online-Bildwerkzeuge. Konvertieren, komprimieren und bearbeiten Sie Ihre Bilder direkt im Browser.
            </p>
          </div>

          {/* Tools Categories */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Werkzeuge</h3>
            <ul className="space-y-2">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/category/${category.slug}`}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Tools */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Beliebte Werkzeuge</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/tools/webp-zu-png"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  WebP zu PNG
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/bild-komprimieren"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Bild Komprimieren
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/bildgroesse-aendern"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Bildgröße Ändern
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/svg-zu-png"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  SVG zu PNG
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/heic-zu-jpg"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  HEIC zu JPG
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Rechtliches</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Über uns
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Kontakt
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Datenschutz
                </Link>
              </li>
              <li>
                <Link
                  href="/disclaimer"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Haftungsausschluss
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-and-conditions"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  AGB
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} BildTools. Alle Rechte vorbehalten.
          </p>
          <p className="text-sm text-muted-foreground">
            Kontakt:{' '}
            <a 
              href="mailto:ramzanbabar3211@gmail.com" 
              className="hover:text-foreground transition-colors"
            >
              ramzanbabar3211@gmail.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
