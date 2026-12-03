import type { Metadata } from 'next';
import './globals.css';
import SiteNav from './site-nav';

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
            <SiteNav />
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
                <div className="footer-company-data">
                  <span>HBWA SPÓŁKA Z OGRANICZONĄ ODPOWIEDZIALNOŚCIĄ</span>
                  <span>Św. Mikołaja 8 / 11, 50-125 Wrocław</span>
                  <span>NIP 8863032168 · REGON 528048541</span>
                  <a href="tel:+48536062842">+48 536 062 842</a>
                  <a href="mailto:biuro@seomasters.com.pl">biuro@seomasters.com.pl</a>
                </div>
              </div>
              <div>
                <h2 className="footer-heading">Usługi</h2>
                <a href="/uslugi">Pozycjonowanie stron</a>
                <a href="/uslugi">Audyty SEO</a>
                <a href="/tworzenie-stron-internetowych">Strony internetowe dla przedszkoli</a>
                <a href="/narzedzia/analiza-contentu">Bezpłatna analiza contentu</a>
              </div>
              <div>
                <h2 className="footer-heading">Firma</h2>
                <a href="/o-nas">O nas</a>
                <a href="/blog">Blog</a>
                <a href="/narzedzia">Narzędzia</a>
                <a href="/kontakt">Kontakt</a>
                <a href="/polityka-prywatnosci">Polityka prywatności</a>
              </div>
            </div>
            <div className="footer-bottom">
              <p>© {new Date().getFullYear()} HBWA SPÓŁKA Z OGRANICZONĄ ODPOWIEDZIALNOŚCIĄ (SEOMASTERS). Wszelkie prawa zastrzeżone.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
