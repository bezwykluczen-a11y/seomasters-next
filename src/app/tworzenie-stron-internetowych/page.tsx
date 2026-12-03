import Link from 'next/link';

export const metadata = {
  title: 'Strony internetowe dla żłobków i przedszkoli | SEOMASTERS',
  description: 'Profesjonalne strony internetowe Next.js dla żłobków i przedszkoli. Widoczność w Google, panel do edycji treści, zgodność z RODO. Sprawdź ofertę.',
};

const features = [
  { title: 'Szybkość ładowania', desc: 'Strony tworzymy w Next.js. SSG i SSR dobieramy do treści oraz funkcji placówki, żeby rodzic szybko znalazł potrzebne informacje.', items: ['Wydajne renderowanie', 'Dobre doświadczenie na telefonie'] },
  { title: 'Lokalne SEO', desc: 'Przygotowujemy strukturę strony pod zapytania rodziców szukających opieki w swojej okolicy.', items: ['„Przedszkole [miasto]”', '„Żłobek [miasto]”'] },
  { title: 'Panel do edycji treści', desc: 'Możesz samodzielnie aktualizować informacje, gdy oferta placówki się zmienia.', items: ['Aktualności i jadłospis', 'Galeria i informacje organizacyjne'] },
  { title: 'Bezpieczeństwo i RODO', desc: 'Uwzględniamy bezpieczne formularze oraz potrzebne informacje o prywatności i przetwarzaniu danych.', items: ['Polityka prywatności', 'Przemyślany zakres zbieranych danych'] },
];

const useCases = [
  { tag: 'DZIECI 0–3 LATA', title: 'Żłobki', desc: 'Strona przedstawia opiekę, warunki pobytu i zasady zapisów rodzicom szukającym miejsca dla najmłodszych dzieci.' },
  { tag: 'DZIECI 3–6 LAT', title: 'Przedszkola', desc: 'Pokaż program, kadrę, codzienną organizację oraz informacje ważne podczas rekrutacji.' },
];

const functions = ['Aktualności i wydarzenia', 'Jadłospis', 'Galeria zdjęć', 'Kadra pedagogiczna', 'Rekrutacja i zapisy', 'Kontakt z mapą', 'Dokumenty do pobrania (statut, regulamin)', 'RODO i polityka prywatności'];

export default function TworzenieStronPage() {
  return (
    <div className="tworzenie-stron-page">
      <section className="tsp-hero">
        <div className="container">
          <span className="tsp-label">STRONY NEXT.JS DLA PLACÓWEK</span>
          <h1>Strony internetowe dla żłobków i przedszkoli</h1>
          <p className="tsp-hero-sub">Profesjonalna strona Next.js dla Twojej placówki — z myślą o rodzicach, którzy szukają miejsca dla swojego dziecka.</p>
          <div className="tsp-hero-ctas"><Link href="/kontakt" className="tsp-btn-primary">Porozmawiajmy o stronie</Link></div>
        </div>
      </section>

      <section className="tsp-section">
        <div className="container">
          <span className="tsp-label">WIDOCZNOŚĆ PLACÓWKI</span>
          <h2>Dlaczego żłobki i przedszkola potrzebują nowoczesnej strony?</h2>
          <div className="tsp-two-col">
            <div><p>Rodzice szukają placówek w Google i chcą szybko sprawdzić lokalizację, ofertę, kadrę oraz zasady rekrutacji. Wiele żłobków i przedszkoli ma przestarzałe strony albo opiera komunikację wyłącznie na profilu Facebook.</p></div>
            <div><p>Czytelna strona w Next.js pozwala zebrać ważne informacje w jednym miejscu i wyróżnić placówkę w lokalnych wynikach wyszukiwania. To przewaga konkurencyjna i wygodny punkt kontaktu dla rodziców.</p></div>
          </div>
        </div>
      </section>

      <section className="tsp-section tsp-section-alt">
        <div className="container">
          <span className="tsp-label">TECHNOLOGIA I KORZYŚCI</span>
          <h2>Co zyskujesz dzięki stronie Next.js?</h2>
          <div className="tsp-features-grid">
            {features.map((feature) => <article className="tsp-feature-card" key={feature.title}><h3>{feature.title}</h3><p>{feature.desc}</p><ul>{feature.items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}
          </div>
        </div>
      </section>

      <section className="tsp-section">
        <div className="container">
          <span className="tsp-label">DLA KOGO</span>
          <h2>Strony dla żłobków i przedszkoli</h2>
          <div className="tsp-usecases">{useCases.map((item) => <article className="tsp-usecase" key={item.title}><span className="tsp-usecase-tag">{item.tag}</span><h3>{item.title}</h3><p>{item.desc}</p></article>)}</div>
        </div>
      </section>

      <section className="tsp-section tsp-section-alt">
        <div className="container">
          <span className="tsp-label">FUNKCJE STRONY</span>
          <h2>Co zawiera strona dla placówki?</h2>
          <p className="tsp-section-sub">Zakres dopasujemy do organizacji placówki. Stronę przygotujemy w Next.js, z informacjami potrzebnymi rodzicom i zespołowi.</p>
          <ul className="tsp-function-list">{functions.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>

      <section className="tsp-section">
        <div className="container">
          <span className="tsp-label">JASNY PROCES</span>
          <h2>Jak wygląda współpraca?</h2>
          <div className="tsp-usecases tsp-process-grid">
            <article className="tsp-usecase"><span className="tsp-usecase-tag">KROK 1</span><h3>Konsultacja i materiały</h3><p>Ustalamy potrzeby placówki, strukturę strony i zbieramy treści, zdjęcia oraz dokumenty.</p></article>
            <article className="tsp-usecase"><span className="tsp-usecase-tag">KROK 2</span><h3>Projekt i wdrożenie</h3><p>Projektujemy i wdrażamy stronę w Next.js. Typowy czas realizacji to 2–4 tygodnie od ustalenia zakresu i otrzymania materiałów.</p></article>
            <article className="tsp-usecase"><span className="tsp-usecase-tag">KROK 3</span><h3>Szkolenie i wsparcie</h3><p>Pokazujemy, jak edytować treści, i przekazujemy informacje o dalszym wsparciu technicznym.</p></article>
          </div>
        </div>
      </section>

      <section className="tsp-section tsp-section-alt">
        <div className="container">
          <span className="tsp-label">FAQ</span>
          <h2>Najczęstsze pytania</h2>
          <div className="tsp-faq-grid">
            <article><h3>Czy strona będzie widoczna w Google?</h3><p>Przygotujemy techniczne podstawy SEO i lokalną strukturę treści. Widoczność zależy również od konkurencji, treści i dalszych działań.</p></article>
            <article><h3>Czy mogę sam edytować treści?</h3><p>Tak. Możemy wdrożyć panel CMS do aktualności, jadłospisu i galerii. Zakres edycji ustalamy przed wdrożeniem strony Next.js.</p></article>
            <article><h3>Ile trwa wdrożenie?</h3><p>Zwykle 2–4 tygodnie od ustalenia zakresu i otrzymania materiałów. Termin potwierdzamy po konsultacji.</p></article>
            <article><h3>Czy strona jest zgodna z RODO?</h3><p>Przygotujemy elementy techniczne i strony informacyjne potrzebne do obsługi prywatności. Placówka określa cele i podstawy przetwarzania danych.</p></article>
          </div>
        </div>
      </section>

      <section className="tsp-cta">
        <div className="container">
          <h2>Chcesz, żeby Twoja placówka wyróżniała się w Google? Porozmawiajmy.</h2>
          <p>Przygotujemy stronę Next.js dopasowaną do żłobka lub przedszkola.</p>
          <Link href="/kontakt" className="tsp-btn-primary">Przejdź do kontaktu</Link>
        </div>
      </section>
    </div>
  );
}
