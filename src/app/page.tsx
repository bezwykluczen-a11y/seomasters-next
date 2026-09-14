export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <span className="badge">Agencja SEO #1 w Polsce</span>
            <h1>Pozycjonowanie stron,<br />które przynosi <span className="highlight">realne wyniki</span></h1>
            <p>Zwiększamy widoczność Twojej firmy w Google. Audyty SEO, pozycjonowanie lokalne, content marketing i tworzenie stron w Next.js – wszystko w jednym miejscu.</p>
            <div className="hero-buttons">
              <a href="/kontakt" className="btn-primary">Bezpłatna wycena</a>
              <a href="/blog" className="btn-secondary">Nasze artykuły</a>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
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

      {/* SERVICES */}
      <section className="services">
        <div className="container">
          <div className="section-header">
            <h2>Nasze usługi SEO</h2>
            <p>Kompleksowa obsługa Twojej widoczności w internecie</p>
          </div>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🔍</div>
              <h3>Pozycjonowanie stron</h3>
              <p>Skuteczne SEO dla firm każdej wielkości. Analizujemy, optymalizujemy i budujemy widoczność Twojej strony.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">📍</div>
              <h3>Lokalne SEO</h3>
              <p>Dominuj w Google Maps i lokalnych wynikach. Idealne dla firm obsługujących konkretne miasto lub region.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">📊</div>
              <h3>Audyt SEO</h3>
              <p>Kompleksowy raport błędów technicznych, treści i linków. Dowiedz się co blokuje Twój wzrost.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">✍️</div>
              <h3>Content marketing</h3>
              <p>Tworzymy wartościowe treści, które pozycjonują się i konwertują odwiedzających w klientów.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">💻</div>
              <h3>Tworzenie stron internetowych</h3>
              <p>Projektujemy szybkie, nowoczesne strony w Next.js — zoptymalizowane pod SEO, Core Web Vitals i konwersję.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🔗</div>
              <h3>Link building</h3>
              <p>Budujemy profil linków z wartościowych, polskich źródeł. Bezpieczne i skuteczne pozyskiwanie linków.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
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