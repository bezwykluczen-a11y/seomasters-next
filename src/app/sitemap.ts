import type { MetadataRoute } from 'next'
import { unstable_noStore as noStore } from 'next/cache'
import { cityUrl, publishedCities } from '@/lib/cities'

export const dynamic = 'force-dynamic'

type WpPost = {
  slug: string
  modified?: string
}

function toDateOnly(value?: string) {
  if (!value) return '2026-06-24'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '2026-06-24'
  return date.toISOString().slice(0, 10)
}

async function getPosts(): Promise<WpPost[]> {
  noStore()

  const allPosts: WpPost[] = []
  let page = 1

  while (true) {
    const res = await fetch(
      `https://cms.seomasters.com.pl/wp-json/wp/v2/posts?status=publish&per_page=100&page=${page}&_fields=slug,modified`,
      { cache: 'no-store' }
    )

    if (!res.ok) break

    const batch: WpPost[] = await res.json()
    if (!Array.isArray(batch) || batch.length === 0) break

    allPosts.push(...batch)
    page++

    const totalPages = Number(res.headers.get('X-WP-TotalPages') || 0)
    if (totalPages && page > totalPages) break
  }

  return allPosts
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  noStore()

  const baseUrl = 'https://seomasters.com.pl'
  const posts = await getPosts()

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: '2026-06-24', changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/o-nas`, lastModified: '2026-06-24', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/kontakt`, lastModified: '2026-06-24', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/blog`, lastModified: '2026-06-24', changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/uslugi`, lastModified: '2026-11-16', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/uslugi/migracja-wordpress-do-nextjs-astro`, lastModified: '2026-11-16', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/uslugi/strony-internetowe-nuxt`, lastModified: '2026-11-16', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/uslugi/strony-wordpress`, lastModified: '2026-11-16', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/uslugi/strony-headless-wordpress`, lastModified: '2026-11-16', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/branze`, lastModified: '2026-12-06', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/branze/restauracje`, lastModified: '2026-12-06', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/branze/gabinet-lekarski`, lastModified: '2026-12-06', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/branze/psycholog`, lastModified: '2026-12-06', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/branze/firma-budowlana`, lastModified: '2026-12-06', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/branze/mechanik`, lastModified: '2026-12-06', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/branze/firma-cnc`, lastModified: '2026-12-06', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/branze/detailing`, lastModified: '2026-12-06', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/polityka-prywatnosci`, lastModified: '2026-11-16', changeFrequency: 'yearly', priority: 0.2 },
  ]

  const cityPages: MetadataRoute.Sitemap = publishedCities.map((city) => ({
    url: cityUrl(city.slug),
    lastModified: city.researchDate,
    changeFrequency: 'monthly',
    priority: 0.65,
  }))

  const blogPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: toDateOnly(post.modified),
    changeFrequency: 'weekly',
    priority: 0.7,
  }))

  return [...staticPages, ...cityPages, ...blogPages]
}
