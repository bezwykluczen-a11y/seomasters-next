import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Usługi SEO dla firm | SEOMASTERS',
  description: 'Pozycjonowanie stron, lokalne SEO, audyty, content marketing, SEO dla e-commerce i link building — zakres dobrany do celów firmy.',
  alternates: { canonical: 'https://seomasters.com.pl/uslugi' },
  openGraph: { type: 'website', locale: 'pl_PL', url: 'https://seomasters.com.pl/uslugi', title: 'Usługi SEO dla firm | SEOMASTERS', description: 'Pozycjonowanie stron, lokalne SEO, audyty, content marketing, SEO dla e-commerce i link building — zakres dobrany do celów firmy.', siteName: 'SEOMASTERS' },
  twitter: { card: 'summary_large_image', title: 'Usługi SEO dla firm | SEOMASTERS', description: 'Pozycjonowanie, lokalne SEO, audyty, content marketing, SEO dla e-commerce i link building.' },
};

const webServices = [
  ['Migracja WordPress do Next.js i Astro', '/uslugi/migracja-wordpress-do-nextjs-astro', 'Przeniesienie frontendu przy zachowaniu WordPressa jako panelu redakcyjnego.'],
  ['Strony internetowe Nuxt', '/uslugi/strony-internetowe-nuxt', 'Nowoczesne serwisy w ekosystemie Vue.'],
  ['Strony WordPress', '/uslugi/strony-wordpress', 'Witryny z panelem do samodzielnej edycji treści.'],
  ['Strony headless WordPress', '/uslugi/strony-headless-wordpress', 'WordPress jako CMS połączony z frontendem Next.js lub Astro.'],
];

const services = [
  {
    icon: '🔍',
    title: 'Pozycjonowanie stron',
    desc: 'Priorytety techniczne, treści i monitoring widoczności uporządkowane w planie działań.',
    features: ['Audyt techniczny', 'Dobór słów kluczowych', 'Optymalizacja on-site', 'Miesięczne raporty'],
  },
  {
    icon: '📍',
    title: 'Lokalne SEO',
    desc: 'Ułatwiamy klientom z Twojego obszaru znalezienie firmy w Mapach Google i wynikach lokalnych.',
    features: ['Google Business Profile', 'Lokalne słowa kluczowe', 'Budowa lokalnych linków', 'Wizytówki w katalogach'],
  },
  {
    icon: '📊',
    title: 'Audyt SEO',
    desc: 'Lista problemów uporządkowana według wpływu, wraz z rekomendacjami i kolejnością wdrożenia.',
    features: ['Analiza techniczna', 'Analiza treści', 'Analiza linków', 'Plan naprawczy'],
  },
  {
    icon: '✍️',
    title: 'Content marketing',
    desc: 'Planujemy treści pod pytania klientów i intencje wyszukiwania, z jasnym kolejnym krokiem.',
    features: ['Artykuły blogowe', 'Opisy usług', 'Teksty SEO', 'Strategia contentowa'],
  },
  {
    icon: '🛒',
    title: 'SEO dla e-commerce',
    desc: 'Porządkujemy kategorie i karty produktów, by ułatwić wyszukiwarkom indeksowanie sklepu, a klientom znalezienie właściwej oferty.',
    features: ['Struktura kategorii i produktów', 'Indeksowanie i duplikacja treści', 'Linkowanie wewnętrzne', 'Treści wspierające decyzje zakupowe'],
  },
  {
    icon: '🔗',
    title: 'Link building',
    desc: 'Rozwijamy profil linków z kontrolą jakości źródeł i regularnym monitoringiem.',
    features: ['Linki z portali', 'Guest posting', 'Linki tematyczne', 'Monitoring linków'],
  },
];

export default function UslugiPage() {
  return (
    <>
      {/* HERO — matches homepage style */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <span className="badge">Pozycjonowanie, treści i widoczność lokalna</span>
            <h1>Usuń bariery, które<br />hamują <span className="highlight">wzrost firmy</span></h1>
            <p>Zacznij od diagnozy. Ustalimy, czy największy potencjał leży w technicznym SEO, treściach, lokalnej widoczności czy nowej stronie.</p>
            <div className="hero-buttons">
              <a href="/kontakt" className="btn-primary">Umów bezpłatną konsultację</a>
              <a href="#kierunek" className="btn-secondary">Dobierz pierwszy krok</a>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES GRID — same as homepage */}
      <section className="services">
        <div className="container">
          <div className="section-header" id="kierunek">
            <h2>Wybierz problem, który chcesz rozwiązać</h2>
            <p>Dobierz obszar SEO do celu firmy: od widoczności lokalnej i treści po rozwój sklepu internetowego.</p>
          </div>
          <div className="services-grid">
            {services.map((s, i) => (
              <div key={i} className="service-card">
                <div className="service-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <ul className="service-features">
                  {s.features.map((f, j) => (
                    <li key={j}><span className="check">✓</span> {f}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="services" aria-labelledby="web-services-title">
        <div className="container">
          <div className="section-header"><h2 id="web-services-title">Tworzenie i rozwój stron</h2><p>Dobierz technologię do treści, funkcji i sposobu pracy zespołu.</p></div>
          <div className="services-grid">{webServices.map(([title, href, desc]) => <article className="service-card" key={href}><h3><a href={href}>{title}</a></h3><p>{desc}</p><a href={href} className="service-link">Poznaj zakres <span aria-hidden="true">→</span></a></article>)}</div>
        </div>
      </section>

      <section className="proof-strip"><div className="container"><p><strong>Przejrzysty zakres</strong><span>Wiesz, co obejmuje zlecenie i jak mierzymy postęp.</span></p><p><strong>Raportowanie</strong><span>Omawiamy widoczność, ruch i wykonane działania.</span></p><p><strong>Bez obietnic pozycji</strong><span>Planujemy pracę na podstawie danych i priorytetów.</span></p></div></section>

      {/* CTA — same as homepage */}
      <section className="cta-section">
        <div className="container">
          <h2>Gotowy na więcej klientów z Google?</h2>
          <p>Umów bezpłatną konsultację i sprawdź jak możemy pomóc Twojej firmie.</p>
          <a href="/kontakt" className="btn-primary">Skontaktuj się z nami</a>
        </div>
      </section>
    </>
  );
}
