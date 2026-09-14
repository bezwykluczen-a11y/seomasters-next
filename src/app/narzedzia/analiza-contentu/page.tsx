'use client';

import { FormEvent, useState, type CSSProperties } from 'react';

type Result = {
  score: number;
  verdict: string;
  summary: string;
  metrics: { label: string; value: string; points: number; max: number }[];
  positives: string[];
  recommendations: string[];
  page: { title: string; words: number; keywordCount: number; h1Count: number; h2Count: number };
};

export default function AnalizaContentuPage() {
  const [url, setUrl] = useState('');
  const [keyword, setKeyword] = useState('');
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setResult(null);
    setLoading(true);

    try {
      const response = await fetch('/api/content-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, keyword }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Nie udało się przeanalizować strony.');
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Wystąpił nieoczekiwany błąd.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="content-audit">
      <section className="content-audit-hero">
        <div className="container">
          <span className="content-audit-kicker">BEZPŁATNE NARZĘDZIE SEO</span>
          <h1>Sprawdź jakość contentu na swojej stronie</h1>
          <p>
            Wpisz główną frazę i adres URL. Otrzymasz ocenę optymalizacji contentu
            oraz konkretną listę elementów, które warto poprawić.
          </p>

          <form className="content-audit-form" onSubmit={submit}>
            <label>
              Główne słowo kluczowe
              <input
                value={keyword}
                onChange={(event) => setKeyword(event.target.value)}
                placeholder="np. pozycjonowanie stron Wałbrzych"
                minLength={2}
                maxLength={120}
                required
              />
            </label>
            <label>
              Adres analizowanej strony
              <input
                value={url}
                onChange={(event) => setUrl(event.target.value)}
                placeholder="https://twojadomena.pl/usluga"
                inputMode="url"
                type="url"
                required
              />
            </label>
            <button className="content-audit-submit" disabled={loading} type="submit">
              {loading ? 'Analizujemy content…' : 'Analizuj bezpłatnie'}
            </button>
          </form>

          <p className="content-audit-note">
            Analizujemy wyłącznie publicznie dostępne strony. Wynik jest wskazówką
            optymalizacji on-page, a nie prognozą pozycji w Google.
          </p>
        </div>
      </section>

      {error && (
        <section className="content-audit-result-wrap" aria-live="polite">
          <div className="container">
            <div className="content-audit-error">{error}</div>
          </div>
        </section>
      )}

      {result && (
        <section className="content-audit-result-wrap" aria-live="polite">
          <div className="container">
            <div className="content-audit-result-top">
              <div className="content-audit-score-card">
                <div className="content-audit-score" style={{ '--score': result.score } as CSSProperties}>
                  <div>
                    <strong>{result.score}</strong>
                    <span>/ 100</span>
                  </div>
                </div>
                <p>Ocena contentu</p>
              </div>
              <div className="content-audit-verdict">
                <span className="content-audit-kicker">WYNIK ANALIZY</span>
                <h2>{result.verdict}</h2>
                <p>{result.summary}</p>
                <dl>
                  <div><dt>Słowa w treści</dt><dd>{result.page.words}</dd></div>
                  <div><dt>Wystąpienia frazy</dt><dd>{result.page.keywordCount}</dd></div>
                  <div><dt>H1 / H2</dt><dd>{result.page.h1Count} / {result.page.h2Count}</dd></div>
                </dl>
              </div>
            </div>

            <div className="content-audit-grid">
              <section className="content-audit-panel">
                <h2>Ocena elementów strony</h2>
                <div className="content-audit-metrics">
                  {result.metrics.map((metric) => (
                    <div className="content-audit-metric" key={metric.label}>
                      <div><span>{metric.label}</span><strong>{metric.value}</strong></div>
                      <div className="content-audit-bar"><i style={{ width: `${(metric.points / metric.max) * 100}%` }} /></div>
                      <small>{metric.points} / {metric.max} pkt</small>
                    </div>
                  ))}
                </div>
              </section>

              <section className="content-audit-panel">
                <h2>Co działa dobrze</h2>
                {result.positives.length ? (
                  <ul className="content-audit-list is-positive">
                    {result.positives.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                ) : <p className="content-audit-empty">Nie znaleźliśmy jeszcze mocnych elementów w tej analizie.</p>}

                <h2 className="content-audit-list-heading">Co poprawić najpierw</h2>
                <ul className="content-audit-list is-action">
                  {result.recommendations.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </section>
            </div>
          </div>
        </section>
      )}

      <section className="content-audit-how">
        <div className="container">
          <span className="content-audit-kicker">JAK LICZYMY WYNIK</span>
          <h2>Praktyczna ocena optymalizacji on-page</h2>
          <div className="content-audit-how-grid">
            <article><strong>25 pkt</strong><h3>Fraza kluczowa</h3><p>Tytuł, H1, meta description, początek tekstu i naturalne użycie w treści.</p></article>
            <article><strong>30 pkt</strong><h3>Struktura</h3><p>Długość tekstu, nagłówki, akapity i łatwość skanowania treści.</p></article>
            <article><strong>25 pkt</strong><h3>Elementy on-page</h3><p>Title, description, H1, canonical, indeksowalność i opisy obrazów.</p></article>
            <article><strong>20 pkt</strong><h3>Użyteczność</h3><p>Rozwinięcie tematu, linkowanie i elementy pomocne dla użytkownika.</p></article>
          </div>
        </div>
      </section>
    </main>
  );
}
