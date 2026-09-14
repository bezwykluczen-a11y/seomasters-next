'use client';

import { useState } from 'react';

type Result = {
  keyword: string;
  position: number | null;
  foundUrl: string | null;
};

export default function SprawdzaniePozycjiPage() {
  const [domain, setDomain] = useState('');
  const [keywords, setKeywords] = useState('');
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [checkedAt, setCheckedAt] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setResults([]);

    const kwList = keywords.split('\n').map(k => k.trim()).filter(Boolean);
    if (!domain) return setError('Podaj domenę.');
    if (kwList.length === 0) return setError('Podaj przynajmniej jedną frazę.');
    if (kwList.length > 20) return setError('Maksymalnie 20 fraz naraz.');

    setLoading(true);
    try {
      const res = await fetch('/api/rank-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ domain, keywords: kwList }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setResults(data.results);
      setCheckedAt(new Date(data.checkedAt).toLocaleString('pl-PL'));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Błąd podczas sprawdzania.');
    } finally {
      setLoading(false);
    }
  }

  const found = results.filter(r => r.position !== null);
  const notFound = results.filter(r => r.position === null);

  return (
    <>
      <style>{`
        .rk-hero {
          background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
          padding: 3.5rem 1.5rem 2.5rem;
          text-align: center;
          color: white;
        }
        .rk-hero h1 { font-size: clamp(1.75rem, 4vw, 2.75rem); font-weight: 800; margin-bottom: 0.75rem; }
        .rk-hero p { color: #94a3b8; font-size: 1.0625rem; max-width: 580px; margin: 0 auto; }

        .rk-wrapper { max-width: 860px; margin: 0 auto; padding: 3rem 1.5rem 5rem; }

        .rk-form { background: #fff; border: 1px solid #e5e7eb; border-radius: 14px; padding: 2rem; margin-bottom: 2.5rem; box-shadow: 0 2px 12px rgba(0,0,0,0.06); }
        .rk-form label { display: block; font-weight: 600; color: #374151; margin-bottom: 0.4rem; font-size: 0.9375rem; }
        .rk-form input, .rk-form textarea {
          width: 100%; padding: 0.75rem 1rem; border: 1px solid #d1d5db;
          border-radius: 8px; font-size: 1rem; color: #111827;
          transition: border-color 0.15s; margin-bottom: 1.25rem;
          font-family: inherit;
        }
        .rk-form input:focus, .rk-form textarea:focus { outline: none; border-color: #f97316; }
        .rk-form textarea { resize: vertical; min-height: 140px; }
        .rk-hint { font-size: 0.8125rem; color: #9ca3af; margin-top: -1rem; margin-bottom: 1.25rem; }
        .rk-btn {
          width: 100%; padding: 0.875rem; background: #f97316; color: white;
          border: none; border-radius: 8px; font-size: 1rem; font-weight: 700;
          cursor: pointer; transition: background 0.15s;
        }
        .rk-btn:hover:not(:disabled) { background: #ea6808; }
        .rk-btn:disabled { background: #fdba74; cursor: not-allowed; }

        .rk-error { background: #fef2f2; color: #dc2626; padding: 0.875rem 1rem; border-radius: 8px; margin-bottom: 1.5rem; font-size: 0.9375rem; }

        .rk-stats { display: flex; gap: 1rem; margin-bottom: 1.5rem; flex-wrap: wrap; }
        .rk-stat { background: #fff; border: 1px solid #e5e7eb; border-radius: 10px; padding: 1rem 1.5rem; flex: 1; min-width: 140px; text-align: center; }
        .rk-stat-num { font-size: 2rem; font-weight: 800; color: #f97316; }
        .rk-stat-label { font-size: 0.8125rem; color: #6b7280; margin-top: 0.25rem; }

        .rk-table-wrap { background: #fff; border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden; }
        .rk-table { width: 100%; border-collapse: collapse; font-size: 0.9375rem; }
        .rk-table th { background: #f9fafb; padding: 0.875rem 1rem; text-align: left; font-weight: 700; color: #374151; border-bottom: 2px solid #e5e7eb; }
        .rk-table td { padding: 0.875rem 1rem; border-bottom: 1px solid #f3f4f6; color: #374151; }
        .rk-table tr:last-child td { border-bottom: none; }
        .rk-table tr:hover td { background: #fafafa; }

        .pos-badge {
          display: inline-flex; align-items: center; justify-content: center;
          width: 36px; height: 36px; border-radius: 8px; font-weight: 800; font-size: 0.875rem;
        }
        .pos-top3 { background: #fef9c3; color: #854d0e; }
        .pos-top10 { background: #dcfce7; color: #166534; }
        .pos-top30 { background: #dbeafe; color: #1e40af; }
        .pos-rest { background: #f3f4f6; color: #374151; }
        .pos-none { color: #9ca3af; font-size: 0.875rem; }

        .rk-url { font-size: 0.8125rem; color: #6b7280; max-width: 300px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .rk-url a { color: #f97316; text-decoration: none; }
        .rk-url a:hover { text-decoration: underline; }

        .rk-meta { font-size: 0.8125rem; color: #9ca3af; margin-top: 1rem; text-align: right; }
        .rk-disclaimer { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 1rem; margin-top: 2rem; font-size: 0.8125rem; color: #64748b; line-height: 1.6; }

        .loading-dots::after { content: ''; animation: dots 1.2s steps(3, end) infinite; }
        @keyframes dots { 0%,20%{content:'.'} 40%{content:'..'} 60%,100%{content:'...'} }

        @media (max-width: 640px) {
          .rk-table th:nth-child(3), .rk-table td:nth-child(3) { display: none; }
        }
      `}</style>

      <div className="rk-hero">
        <h1>📊 Sprawdzanie pozycji w Google</h1>
        <p>Wpisz domenę i listę fraz, aby sprawdzić na których pozycjach pojawia się Twoja strona w wynikach wyszukiwania.</p>
      </div>

      <div className="rk-wrapper">
        <form className="rk-form" onSubmit={handleSubmit}>
          <label htmlFor="domain">Domena</label>
          <input
            id="domain"
            type="text"
            placeholder="np. twojadomena.pl"
            value={domain}
            onChange={e => setDomain(e.target.value)}
          />

          <label htmlFor="keywords">Frazy kluczowe</label>
          <textarea
            id="keywords"
            placeholder={"pozycjonowanie wrocław\nagencja seo\naudyt seo"}
            value={keywords}
            onChange={e => setKeywords(e.target.value)}
          />
          <p className="rk-hint">Jedna fraza w linii, maksymalnie 20 fraz.</p>

          <button type="submit" className="rk-btn" disabled={loading}>
            {loading ? <span className="loading-dots">Sprawdzam pozycje</span> : '🔍 Sprawdź pozycje'}
          </button>
        </form>

        {error && <div className="rk-error">⚠️ {error}</div>}

        {results.length > 0 && (
          <>
            <div className="rk-stats">
              <div className="rk-stat">
                <div className="rk-stat-num">{results.length}</div>
                <div className="rk-stat-label">Sprawdzonych fraz</div>
              </div>
              <div className="rk-stat">
                <div className="rk-stat-num">{found.length}</div>
                <div className="rk-stat-label">Znalezionych w TOP100</div>
              </div>
              <div className="rk-stat">
                <div className="rk-stat-num">{found.filter(r => (r.position ?? 0) <= 10).length}</div>
                <div className="rk-stat-label">W TOP10</div>
              </div>
              <div className="rk-stat">
                <div className="rk-stat-num">{notFound.length}</div>
                <div className="rk-stat-label">Poza TOP100</div>
              </div>
            </div>

            <div className="rk-table-wrap">
              <table className="rk-table">
                <thead>
                  <tr>
                    <th>Fraza</th>
                    <th>Pozycja</th>
                    <th>URL</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((r, i) => (
                    <tr key={i}>
                      <td><strong>{r.keyword}</strong></td>
                      <td>
                        {r.position ? (
                          <span className={`pos-badge ${r.position <= 3 ? 'pos-top3' : r.position <= 10 ? 'pos-top10' : r.position <= 30 ? 'pos-top30' : 'pos-rest'}`}>
                            {r.position}
                          </span>
                        ) : (
                          <span className="pos-none">—</span>
                        )}
                      </td>
                      <td>
                        <div className="rk-url">
                          {r.foundUrl ? <a href={r.foundUrl} target="_blank" rel="noopener noreferrer">{r.foundUrl}</a> : '—'}
                        </div>
                      </td>
                      <td>
                        {r.position
                          ? r.position <= 10 ? '🟢 TOP10' : r.position <= 30 ? '🔵 TOP30' : '⚪ TOP100'
                          : '🔴 Poza TOP100'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="rk-meta">Sprawdzono: {checkedAt} · Wyniki dla Google.pl</p>

            <div className="rk-disclaimer">
              ℹ️ <strong>Disclaimer:</strong> Pozycje są orientacyjne i mogą się różnić w zależności od lokalizacji, historii wyszukiwania, urządzenia oraz personalizacji wyników Google. Traktuj je jako punkt odniesienia, nie jako wartości absolutne.
            </div>
          </>
        )}
      </div>
    </>
  );
}
