import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CityLandingPage from '@/components/city/CityLandingPage';
import {
  citySegment,
  citySlugFromSegment,
  cityUrl,
  getCity,
  publishedCities,
} from '@/lib/cities';

type Params = {
  cityLanding: string;
};

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return publishedCities.map((city) => ({
    cityLanding: citySegment(city.slug),
  }));
}

function getCityFromSegment(segment: string) {
  const slug = citySlugFromSegment(segment);
  return slug ? getCity(slug) : undefined;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { cityLanding } = await params;
  const city = getCityFromSegment(cityLanding);

  if (!city) {
    return {};
  }

  const url = cityUrl(city.slug);

  return {
    title: city.metaTitle,
    description: city.metaDescription,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: 'website',
      locale: 'pl_PL',
      url,
      title: city.metaTitle,
      description: city.metaDescription,
      siteName: 'SEOMASTERS',
    },
    twitter: {
      card: 'summary_large_image',
      title: city.metaTitle,
      description: city.metaDescription,
    },
  };
}

export default async function CityPage({ params }: { params: Promise<Params> }) {
  const { cityLanding } = await params;
  const city = getCityFromSegment(cityLanding);

  if (!city) {
    notFound();
  }

  return <CityLandingPage city={city} />;
}
