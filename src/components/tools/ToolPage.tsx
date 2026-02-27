'use client';

import type { Tool } from '@/lib/tools';
import { ImageConverter } from './ImageConverter';
import { ImageCompressor } from './ImageCompressor';
import { ImageResizer } from './ImageResizer';
import { ImageCropper } from './ImageCropper';
import { ImageRotator } from './ImageRotator';
import { SvgTool } from './SvgTool';
import { ColorPicker } from './ColorPicker';
import { PaletteExtractor } from './PaletteExtractor';
import { GifMaker } from './GifMaker';
import { ExifViewer } from './ExifViewer';
import { PlaceholderGenerator } from './PlaceholderGenerator';
import { FaviconGenerator } from './FaviconGenerator';
import { FAQ } from '@/components/seo/FAQ';
import { StructuredData } from '@/components/seo/StructuredData';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import { getRelatedTools } from '@/lib/tools';
import { ArrowRight } from 'lucide-react';

interface ToolPageProps {
  tool: Tool;
}

export function ToolPage({ tool }: ToolPageProps) {
  const renderTool = () => {
    const slug = tool.slug;
    
    // Image Converters
    if (['webp-zu-png', 'webp-zu-jpg', 'png-zu-webp', 'jpg-zu-webp', 'png-zu-jpg', 'jpg-zu-png', 'jpeg-zu-png', 'jfif-zu-png', 'jfif-zu-jpg', 'heic-zu-jpg', 'heic-zu-png', 'svg-zu-png', 'svg-zu-jpg', 'svg-konverter'].includes(slug)) {
      const defaultTarget = getDefaultTargetFormat(slug);
      return <ImageConverter defaultTargetFormat={defaultTarget} />;
    }
    
    // Image Compressors
    if (['bild-komprimieren', 'jpg-komprimieren', 'png-komprimieren', 'webp-komprimieren', 'bild-optimieren-online', 'bild-fuer-web-optimieren', 'bild-dateigroesse-reduzieren', 'bild-verkleinern-ohne-qualitaetsverlust', 'bild-kleiner-machen'].includes(slug)) {
      return <ImageCompressor />;
    }
    
    // Image Resize
    if (['bildgroesse-aendern', 'bild-skalieren', 'bild-dimension-aendern'].includes(slug)) {
      return <ImageResizer />;
    }
    
    // Image Crop
    if (slug === 'bild-zuschneiden') {
      return <ImageCropper />;
    }
    
    // Image Rotate/Flip
    if (['bild-drehen', 'bild-spiegeln', 'bild-format-aendern'].includes(slug)) {
      return <ImageRotator />;
    }
    
    // SVG Tools
    if (['svg-optimieren', 'svg-komprimieren', 'svg-viewer', 'svg-anzeigen-online'].includes(slug)) {
      return <SvgTool />;
    }
    
    // Color Picker
    if (slug === 'image-color-picker') {
      return <ColorPicker />;
    }
    
    // Palette Extractor
    if (slug === 'farbpalette-aus-bild-extrahieren') {
      return <PaletteExtractor />;
    }
    
    // EXIF Viewer
    if (['exif-daten-anzeigen', 'exif-daten-entfernen', 'bild-metadata-anzeigen'].includes(slug)) {
      return <ExifViewer />;
    }
    
    // GIF Tools
    if (['gif-maker', 'bild-zu-gif', 'webp-zu-gif'].includes(slug)) {
      return <GifMaker />;
    }
    
    // Placeholder Generator
    if (slug === 'placeholder-image-generator') {
      return <PlaceholderGenerator />;
    }
    
    // Favicon Generator
    if (slug === 'favicon-generator') {
      return <FaviconGenerator />;
    }
    
    // Fallback to converter
    return <ImageConverter />;
  };

  const relatedTools = getRelatedTools(tool.slug, 6);

  return (
    <>
      <StructuredData tool={tool} />
      
      <div className="container py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-3xl md:text-4xl font-bold">{tool.name}</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {tool.shortDescription}
            </p>
          </div>

          {/* Tool Component */}
          {renderTool()}

          {/* SEO Content */}
          <Card>
            <CardContent className="p-6">
              <div className="prose prose-sm max-w-none dark:prose-invert">
                <div dangerouslySetInnerHTML={{ __html: tool.content.split('\n\n').map(p => `<p>${p}</p>`).join('') }} />
              </div>
            </CardContent>
          </Card>

          {/* FAQ */}
          <FAQ faq={tool.faq} />

          {/* Related Tools */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Ähnliche Werkzeuge</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {relatedTools.map((relatedTool) => (
                <Link
                  key={relatedTool.slug}
                  href={`/tools/${relatedTool.slug}`}
                  className="group flex items-center gap-3 p-4 border rounded-lg hover:bg-muted transition-colors"
                >
                  <div className="flex-1">
                    <p className="font-medium group-hover:text-primary transition-colors">
                      {relatedTool.name}
                    </p>
                    <p className="text-sm text-muted-foreground line-clamp-1">
                      {relatedTool.shortDescription}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function getDefaultTargetFormat(slug: string): string {
  const formatMap: Record<string, string> = {
    'webp-zu-png': 'image/png',
    'webp-zu-jpg': 'image/jpeg',
    'png-zu-webp': 'image/webp',
    'jpg-zu-webp': 'image/webp',
    'png-zu-jpg': 'image/jpeg',
    'jpg-zu-png': 'image/png',
    'jpeg-zu-png': 'image/png',
    'jfif-zu-png': 'image/png',
    'jfif-zu-jpg': 'image/jpeg',
    'heic-zu-jpg': 'image/jpeg',
    'heic-zu-png': 'image/png',
    'svg-zu-png': 'image/png',
    'svg-zu-jpg': 'image/jpeg',
    'svg-konverter': 'image/png',
  };
  return formatMap[slug] || 'image/png';
}
