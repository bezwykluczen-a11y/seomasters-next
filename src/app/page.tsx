import CitiesSection from '@/components/city/CitiesSection';

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <span className="badge">SEO i strony internetowe dla firm</span>
            <h1>Więcej wartościowego ruchu.<br />Więcej szans na <span className="highlight">nowych klientów.</span></h1>
            <p>Najpierw sprawdzamy, co blokuje wzrost. Potem układamy plan: techniczne SEO, treści i stronę, która prowadzi użytkownika do kontaktu.</p>
            <div className="hero-buttons">
              <a href="/kontakt" className="btn-primary">Umów bezpłatną konsultację</a>
              <a href="#uslugi" className="btn-secondary">Zobacz, jak pomagamy</a>
            </div>
          </div>
        </div>
      </section>

      <section className="proof-strip"><div className="container"><p><strong>Doświadczenie zespołu od 2016 r.</strong><span>SEO, treści i wdrożenia stron rozwijane w jednym zespole.</span></p><p><strong>Ponad 200 firm</strong><span>Wspieraliśmy firmy w poprawie widoczności i pozyskiwaniu ruchu.</span></p><p><strong>Raport i plan działań</strong><span>Priorytety, zakres i mierniki ustalamy przed rozpoczęciem pracy.</span></p></div></section>

      {/* SERVICES */}
      <section className="services">
        <div className="container">
          <div className="section-header" id="uslugi">
            <h2>Nasze usługi SEO</h2>
            <p>Kompleksowa obsługa Twojej widoczności w internecie</p>
          </div>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🔍</div>
              <h3>Pozycjonowanie stron</h3>
              <p>Priorytety techniczne, treści i monitoring widoczności uporządkowane w planie działań.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">📍</div>
              <h3>Lokalne SEO</h3>
              <p>Ułatwiamy klientom z Twojego obszaru znalezienie firmy w Mapach Google i wynikach lokalnych.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">📊</div>
              <h3>Audyt SEO</h3>
              <p>Lista problemów uporządkowana według wpływu, wraz z rekomendacjami i kolejnością wdrożenia.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">✍️</div>
              <h3>Content marketing</h3>
              <p>Planujemy treści pod pytania klientów i intencje wyszukiwania, z jasnym kolejnym krokiem.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🛒</div>
              <h3>SEO dla e-commerce</h3>
              <p>Porządkujemy kategorie, produkty i linkowanie, aby sklep łatwiej trafiał do klientów szukających konkretnych ofert.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🔗</div>
              <h3>Link building</h3>
              <p>Rozwijamy profil linków z kontrolą jakości źródeł i regularnym monitoringiem.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="decision-section"><div className="container"><div className="section-header"><span className="eyebrow">OD CZEGO ZACZĄĆ?</span><h2>Dwie drogi do poprawy wyników</h2><p>Dobierz pierwszy krok do problemu, który dziś najbardziej ogranicza firmę.</p></div><div className="decision-grid"><article><span className="decision-number">01</span><h3>Masz stronę, ale brakuje jej ruchu</h3><p>Zacznij od audytu SEO. Otrzymasz listę barier, priorytety i rekomendowany plan na kolejne tygodnie.</p><a href="/uslugi">Poznaj usługi SEO →</a></article><article><span className="decision-number">02</span><h3>Strona nie wspiera sprzedaży</h3><p>Uporządkuj ofertę, treści i kontakt. Jeśli obecna technologia ogranicza zmiany, zaplanujemy nową stronę.</p><a href="/tworzenie-stron-internetowych">Zobacz tworzenie stron →</a></article></div></div></section>

      <CitiesSection />

      <section className="faq-section"><div className="container"><div className="section-header"><span className="eyebrow">KONKRETNIE</span><h2>Jak wygląda współpraca?</h2></div><div className="faq-list"><article><h3>Co dostanę po pierwszej rozmowie?</h3><p>Podsumowanie potrzeb, wstępny zakres prac i informację, jakie dane lub dostępy będą potrzebne do przygotowania oferty.</p></article><article><h3>Kiedy zobaczę efekty SEO?</h3><p>To zależy od konkurencji, stanu serwisu i zakresu zmian. Ustalamy mierniki oraz etapy, a postęp omawiamy w raportach zamiast obiecywać konkretną pozycję.</p></article><article><h3>Czy mogę zlecić samo SEO albo samą stronę?</h3><p>Tak. Zakres dobieramy do celu projektu. Możesz zacząć od audytu, pozycjonowania, treści albo wdrożenia strony.</p></article></div></div></section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <h2>Ustalmy, co da Twojej firmie największy efekt</h2>
          <p>Opowiedz o celu i obecnej sytuacji. Wrócimy z rekomendowanym pierwszym krokiem.</p>
          <a href="/kontakt" className="btn-primary">Umów bezpłatną konsultację</a>
        </div>
      </section>
    </>
  );
}
