import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { categories, tools, getCategoryBySlug, getToolsByCategory } from '@/lib/tools';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

interface Props {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return categories.map((cat) => ({
    category: cat.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategoryBySlug(category);

  if (!cat) {
    return {
      title: 'Kategorie nicht gefunden - BildTools',
    };
  }

  return {
    title: `${cat.name} - Kostenlose Online Werkzeuge | BildTools`,
    description: cat.description,
    openGraph: {
      title: cat.name,
      description: cat.description,
      type: 'website',
      url: `https://bildtools.online/category/${cat.slug}`,
      siteName: 'BildTools',
      locale: 'de_DE',
    },
    alternates: {
      canonical: `https://bildtools.online/category/${cat.slug}`,
    },
  };
}

export const dynamic = 'force-static';

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const cat = getCategoryBySlug(category);

  if (!cat) {
    notFound();
  }

  const categoryTools = getToolsByCategory(category);

  return (
    <div className="container py-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-3xl md:text-4xl font-bold">{cat.name}</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {cat.description}
          </p>
        </div>

        {/* Tools Grid */}
        <div className="grid sm:grid-cols-2 gap-4">
          {categoryTools.map((tool) => (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              className="group flex items-start gap-4 p-6 border rounded-lg hover:bg-muted transition-colors"
            >
              <div className="flex-1 space-y-2">
                <h2 className="text-lg font-semibold group-hover:text-primary transition-colors">
                  {tool.name}
                </h2>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {tool.shortDescription}
                </p>
              </div>
              <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
            </Link>
          ))}
        </div>

        {/* SEO Content */}
        <Card>
          <CardContent className="p-6">
            <div className="prose prose-sm max-w-none dark:prose-invert">
              <h2>Über {cat.name}</h2>
              <p>
                Entdecken Sie unsere Sammlung von {categoryTools.length} kostenlosen Online-Werkzeugen 
                in der Kategorie {cat.name}. Alle Werkzeuge funktionieren direkt in Ihrem Browser, 
                ohne Installation oder Registrierung. Ihre Daten bleiben privat, da alle Verarbeitung 
                lokal auf Ihrem Gerät stattfindet.
              </p>
              <p>
                Unsere {cat.name} sind optimiert für Geschwindigkeit und Benutzerfreundlichkeit. 
                Egal ob Sie Bilder konvertieren, komprimieren oder bearbeiten möchten – 
                bei BildTools finden Sie die passenden Werkzeuge für jeden Zweck.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* All Categories */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Alle Kategorien</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/category/${c.slug}`}
                className={`p-4 border rounded-lg text-center transition-colors ${
                  c.slug === category 
                    ? 'bg-primary text-primary-foreground' 
                    : 'hover:bg-muted'
                }`}
              >
                <p className="font-medium">{c.name}</p>
                <p className="text-sm opacity-80">{getToolsByCategory(c.slug).length} Werkzeuge</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
