import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { industries } from '@/data/industries';

export const metadata: Metadata = {
  title: 'Strony internetowe dla branż',
  description: 'Strony internetowe dla restauracji, gabinetów lekarskich i psychologicznych, firm budowlanych, mechaników, zakładów CNC i detailingu. Pokaż ofertę i ułatw klientom kontakt.',
  alternates: { canonical: 'https://seomasters.com.pl/branze' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    url: 'https://seomasters.com.pl/branze',
    title: 'Strony internetowe dla branż',
    description: 'Poznaj strony dopasowane do potrzeb klientów z różnych branż.',
    siteName: 'SEOMASTERS',
  },
};

export default function IndustriesPage() {
  return (
    <div className="industries-page">
      <section className="industries-hero">
        <div className="container industries-hero-inner">
          <span className="eyebrow">STRONY DOPASOWANE DO BRANŻY</span>
          <h1>Strona dopasowana do Twojej branży.</h1>
          <p>Pokaż klientom, czym wyróżnia się Twoja oferta, i ułatw im pierwszy kontakt.</p>
          <Link href="/kontakt" className="btn-primary">Porozmawiajmy o Twojej branży</Link>
          <div className="industries-hero-note">
            <span aria-hidden="true">↘</span>
            <span>Wybierz branżę i sprawdź, jak możemy pomóc Twojej firmie.</span>
          </div>
        </div>
      </section>

      <section className="industries-index-section">
        <div className="container">
          <div className="industries-section-heading">
            <div>
              <span className="eyebrow">WYBIERZ OBSZAR</span>
              <h2>Znajdź rozwiązanie dla swojej firmy</h2>
            </div>
            <p>Restauracje, gabinety, warsztaty i firmy produkcyjne mają różne potrzeby. Wybierz swoją branżę i zobacz, jak jasno przedstawić ofertę klientom.</p>
          </div>

          <div className="industries-grid">
            {industries.map((industry, index) => (
              <article className={`industry-index-card industry-index-card--${industry.slug}`} key={industry.slug}>
                <Link href={`/branze/${industry.slug}`} className="industry-index-card-link">
                  <div className="industry-index-media" aria-hidden="true">
                    <Image
                      src={industry.image}
                      alt=""
                      fill
                      sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw"
                      className="industry-index-image"
                    />
                    <span className="industry-index-number">{String(index + 1).padStart(2, '0')}</span>
                    <span className="industry-index-shape" />
                  </div>
                  <div className="industry-index-card-copy">
                    <span className="industry-index-eyebrow">{industry.eyebrow}</span>
                    <h3>{industry.name}</h3>
                    <p>{industry.summary}</p>
                    <span className="industry-index-cta">Poznaj rozwiązanie <span aria-hidden="true">→</span></span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section industries-cta">
        <div className="container">
          <h2>Nie widzisz swojej branży?</h2>
          <p>Opowiedz nam o swojej firmie. Przygotujemy propozycję strony, która jasno pokaże ofertę i ułatwi klientom kontakt.</p>
          <Link href="/kontakt" className="btn-primary">Opowiedz o działalności</Link>
        </div>
      </section>
    </div>
  );
}
