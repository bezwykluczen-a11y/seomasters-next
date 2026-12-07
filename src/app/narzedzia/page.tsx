import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Narzędzia SEO',
  description: 'Darmowe narzędzia SEO: sprawdź pozycje w Google i podstawowe elementy contentu swojej strony.',
};

export default function NarzedziaPage() {
  return (
    <>
      <style>{`
        .tools-hero {
          background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
          padding: 4rem 1.5rem;
          text-align: center;
          color: white;
        }
        .tools-hero h1 {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 800;
          margin-bottom: 1rem;
        }
        .tools-hero p {
          font-size: 1.125rem;
          color: #94a3b8;
          max-width: 600px;
          margin: 0 auto;
        }
        .tools-grid {
          max-width: 1100px;
          margin: 4rem auto;
          padding: 0 1.5rem;
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 1.5rem;
        }
        .tool-card {
          background: #fff;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 2rem;
          text-decoration: none;
          color: inherit;
          transition: box-shadow 0.2s, transform 0.2s;
          display: block;
        }
        .tool-card:hover {
          box-shadow: 0 8px 30px rgba(0,0,0,0.1);
          transform: translateY(-2px);
        }
        .tool-icon {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }
        .tool-card h2 {
          font-size: 1.25rem;
          font-weight: 700;
          color: #111827;
          margin-bottom: 0.5rem;
        }
        .tool-card p {
          font-size: 0.9375rem;
          color: #6b7280;
          line-height: 1.6;
          margin-bottom: 1.25rem;
        }
        .tool-badge {
          display: inline-block;
          background: #f0fdf4;
          color: #16a34a;
          font-size: 0.75rem;
          font-weight: 600;
          padding: 0.25rem 0.75rem;
          border-radius: 9999px;
          border: 1px solid #bbf7d0;
        }
      `}</style>

      <div className="tools-hero">
        <h1>🛠️ Narzędzia SEO</h1>
        <p>Darmowe narzędzia dla właścicieli stron i specjalistów SEO. Sprawdź pozycje, analizuj konkurencję i optymalizuj swoją stronę.</p>
      </div>

      <div className="tools-grid">
        <a href="/narzedzia/sprawdzanie-pozycji" className="tool-card">
          <div className="tool-icon">📊</div>
          <h2>Sprawdzanie pozycji w Google</h2>
          <p>Wpisz domenę i listę fraz, aby sprawdzić na których pozycjach pojawia się Twoja strona w wynikach Google.</p>
          <span className="tool-badge">✓ Darmowe</span>
        </a>
        <a href="/narzedzia/analiza-contentu" className="tool-card">
          <div className="tool-icon">✍️</div>
          <h2>Bezpłatna analiza contentu</h2>
          <p>Sprawdź podstawowe elementy treści, nagłówki i metadane swojej strony, a następnie przejrzyj konkretne wskazówki do poprawy.</p>
          <span className="tool-badge">✓ Darmowe</span>
        </a>
      </div>
    </>
  );
}
