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
          <p>Pomagamy firmom rozwijać widoczność w Google przez SEO, treści i techniczne usprawnienia stron.</p>
        </div>

        <div className="content-grid">
          <div className="content-block">
            <h2>Kim jesteśmy?</h2>
            <p>SEOMASTERS to marka HBWA SPÓŁKA Z OGRANICZONĄ ODPOWIEDZIALNOŚCIĄ. Łączymy SEO, treści i rozwój stron, aby plan widoczności uwzględniał zarówno wyszukiwarkę, jak i ścieżkę klienta na stronie.</p>
            <p>Zaczynamy od sytuacji firmy i danych dostępnych dla serwisu. Ustalamy priorytety, zakres oraz sposób mierzenia postępu. Nie obiecujemy pozycji, na które wpływają również konkurencja i zmiany algorytmów.</p>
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
        <section className="about-cta"><h2>Masz konkretny cel do osiągnięcia?</h2><p>Opisz wyzwanie, a wskażemy sensowny pierwszy krok.</p><a href="/kontakt" className="btn-header">Porozmawiajmy</a></section>
      </div>
    </div>
  );
}
