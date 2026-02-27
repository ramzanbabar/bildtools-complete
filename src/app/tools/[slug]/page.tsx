import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { tools, getToolBySlug } from '@/lib/tools';
import { ToolPage } from '@/components/tools/ToolPage';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return tools.map((tool) => ({
    slug: tool.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    return {
      title: 'Werkzeug nicht gefunden - BildTools',
    };
  }

  return {
    title: `${tool.name} - Kostenlos Online | BildTools`,
    description: tool.description,
    keywords: tool.keywords,
    openGraph: {
      title: tool.name,
      description: tool.description,
      type: 'website',
      url: `https://bildtools.online/tools/${tool.slug}`,
      siteName: 'BildTools',
      locale: 'de_DE',
    },
    twitter: {
      card: 'summary_large_image',
      title: tool.name,
      description: tool.description,
    },
    alternates: {
      canonical: `https://bildtools.online/tools/${tool.slug}`,
    },
  };
}

export const dynamic = 'force-static';

export default async function ToolPageWrapper({ params }: Props) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    notFound();
  }

  return <ToolPage tool={tool} />;
}
