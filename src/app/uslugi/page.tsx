export const metadata = {
  title: 'Usługi SEO i tworzenie stron internetowych | SEOMASTERS',
  description: 'Kompleksowe usługi SEO i tworzenie stron internetowych w Next.js. Pozycjonowanie, audyty, content marketing, link building i szybkie strony www.',
};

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
            <span className="badge">Kompleksowe usługi SEO</span>
            <h1>Co możemy zrobić<br />dla <span className="highlight">Twojej firmy?</span></h1>
            <p>Od audytu po pełne pozycjonowanie — dobieramy działania dopasowane do Twoich celów i budżetu.</p>
            <div className="hero-buttons">
              <a href="/kontakt" className="btn-primary">Bezpłatna wycena</a>
              <a href="/blog" className="btn-secondary">Nasze artykuły</a>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES GRID — same as homepage */}
      <section className="services">
        <div className="container">
          <div className="section-header">
            <h2>Nasze usługi</h2>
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

      {/* STATS — same as homepage */}
      <section className="stats-bar">
        <div className="container">
          <div className="stats-grid">
            <div className="stat"><strong>200+</strong><span>Zadowolonych klientów</span></div>
            <div className="stat"><strong>8 lat</strong><span>Doświadczenia w SEO</span></div>
            <div className="stat"><strong>95%</strong><span>Klientów poleca nas dalej</span></div>
            <div className="stat"><strong>TOP3</strong><span>Średnia pozycja fraz</span></div>
          </div>
        </div>
      </section>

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