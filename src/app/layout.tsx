import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'SEOMASTERS – Profesjonalne pozycjonowanie stron internetowych',
    template: '%s | SEOMASTERS',
  },
  description: 'Agencja SEO SEOMASTERS – pozycjonowanie stron, audyty SEO, content marketing, kampanie Google Ads. Zaufaj specjalistom i zyskaj nowych klientów.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pl">
      <body>
        <header className="site-header">
          <div className="container">
            <a href="/" className="logo">
              <img
                src="https://cms.seomasters.com.pl/wp-content/uploads/2025/04/logo-seomasters.png"
                alt="SEOMASTERS"
                style={{ height: '50px', width: 'auto' }}
              />
            </a>
            <nav>
              <a href="/">Strona główna</a>
              <a href="/blog">Blog</a>
              <a href="/uslugi">Usługi</a>
              <a href="/narzedzia">Narzędzia</a>
              <a href="/kontakt">Kontakt</a>
            </nav>
            <a href="/kontakt" className="btn-header">Bezpłatna wycena</a>
          </div>
        </header>

        <main>{children}</main>

        <footer className="site-footer">
          <div className="container">
            <div className="footer-grid">
              <div>
                <a href="/" className="logo">
                  <img
                    src="https://cms.seomasters.com.pl/wp-content/uploads/2025/04/logo-seomasters.png"
                    alt="SEOMASTERS"
                    style={{ height: '45px', width: 'auto' }}
                  />
                </a>
                <p>Agencja SEO Wałbrzych<br />+48 536 062 842<br />biuro@seomasters.com.pl</p>
              </div>
              <div>
                <h4>Usługi</h4>
                <a href="/uslugi">Pozycjonowanie stron</a>
                <a href="/uslugi">Audyty SEO</a>
                <a href="/tworzenie-stron-internetowych">Tworzenie stron internetowych</a>
                <a href="/narzedzia/analiza-contentu">Bezpłatna analiza contentu</a>
              </div>
              <div>
                <h4>Firma</h4>
                <a href="/o-nas">O nas</a>
                <a href="/blog">Blog</a>
                <a href="/narzedzia">Narzędzia</a>
                <a href="/kontakt">Kontakt</a>
              </div>
            </div>
            <div className="footer-bottom">
              <p>© {new Date().getFullYear()} SEOMASTERS. Wszelkie prawa zastrzeżone.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
