async function getPost(slug: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_WORDPRESS_API_URL}/posts?slug=${slug}&_embed`,
    { next: { revalidate: 3600 } }
  );
  const posts = await res.json();
  return posts[0];
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return (
      <main style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
        <h1>Post not found</h1>
      </main>
    );
  }

  const featuredImage =
    post._embedded?.['wp:featuredmedia']?.[0]?.source_url || null;
  const featuredImageAlt =
    post._embedded?.['wp:featuredmedia']?.[0]?.alt_text || post.title.rendered;
  const author =
    post._embedded?.['author']?.[0]?.name || null;
  const date = new Date(post.date).toLocaleDateString('pl-PL', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <>
      <style>{`
        .post-hero {
          width: 100%;
          aspect-ratio: 21 / 9;
          position: relative;
          overflow: hidden;
          background: #f0f0f0;
          max-height: 520px;
        }
        .post-hero img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
        }
        .post-wrapper {
          max-width: 780px;
          margin: 0 auto;
          padding: 3rem 1.5rem 5rem;
        }
        .post-meta {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.875rem;
          color: #6b7280;
          margin-bottom: 1.25rem;
          flex-wrap: wrap;
        }
        .post-meta .dot { color: #d1d5db; }
        .post-title {
          font-size: clamp(1.75rem, 4vw, 2.75rem);
          font-weight: 800;
          line-height: 1.2;
          color: #111827;
          margin-bottom: 2.5rem;
          letter-spacing: -0.02em;
        }
        .post-divider {
          width: 48px;
          height: 4px;
          background: #f97316;
          border-radius: 2px;
          margin-bottom: 2.5rem;
        }
        .post-content {
          font-size: 1.0625rem;
          line-height: 1.85;
          color: #374151;
        }
        .post-content h2 {
          font-size: clamp(1.25rem, 2.5vw, 1.625rem);
          font-weight: 700;
          color: #111827;
          margin: 2.5rem 0 1rem;
          line-height: 1.3;
          letter-spacing: -0.01em;
        }
        .post-content h3 {
          font-size: clamp(1.1rem, 2vw, 1.3rem);
          font-weight: 700;
          color: #111827;
          margin: 2rem 0 0.75rem;
        }
        .post-content p {
          margin-bottom: 1.5rem;
          max-width: 72ch;
        }
        .post-content ul, .post-content ol {
          margin: 0 0 1.5rem 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .post-content li { max-width: 68ch; }
        .post-content img {
          width: 100%;
          height: auto;
          border-radius: 10px;
          margin: 2rem 0;
          display: block;
          box-shadow: 0 4px 20px rgba(0,0,0,0.08);
        }
        .post-content a {
          color: #f97316;
          text-decoration: underline;
          text-underline-offset: 3px;
        }
        .post-content a:hover { color: #ea6808; }
        .post-content blockquote {
          border-left: 4px solid #f97316;
          margin: 2rem 0;
          padding: 1rem 1.5rem;
          background: #fff7ed;
          border-radius: 0 8px 8px 0;
          font-style: italic;
          color: #4b5563;
        }
        .post-content blockquote p { margin-bottom: 0; }
        .post-content strong { color: #111827; font-weight: 700; }
        .post-content code {
          background: #f3f4f6;
          padding: 0.2em 0.45em;
          border-radius: 4px;
          font-size: 0.9em;
          color: #1f2937;
        }
        .post-content pre {
          background: #1f2937;
          color: #f9fafb;
          padding: 1.5rem;
          border-radius: 8px;
          overflow-x: auto;
          margin: 2rem 0;
          font-size: 0.875rem;
          line-height: 1.7;
        }
        .post-content table {
          width: 100%;
          border-collapse: collapse;
          margin: 2rem 0;
          font-size: 0.9375rem;
        }
        .post-content th {
          background: #f9fafb;
          font-weight: 700;
          color: #111827;
          text-align: left;
          padding: 0.75rem 1rem;
          border-bottom: 2px solid #e5e7eb;
        }
        .post-content td {
          padding: 0.75rem 1rem;
          border-bottom: 1px solid #f3f4f6;
          color: #374151;
        }
        .post-content tr:last-child td { border-bottom: none; }
        @media (max-width: 640px) {
          .post-wrapper { padding: 2rem 1rem 4rem; }
          .post-hero { aspect-ratio: 16 / 9; }
        }
      `}</style>

      {featuredImage && (
        <div className="post-hero">
          <img src={featuredImage} alt={featuredImageAlt} loading="eager" />
        </div>
      )}

      <article className="post-wrapper">
        <div className="post-meta">
          {author && <span>✍️ {author}</span>}
          {author && <span className="dot">·</span>}
          <span>📅 {date}</span>
        </div>

        <h1
          className="post-title"
          dangerouslySetInnerHTML={{ __html: post.title.rendered }}
        />

        <div className="post-divider" />

        <div
          className="post-content"
          dangerouslySetInnerHTML={{ __html: post.content.rendered }}
        />
      </article>
    </>
  );
}
