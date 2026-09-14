export const metadata = {
  title: 'O nas – Agencja SEO SEOMASTERS',
  description: 'Poznaj zespół SEOMASTERS. Specjaliści SEO z pasją do pozycjonowania i realnych wyników dla klientów.',
};

export default function ONasPage() {
  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="page-header">
          <h1>O nas</h1>
          <p>Jesteśmy agencją SEO z Wałbrzycha, która od 8 lat pomaga firmom zdobywać klientów z Google.</p>
        </div>

        <div className="content-grid">
          <div className="content-block">
            <h2>Kim jesteśmy?</h2>
            <p>SEOMASTERS to zespół doświadczonych specjalistów SEO, copywriterów i ekspertów Google Ads. Działamy od 2016 roku i przez ten czas pomogliśmy ponad 200 firmom zwiększyć widoczność w wyszukiwarce.</p>
            <p>Nie wierzymy w magiczne sztuczki ani obietnice bez pokrycia. Pracujemy systematycznie, transparentnie i zgodnie z wytycznymi Google — bo tylko tak osiąga się trwałe wyniki.</p>
          </div>

          <div className="content-block">
            <h2>Nasze wartości</h2>
            <ul className="values-list">
              <li><strong>Transparentność</strong> – regularne raporty i pełna komunikacja</li>
              <li><strong>Skuteczność</strong> – mierzymy wyniki, nie działania</li>
              <li><strong>Partnerstwo</strong> – Twój sukces to nasz sukces</li>
              <li><strong>Edukacja</strong> – tłumaczymy co robimy i dlaczego</li>
            </ul>
          </div>

          <div className="content-block">
            <h2>Dlaczego my?</h2>
            <div className="reasons-grid">
              <div className="reason"><span>✅</span><p>Indywidualne podejście do każdego projektu</p></div>
              <div className="reason"><span>✅</span><p>Specjalizacja w rynku polskim</p></div>
              <div className="reason"><span>✅</span><p>Stały opiekun projektu</p></div>
              <div className="reason"><span>✅</span><p>Miesięczne raporty z wynikami</p></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}