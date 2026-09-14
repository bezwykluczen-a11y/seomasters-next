import Link from 'next/link';

export const metadata = {
  title: 'Tworzenie stron internetowych | SEOMASTERS',
  description:
    'Projektujemy i budujemy szybkie, nowoczesne strony internetowe w Next.js. Headless WordPress, SSR, SSG i ISR. Sprawdź naszą ofertę tworzenia stron www.',
};

const features = [
  {
    title: 'Server-Side Rendering (SSR)',
    desc: 'Strony renderowane po stronie serwera przy każdym zapytaniu. Idealne dla treści dynamicznych — sklepy, aplikacje, panele klienta.',
    items: ['Zawsze aktualne dane', 'Doskonała indeksacja Google', 'Personalizacja per użytkownik'],
  },
  {
    title: 'Static Site Generation (SSG)',
    desc: 'Strony generowane w momencie buildu i serwowane z CDN. Zerowe opóźnienia, idealne dla stron firmowych i landing pages.',
    items: ['Czas ładowania poniżej 1s', 'Globalne CDN', 'Odporność na przeciążenia'],
  },
  {
    title: 'Incremental Static Regeneration',
    desc: 'Najlepsze z obu światów — strony statyczne, które automatycznie aktualizują się w tle bez pełnego rebuildu.',
    items: ['Automatyczna aktualizacja treści', 'Statyczna wydajność', 'Bez przebudowy strony'],
  },
  {
    title: 'SEO bez kompromisów',
    desc: 'Pełna kontrola nad meta tagami, Open Graph, JSON-LD i strukturą URL. Prawidłowy HTML gotowy do indeksowania.',
    items: ['Pre-rendered HTML', 'Pełne meta tagi i OG', 'Schema markup JSON-LD'],
  },
  {
    title: 'App Router i Server Components',
    desc: 'Nowoczesna architektura Next.js z App Router i React Server Components — mniej JavaScript, szybszy czas do interaktywności.',
    items: ['Mniej JS po stronie klienta', 'Szybszy Time to Interactive', 'Streaming UI'],
  },
  {
    title: 'TypeScript i jakość kodu',
    desc: 'Każdy projekt piszemy w TypeScript. Statyczne typowanie eliminuje błędy przed uruchomieniem i ułatwia utrzymanie.',
    items: ['Brak błędów typowania', 'Łatwiejszy maintenance', 'Bezpieczny refactoring'],
  },
];

const useCases = [
  {
    tag: 'SSG',
    title: 'Strona firmowa premium',
    desc: 'Firma potrzebuje strony reprezentacyjnej z animacjami, doskonałymi wynikami PageSpeed i pełną kontrolą nad designem. Treści rzadko się zmieniają — idealny kandydat na pure Next.js.',
  },
  {
    tag: 'SSG + ISR',
    title: 'Headless WordPress',
    desc: 'Edytujesz treści w WordPress, a frontend działa w Next.js. Połączenie wygody CMS z wydajnością statycznych stron. Idealne gdy masz blog lub regularnie zmieniasz treści.',
  },
  {
    tag: 'SSR',
    title: 'Aplikacja webowa z auth',
    desc: 'Platforma SaaS, panel klienta, narzędzie online — Next.js obsługuje uwierzytelnianie, routing, API routes i server actions w jednym frameworku.',
  },
  {
    tag: 'SSG + ISR',
    title: 'E-commerce z dużym katalogiem',
    desc: 'Sklep z tysiącami produktów, gdzie każda podstrona produktu musi ładować się błyskawicznie i być w pełni indeksowana przez Google.',
  },
];

const techStack = [
  'Next.js 15',
  'React 19',
  'TypeScript',
  'App Router + Server Components',
  'Vercel / VPS',
  'WordPress REST API',
];

export default function TworzenieStronPage() {
  return (
    <div className="tworzenie-stron-page">
      {/* HERO */}
      <section className="tsp-hero">
        <div className="container">
          <span className="tsp-label">TWORZENIE STRON INTERNETOWYCH</span>
          <h1>
            Strony internetowe, które ładują się błyskawicznie i{' '}
            <em>sprzedają</em>
          </h1>
          <p className="tsp-hero-sub">
            Budujemy nowoczesne strony w Next.js — technologii, która łączy
            wydajność statycznych stron z możliwościami dynamicznych aplikacji.
            Twoja strona będzie szybka, bezpieczna i zoptymalizowana pod SEO.
          </p>
          <div className="tsp-hero-ctas">
            <Link href="/kontakt" className="tsp-btn-primary">
              Bezpłatna wycena
            </Link>
            <Link href="#jakosc" className="tsp-btn-secondary">
              Zobacz co oferujemy ↓
            </Link>
          </div>
        </div>
      </section>

      {/* DLACZEGO SZYBKOŚĆ */}
      <section className="tsp-section">
        <div className="container">
          <span className="tsp-label">DLACZEGO SZYBKOŚĆ MA ZNACZENIE</span>
          <h2>Wolna strona = tracisz klientów zanim Cię zobaczą</h2>
          <div className="tsp-two-col">
            <div>
              <p>
                Google Core Web Vitals to czynnik rankingowy od 2021 roku. To
                nie trend — to fakt wbudowany w algorytm. Strona, która ładuje
                się wolno, spada w wynikach, bo Google nagradza szybkość jako
                wskaźnik jakości.
              </p>
              <p>
                Twoja wolna strona to nie problem techniczny. To problem
                biznesowy.
              </p>
            </div>
            <div>
              <p>
                53% użytkowników mobilnych opuszcza stronę po 3 sekundach.
                Każda sekunda opóźnienia to mierzone przez Google i Amazon
                spadki konwersji o kilka procent. W polskim B2B, gdzie ponad
                połowa ruchu pochodzi z mobile, strona ładująca się 5–7 sekund
                aktywnie odpycha klientów.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* NEXT.JS VS HEADLESS WP */}
      <section className="tsp-section tsp-section-alt">
        <div className="container">
          <span className="tsp-label">WAŻNY WYBÓR</span>
          <h2>Next.js (bez CMS) vs Headless WordPress — co wybrać?</h2>
          <div className="tsp-compare">
            <div className="tsp-compare-card">
              <span className="tsp-compare-tag">PURE NEXT.JS</span>
              <h3>Developer ogarnia wszystko</h3>
              <p>
                Nie logujesz się do żadnego panelu. Każda zmiana treści
                przechodzi przez developera — version control, code review,
                zero przypadkowych błędów. To feature, szczególnie gdy Twoja
                strona jest wizytówką, nie blogiem.
              </p>
              <ul>
                <li>Treści zmieniają się rzadko</li>
                <li>Priorytet: wydajność i design</li>
                <li>Masz developera na callzie</li>
                <li>Strona firmowa, portfolio, landing page</li>
              </ul>
            </div>
            <div className="tsp-compare-card">
              <span className="tsp-compare-tag">HEADLESS WP + NEXT.JS</span>
              <h3>Ty piszesz, developer nie jest potrzebny</h3>
              <p>
                Logujesz się do WordPress jak zawsze — dodajesz artykuły,
                aktualizujesz ofertę. Twoja strona ładuje się jako Next.js, ale
                content zarządzasz samodzielnie bez kontaktu z kodem.
              </p>
              <ul>
                <li>Blog firmowy z regularnymi wpisami</li>
                <li>Marketing team bez developera</li>
                <li>Duża ilość zmieniającego się contentu</li>
                <li>Edytor treści dostępny dla całego zespołu</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CO DAJE NEXT.JS */}
      <section className="tsp-section" id="jakosc">
        <div className="container">
          <span className="tsp-label">MOŻLIWOŚCI</span>
          <h2>Co daje Next.js?</h2>
          <p className="tsp-section-sub">
            Next.js to framework na bazie React stworzony przez Vercel. Łączy
            najlepsze cechy statycznych stron z możliwościami dynamicznych
            aplikacji.
          </p>
          <div className="tsp-features-grid">
            {features.map((f) => (
              <div className="tsp-feature-card" key={f.title}>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
                <ul>
                  {f.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KIEDY NEXT.JS */}
      <section className="tsp-section tsp-section-alt">
        <div className="container">
          <span className="tsp-label">ZASTOSOWANIA</span>
          <h2>Kiedy wybieramy Next.js?</h2>
          <div className="tsp-usecases">
            {useCases.map((uc) => (
              <div className="tsp-usecase" key={uc.title}>
                <span className="tsp-usecase-tag">{uc.tag}</span>
                <h3>{uc.title}</h3>
                <p>{uc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section className="tsp-section">
        <div className="container">
          <span className="tsp-label">TECH STACK</span>
          <h2>Technologie, których używamy</h2>
          <div className="tsp-tech-list">
            {techStack.map((t) => (
              <span className="tsp-tech-item" key={t}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* DOWÓD */}
      <section className="tsp-section tsp-section-alt">
        <div className="container">
          <span className="tsp-label">DOWÓD WŁASNY</span>
          <h2>Ta strona działa na Next.js — wyniki są realne</h2>
          <p className="tsp-section-sub">
            seomasters.com.pl to nie demo. To produkcja. PageSpeed 90+, TTFB
            poniżej 300ms, LCP poniżej 2s — to rzeczywiste wyniki z Google
            Search Console i PageSpeed Insights.
          </p>
          <div className="tsp-proof-grid">
            <div className="tsp-proof-item">
              <span className="tsp-proof-number">90+</span>
              <span className="tsp-proof-label">PageSpeed Score</span>
            </div>
            <div className="tsp-proof-item">
              <span className="tsp-proof-number">&lt;300ms</span>
              <span className="tsp-proof-label">TTFB produkcja</span>
            </div>
            <div className="tsp-proof-item">
              <span className="tsp-proof-number">&lt;2s</span>
              <span className="tsp-proof-label">LCP na mobile</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="tsp-cta">
        <div className="container">
          <h2>Porozmawiajmy o Twoim projekcie</h2>
          <p>
            Powiedz nam, co chcesz zbudować. Omówimy zakres, technologię i
            harmonogram.
          </p>
          <Link href="/kontakt" className="tsp-btn-primary">
            Skontaktuj się z nami
          </Link>
        </div>
      </section>
    </div>
  );
}
