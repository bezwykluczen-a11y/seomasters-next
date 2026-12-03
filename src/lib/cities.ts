import rawCities from '@/data/cities.json';

export type CitySector = {
  title: string;
  text: string;
};

export type CityUseCase = {
  title: string;
  text: string;
};

export type CityFaq = {
  q: string;
  a: string;
};

export type NearbyCity = {
  name: string;
  slug: string | null;
  distance: number;
};

export type City = {
  name: string;
  slug: string;
  region: string;
  district: string;
  commune: string;
  lat: number;
  lng: number;
  isCityCounty: boolean;
  isBigCity: boolean;
  localHeading: string;
  nearbyBig: string | null;
  nearbyBigDistance: number | null;
  secondaryBig: string | null;
  secondaryBigDistance: number | null;
  regionCapital: string;
  nearby: NearbyCity[];
  intro: string;
  localContext: string;
  businessFocus: string;
  sectors: CitySector[];
  useCases: CityUseCase[];
  faq: CityFaq[];
  metaTitle: string;
  metaDescription: string;
  status: 'pending' | 'researched' | 'drafted' | 'reviewed' | 'published';
  researchDate: string;
  sourceUrl: string;
};

const cities = rawCities as City[];

export const allCities = cities;

export const publishedCities = cities.filter(
  (city) => city.status === 'published' && city.intro && city.faq.length > 0,
);

export const cityCount = cities.length;
export const publishedCityCount = publishedCities.length;

const cityPathPrefix = 'tworzenie-stron-internetowych-';

export const citySegment = (slug: string) => `${cityPathPrefix}${slug}`;

export const cityPath = (slug: string) => `/${citySegment(slug)}`;

export function citySlugFromSegment(segment: string): string | null {
  return segment.startsWith(cityPathPrefix)
    ? segment.slice(cityPathPrefix.length)
    : null;
}

export const cityUrl = (slug: string) =>
  `https://seomasters.com.pl${cityPath(slug)}`;

export function getCity(slug: string): City | undefined {
  return cities.find((city) => city.slug === slug && city.status === 'published');
}

export function getCityByName(name: string): City | undefined {
  return cities.find(
    (city) => city.name.toLocaleLowerCase('pl') === name.toLocaleLowerCase('pl'),
  );
}

const publishedByLowerName = new Map(
  publishedCities.map((city) => [city.name.toLocaleLowerCase('pl'), city]),
);

export function getPublishedCityByName(name: string): City | undefined {
  return publishedByLowerName.get(name.toLocaleLowerCase('pl'));
}

export function getRelatedCities(city: City, limit = 4): City[] {
  const candidates = [
    ...(city.nearbyBig ? [city.nearbyBig] : []),
    ...(city.secondaryBig ? [city.secondaryBig] : []),
    ...city.nearby.map((item) => item.name),
  ];

  const seen = new Set<string>([city.name.toLocaleLowerCase('pl')]);
  const related: City[] = [];

  for (const name of candidates) {
    const match = getCityByName(name);
    if (!match || match.status !== 'published') continue;
    const key = match.name.toLocaleLowerCase('pl');
    if (seen.has(key)) continue;
    seen.add(key);
    related.push(match);
    if (related.length >= limit) break;
  }

  return related;
}

export function groupPublishedCitiesByRegion(): Array<{
  region: string;
  cities: City[];
}> {
  const groups = new Map<string, City[]>();
  for (const city of publishedCities) {
    const list = groups.get(city.region) ?? [];
    list.push(city);
    groups.set(city.region, list);
  }

  return [...groups.entries()]
    .map(([region, list]) => ({
      region,
      cities: [...list].sort((a, b) => a.name.localeCompare(b.name, 'pl')),
    }))
    .sort((a, b) => a.region.localeCompare(b.region, 'pl'));
}
