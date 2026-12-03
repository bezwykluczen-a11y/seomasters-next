import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Usługi SEO i tworzenie stron internetowych | SEOMASTERS',
  description: 'Kompleksowe usługi SEO i tworzenie stron internetowych w Next.js. Pozycjonowanie, audyty, content marketing, link building i szybkie strony www.',
  alternates: { canonical: 'https://seomasters.com.pl/uslugi' },
  openGraph: { type: 'website', locale: 'pl_PL', url: 'https://seomasters.com.pl/uslugi', title: 'Usługi SEO i tworzenie stron internetowych | SEOMASTERS', description: 'Kompleksowe usługi SEO i tworzenie stron internetowych w Next.js. Pozycjonowanie, audyty, content marketing, link building i szybkie strony www.', siteName: 'SEOMASTERS' },
  twitter: { card: 'summary_large_image', title: 'Usługi SEO i tworzenie stron internetowych | SEOMASTERS', description: 'Kompleksowe usługi SEO i tworzenie stron internetowych oraz pozycjonowanie.' },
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
    desc: 'Skuteczne SEO dla firm każdej wielkości. Analizujemy konkurencję, dobieramy słowa kluczowe i budujemy widoczność w Google.',
    features: ['Audyt techniczny', 'Dobór słów kluczowych', 'Optymalizacja on-site', 'Miesięczne raporty'],
  },
  {
    icon: '📍',
    title: 'Pozycjonowanie lokalne',
    desc: 'Dominuj w Google Maps i lokalnych wynikach. Idealne dla firm obsługujących konkretne miasto lub region.',
    features: ['Google Business Profile', 'Lokalne słowa kluczowe', 'Budowa lokalnych linków', 'Wizytówki w katalogach'],
  },
  {
    icon: '📊',
    title: 'Audyt SEO',
    desc: 'Kompleksowy raport techniczny, analiza treści i profilu linków. Dowiedz się co blokuje wzrost Twojej strony.',
    features: ['Analiza techniczna', 'Analiza treści', 'Analiza linków', 'Plan naprawczy'],
  },
  {
    icon: '✍️',
    title: 'Content marketing',
    desc: 'Tworzymy treści, które pozycjonują się w Google i konwertują odwiedzających w klientów.',
    features: ['Artykuły blogowe', 'Opisy usług', 'Teksty SEO', 'Strategia contentowa'],
  },
  {
    icon: '💻',
    title: 'Tworzenie stron internetowych',
    desc: 'Projektujemy i budujemy szybkie strony w Next.js — nowoczesne, bezpieczne i gotowe do skutecznego pozycjonowania.',
    features: ['Next.js i React', 'Projekt UI i UX', 'Core Web Vitals i SEO', 'Headless WordPress i integracje'],
  },
  {
    icon: '🔗',
    title: 'Link building',
    desc: 'Budujemy profil linków z wartościowych polskich i zagranicznych źródeł. Bezpiecznie i skutecznie.',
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
            <span className="badge">SEO, content i tworzenie stron</span>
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
            <p>SEO, content i szybka strona internetowa — wszystko dla wzrostu Twojej firmy</p>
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
