import Link from 'next/link';

async function getPosts() {
  const allPosts: any[] = [];
  let page = 1;

  while (true) {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_WORDPRESS_API_URL}/posts?_embed&per_page=100&page=${page}`,
      { next: { revalidate: 60 } }
    );

    if (!res.ok) break;

    const batch = await res.json();
    if (!Array.isArray(batch) || batch.length === 0) break;

    allPosts.push(...batch);
    page++;

    const totalPages = Number(res.headers.get('X-WP-TotalPages') || 0);
    if (totalPages && page > totalPages) break;
  }

  return allPosts;
}

function getExcerpt(html: string, maxLength = 160) {
  const text = html.replace(/<[^>]+>/g, '').replace(/&[^;]+;/g, ' ').trim();
  return text.length > maxLength ? text.slice(0, maxLength) + '…' : text;
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('pl-PL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export const metadata = {
  title: 'Blog SEO – artykuły i poradniki',
  description: 'Artykuły, poradniki i aktualności ze świata SEO. Dowiedz się jak skutecznie pozycjonować strony internetowe.',
};

export default async function BlogPage() {
  const posts = await getPosts();
  const [featured, ...rest] = posts;

  const featuredImage = featured?._embedded?.['wp:featuredmedia']?.[0]?.source_url;
  const featuredCategory = featured?._embedded?.['wp:term']?.[0]?.[0]?.name;

  return (
    <div className="blog-page">
      <div className="container">

        {/* PAGE HEADER */}
        <div className="blog-header">
          <h1>Blog SEO</h1>
          <p>Artykuły, poradniki i aktualności ze świata pozycjonowania</p>
        </div>

        {/* FEATURED POST */}
        {featured && (
          <Link href={`/blog/${featured.slug}`} className="featured-post">
            {featuredImage && (
              <div className="featured-image">
                <img src={featuredImage} alt={featured.title.rendered} loading="lazy" />
              </div>
            )}
            <div className="featured-content">
              {featuredCategory && <span className="post-category">{featuredCategory}</span>}
              <h2 dangerouslySetInnerHTML={{ __html: featured.title.rendered }} />
              <p className="post-excerpt">{getExcerpt(featured.excerpt.rendered, 200)}</p>
              <div className="post-meta">
                <span>{formatDate(featured.date)}</span>
                <span className="read-more">Czytaj więcej →</span>
              </div>
            </div>
          </Link>
        )}

        {/* POST LIST */}
        <div className="posts-list">
          {rest.map((post: any) => {
            const image = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;
            const category = post._embedded?.['wp:term']?.[0]?.[0]?.name;
            return (
              <Link key={post.id} href={`/blog/${post.slug}`} className="post-card">
                {image && (
                  <div className="post-thumb">
                    <img src={image} alt={post.title.rendered} loading="lazy" />
                  </div>
                )}
                <div className="post-card-content">
                  {category && <span className="post-category">{category}</span>}
                  <h3 dangerouslySetInnerHTML={{ __html: post.title.rendered }} />
                  <p className="post-excerpt">{getExcerpt(post.excerpt.rendered)}</p>
                  <span className="post-date">{formatDate(post.date)}</span>
                </div>
              </Link>
            );
          })}
        </div>

      </div>
    </div>
  );
}