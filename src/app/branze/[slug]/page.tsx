import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import IndustryLandingPage from '@/components/industry/IndustryLandingPage';
import { getIndustry, industries } from '@/data/industries';

type Params = {
  slug: string;
};

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};

  const url = `https://seomasters.com.pl/branze/${industry.slug}`;
  return {
    title: industry.metaTitle,
    description: industry.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'pl_PL',
      url,
      title: industry.metaTitle,
      description: industry.metaDescription,
      siteName: 'SEOMASTERS',
    },
    twitter: {
      card: 'summary_large_image',
      title: industry.metaTitle,
      description: industry.metaDescription,
    },
  };
}

export default async function IndustryPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();
  return <IndustryLandingPage industry={industry} />;
}
