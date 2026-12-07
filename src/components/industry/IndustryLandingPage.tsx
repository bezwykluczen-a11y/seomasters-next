import Link from 'next/link';
import Image from 'next/image';
import type { Industry } from '@/data/industries';
import { industries } from '@/data/industries';

type Props = {
  industry: Industry;
};

function PhotoSlot({ industry }: Props) {
  return (
    <figure className={`industry-photo-slot industry-photo-slot--${industry.slug}`}>
      <div className="industry-photo-image">
        <Image
          src={industry.image}
          alt={industry.photoAlt}
          fill
          sizes="(max-width: 760px) 100vw, 46vw"
        />
      </div>
    </figure>
  );
}

export default function IndustryLandingPage({ industry }: Props) {
  const related = industries.filter((item) => item.slug !== industry.slug);
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: industry.title,
    serviceType: industry.title,
    provider: {
      '@type': 'Organization',
      name: 'SEOMASTERS',
      url: 'https://seomasters.com.pl',
    },
    url: `https://seomasters.com.pl/branze/${industry.slug}`,
  };

  return (
    <div className="industry-detail-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <nav className="industry-breadcrumb container" aria-label="Okruszki nawigacyjne">
        <Link href="/">Strona główna</Link>
        <span aria-hidden="true">/</span>
        <Link href="/branze">Branże</Link>
        <span aria-hidden="true">/</span>
        <span>{industry.name}</span>
      </nav>

      <section className="industry-detail-hero">
        <div className="container industry-detail-hero-grid">
          <div className="industry-detail-copy">
            <span className="eyebrow">{industry.eyebrow} · STRONY DLA BRANŻ</span>
            <h1>{industry.title}</h1>
            <p className="industry-detail-lead">{industry.intro}</p>
            <div className="industry-hero-actions">
              <Link href="/kontakt" className="btn-primary">Porozmawiajmy o stronie</Link>
              <Link href="/branze" className="industry-text-link">Zobacz pozostałe branże</Link>
            </div>
          </div>
          <PhotoSlot industry={industry} />
        </div>
      </section>

      <section className="industry-section">
        <div className="container industry-section-heading">
          <span className="eyebrow">PUNKT WYJŚCIA</span>
          <h2>{industry.focusTitle}</h2>
          <p>{industry.focusText}</p>
        </div>
        <div className="container industry-point-grid">
          {industry.points.map((point, index) => (
            <article className="industry-point-card" key={point.title}>
              <span className="industry-point-index">0{index + 1}</span>
              <h3>{point.title}</h3>
              <p>{point.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="industry-section industry-section--soft">
        <div className="container">
          <span className="eyebrow">UKŁAD I TREŚĆ</span>
          <h2>Co warto zaplanować na stronie?</h2>
          <div className="industry-content-list">
            {industry.pageSections.map((section, index) => (
              <article className="industry-content-row" key={section.title}>
                <span className="industry-point-index">0{index + 1}</span>
                <h3>{section.title}</h3>
                <p>{section.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="industry-section industry-faq">
        <div className="container industry-faq-grid">
          <div>
            <span className="eyebrow">PYTANIA PRZED STARTEM</span>
            <h2>Najczęstsze pytania</h2>
            <p>{industry.summary}</p>
          </div>
          <div className="industry-faq-list">
            {industry.faqs.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="industry-related-section">
        <div className="container">
          <span className="eyebrow">WIĘCEJ ROZWIĄZAŃ</span>
          <h2>Sprawdź strony dla innych branż</h2>
          <div className="industry-related-links">
            {related.map((item) => (
              <Link href={`/branze/${item.slug}`} key={item.slug}>{item.name}<span aria-hidden="true">→</span></Link>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section industry-cta">
        <div className="container">
          <span className="eyebrow">NASTĘPNY KROK</span>
          <h2>Porozmawiajmy o stronie w Twojej branży</h2>
          <p>Opisz ofertę, sposób obsługi klientów i cel serwisu. Wspólnie ustalimy zakres, treści oraz funkcje potrzebne w Twoim przypadku.</p>
          <Link href="/kontakt" className="btn-primary">Opowiedz o projekcie</Link>
        </div>
      </section>
    </div>
  );
}
