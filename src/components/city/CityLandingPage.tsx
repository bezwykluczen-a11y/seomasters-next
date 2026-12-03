import Link from 'next/link';
import type { City } from '@/lib/cities';
import { cityPath, cityUrl, getPublishedCityByName } from '@/lib/cities';

type Props = {
  city: City;
};

const qualityPoints = [
  {
    title: 'Architektura informacji',
    text: 'Najpierw porządkujemy ofertę, grupujemy usługi i ustalamy, co użytkownik ma wiedzieć na każdym etapie. Dopiero potem projektujemy widoki.',
  },
  {
    title: 'Czytelna oferta',
    text: 'Klient powinien w kilka sekund zrozumieć, czym firma się zajmuje, dla kogo pracuje i jaki jest następny krok. Unikamy ogólników i ukrywania ważnych informacji.',
  },
  {
    title: 'UX/UI dopasowane do branży',
    text: 'Inaczej projektuje się stronę producenta, inaczej gabinetu, a inaczej sklepu. Układ, nawigacja i sposób prezentacji danych wynikają z realnych decyzji klientów.',
  },
  {
    title: 'Ścieżka do kontaktu',
    text: 'Formularz, telefon i e-mail są widoczne w miejscach, w których użytkownik ich szuka. Ścieżka nie kończy się na stronie głównej — prowadzimy ją przez ofertę i dowody zaufania.',
  },
  {
    title: 'Formularze i zapytania',
    text: 'Projektujemy formularze tak, aby zbierały informacje potrzebne do wyceny, ale nie zniechęcały nadmiarem pól. Uwzględniamy obsługę błędów i informacje o prywatności.',
  },
  {
    title: 'Realizacje i doświadczenie',
    text: 'Pokazujemy potwierdzone projekty, zakres pracy i sposób myślenia o rozwiązaniach. Nie wymyślamy lokalnych referencji ani nie przypisujemy realizacji do miast bez podstawy.',
  },
  {
    title: 'Wersja mobilna',
    text: 'Strona jest projektowana od początku z myślą o telefonach: czytelne przyciski, krótkie akapity, dobrze działające formularze i brak wymuszania poziomego przewijania.',
  },
];

const technologyCards = [
  {
    name: 'WordPress',
    tag: 'CMS dla redakcji',
    text: 'Sprawdza się, gdy zespół chce samodzielnie publikować treści, aktualizować ofertę i zarządzać podstronami bez udziału programisty.',
    href: '/uslugi/strony-wordpress',
  },
  {
    name: 'Headless WordPress',
    tag: 'CMS + nowoczesny frontend',
    text: 'WordPress zostaje panelem redakcyjnym, a warstwa prezentacji działa w Next.js lub Astro. Rozwiązanie dla firm, które chcą zachować wygodę edycji i zyskać swobodę w budowie interfejsu.',
    href: '/uslugi/strony-headless-wordpress',
  },
  {
    name: 'Next.js i Astro',
    tag: ' Wydajny frontend',
    text: 'Wybieramy, gdy liczą się szybkość, kontrola nad renderowaniem i możliwość rozbudowy o funkcje aplikacyjne. Dobór zależy od treści, integracji i planów rozwoju.',
    href: '/uslugi/migracja-wordpress-do-nextjs-astro',
  },
  {
    name: 'Nuxt',
    tag: 'Ekosystem Vue',
    text: 'Dobre rozwiązanie dla serwisów i aplikacji opartych na Vue, szczególnie gdy zespół lub istniejące systemy już korzystają z tego ekosystemu.',
    href: '/uslugi/strony-internetowe-nuxt',
  },
];

const features = [
  ['Formularze i zapytania', 'Formularz kontaktowy, zapytanie o wycenę, zgłoszenie serwisowe lub formularz rekrutacyjny — z jasnym zakresem zbieranych danych.'],
  ['Integracje API', 'Połączenia z CRM, systemem rezerwacji, magazynem, płatnościami lub innym narzędziem, którego używa firma.'],
  ['Rezerwacje i kalendarze', 'Prezentacja terminów, zapisy online i potwierdzenia — dla gabinetów, obiektów noclegowych i firm usługowych.'],
  ['Sklep internetowy', 'Katalog produktów, koszyk, płatności i obsługa zamówień. Zakres ustalamy po analizie asortymentu i procesu sprzedaży.'],
  ['Płatności online', 'Integracja operatora płatności z procesem zamówienia lub zapisu, z uwzględnieniem bezpieczeństwa i informacji dla klienta.'],
  ['Automatyzacje', 'Powiadomienia, przekazywanie zapytań do właściwego działu i porządkowanie powtarzalnych czynności po stronie firmy.'],
  ['Wielojęzyczność', 'Osobne wersje językowe dla klientów zagranicznych, z kontrolą adresów, metadanych i spójnością treści.'],
  ['Dedykowane funkcje', 'Kalkulatory, katalogi, strefy klienta, wyszukiwarki i inne elementy wynikające z modelu biznesowego, a nie z mody.'],
];

const processSteps = [
  ['Rozmowa i analiza potrzeb', 'Ustalamy cel strony, grupę odbiorców, obecną sytuację firmy i ograniczenia. Zbieramy informacje o ofercie, konkurencji i sposobie pozyskiwania klientów.'],
  ['Zakres projektu', 'Porządkujemy funkcje, liczbę widoków, integracje i odpowiedzialności. Na tej podstawie powstaje harmonogram i wycena.'],
  ['Projekt UX/UI', 'Tworzymy strukturę treści i projekt interfejsu. Ustalamy hierarchię informacji, nawigację i wygląd kluczowych widoków.'],
  ['Implementacja', 'Budujemy stronę w wybranej technologii, podłączamy CMS i integracje, przygotowujemy treści oraz metadane.'],
  ['Testy', 'Sprawdzamy działanie na telefonach, tabletach i komputerach, poprawność formularzy, szybkość ładowania i podstawy techniczne.'],
  ['Uruchomienie', 'Publikujemy stronę, konfigurujemy domenę, sprawdzamy indeksowalność i przekierowania, jeśli zmieniamy adresy.'],
  ['Dalszy rozwój', 'Po starcie możemy rozwijać treści, dodawać funkcje i porządkować stronę wraz ze zmianami w firmie.'],
];

const faqItems = [
  {
    q: 'Czy strona internetowa to dobry sposób na reklamę firmy z niewielkiej miejscowości?',
    a: 'Tak. Nawet firmy z niewielkich ośrodków miejskich mogą pozyskiwać klientów z kraju i zagranicy dzięki nowoczesnej i responsywnej stronie internetowej.',
  },
  {
    q: 'Ile kosztuje stworzenie strony internetowej?',
    a: 'Nie obowiązuje jedna stawka dla każdego rodzaju projektu. Ceny najprostszych stron zaczynają się już od 1 tys. zł. Koszt przygotowania strony może się również różnić w zależności od zastosowanej technologii, wielkości witryny i charakteru branży.',
  },
  {
    q: 'Czy można zamówić u Państwa stronę internetową bez konieczności osobistego spotkania?',
    a: 'Współpraca realizowana jest w formie zdalnej, na życzenie również przyjeżdżamy do klienta.',
  },
  {
    q: 'Ile czasu trwa stworzenie strony internetowej?',
    a: 'Czas realizacji zamówienia zależy od wielkości serwisu, zastosowanej technologii i planowanych integracji. Prostsze projekty tworzymy nawet w kilka dni, podczas gdy stworzenie skomplikowanego serwisu może potrwać znacznie dłużej.',
  },
  {
    q: 'Czy witryna będzie responsywna?',
    a: 'Tak. Tworzone strony są dostosowane do urządzeń mobilnych, tabletów i komputerów. Ich wygląd oraz działanie sprawdzamy na różnych rozmiarach ekranu.',
  },
  {
    q: 'Czy klient otrzymuje dostęp do panelu administracyjnego serwisu?',
    a: 'Jeśli projekt przewiduje stworzenie panelu CMS, klient otrzymuje pełne dane dostępowe do serwisu oraz instrukcję, w jaki sposób może korzystać z tego panelu.',
  },
  {
    q: 'Czy możliwa jest rozbudowa serwisu o sklep internetowy?',
    a: 'Możliwość rozbudowy zależy od technologii i architektury serwisu. Już na etapie projektu warto zaplanować możliwość rozbudowy strony o obsługę zamówień i integrację z operatorem płatności.',
  },
  {
    q: 'Czy strona będzie mogła być rozbudowywana?',
    a: 'Oczywiście. Dla naszych klientów tworzymy strony internetowe w technologiach umożliwiających dalszy rozwój serwisu.',
  },
];

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="city-fact">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

export default function CityLandingPage({ city }: Props) {
  const districtLabel = city.isCityCounty
    ? 'miasto na prawach powiatu'
    : `powiat ${city.district}`;

  const faq = faqItems;
  const pageUrl = cityUrl(city.slug);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Tworzenie stron internetowych — ${city.name}`,
    serviceType: 'Tworzenie stron internetowych',
    description: city.metaDescription,
    areaServed: {
      '@type': 'City',
      name: city.name,
      containedInPlace: {
        '@type': 'AdministrativeArea',
        name: city.region,
      },
    },
    provider: {
      '@type': 'Organization',
      name: 'HBWA SPÓŁKA Z OGRANICZONĄ ODPOWIEDZIALNOŚCIĄ',
      url: 'https://seomasters.com.pl',
      telephone: '+48 536 062 842',
      email: 'biuro@seomasters.com.pl',
    },
    url: pageUrl,
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Strona główna',
        item: 'https://seomasters.com.pl/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Usługi',
        item: 'https://seomasters.com.pl/uslugi',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: `Tworzenie stron internetowych — ${city.name}`,
        item: pageUrl,
      },
    ],
  };

  return (
    <div className="city-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <section className="city-hero">
        <div className="container">
          <nav aria-label="Ścieżka nawigacji" className="breadcrumbs">
            <Link href="/">Strona główna</Link>
            <span aria-hidden="true">/</span>
            <Link href="/uslugi">Usługi</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Tworzenie stron internetowych — {city.name}</span>
          </nav>

          <div className="city-hero-grid">
            <div className="city-hero-content">
              <span className="badge">Tworzenie stron internetowych · {city.region}</span>
              <h1>
                Tworzenie stron internetowych —{' '}
                <span className="highlight">{city.name}</span>
              </h1>
              <p className="city-hero-lead">{city.intro}</p>
              <div className="hero-buttons">
                <Link href="/kontakt" className="btn-primary">
                  Zapytaj o wycenę
                </Link>
                <a href="#proces" className="btn-secondary">
                  Zobacz, jak pracujemy
                </a>
              </div>
              <p className="city-hero-note">
                Pracujemy zdalnie z firmami z całej Polski.
              </p>
            </div>

            <aside className="city-hero-card" aria-label={`${city.name} — informacje o obsłudze`}>
              <span className="city-hero-card-label">Obsługa lokalizacji</span>
              <strong>{city.name}</strong>
              <dl>
                <Fact label="Województwo" value={city.region} />
                <Fact label="Powiat" value={districtLabel} />
                <Fact
                  label="Najbliższy większy ośrodek"
                  value={
                    city.nearbyBig
                      ? `${city.nearbyBig}${city.nearbyBigDistance ? ` · ${city.nearbyBigDistance} km` : ''}`
                      : `${city.name} · ośrodek regionalny`
                  }
                />
                <Fact label="Forma współpracy" value="zdalna, cała Polska" />
              </dl>
              <p>
                {city.nearby.length > 0 ? 'W pobliżu: ' : null}
                {city.nearby.map((item, index) => {
                  const linkedCity = getPublishedCityByName(item.name);
                  return (
                    <span key={item.name}>
                      {index > 0 ? ', ' : null}
                      {linkedCity ? (
                        <Link href={cityPath(linkedCity.slug)}>{item.name}</Link>
                      ) : (
                        item.name
                      )}
                    </span>
                  );
                })}
                {city.nearby.length > 0 ? '.' : null}
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section className="city-section city-context">
        <div className="container city-context-single">
          <div>
            <span className="eyebrow">KONTEKST LOKALNY</span>
            <h2>{city.localHeading}</h2>
            <p>{city.localContext}</p>
            <p className="city-context-note">
              Nie prowadzimy tu stałego biura ani oddziału. Projekt i komunikację
              organizujemy zdalnie, a jeśli potrzebne jest spotkanie, ustalamy dogodną formę
              kontaktu.
            </p>
          </div>
        </div>
      </section>

      <section className="city-section city-businesses">
        <div className="container">
          <span className="eyebrow">DLA KOGO</span>
          <h2>Dla jakich firm tworzymy strony w tym mieście?</h2>
          <p className="city-section-lead">{city.businessFocus}</p>
          <div className="city-card-grid city-card-grid--three">
            {city.sectors.map((sector) => (
              <article className="city-card" key={sector.title}>
                <h3>{sector.title}</h3>
                <p>{sector.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="city-section city-section--soft">
        <div className="container">
          <span className="eyebrow">JAKOŚĆ STRONY</span>
          <h2>Jak powinna wyglądać skuteczna strona internetowa?</h2>
          <p className="city-section-lead">
            Dobra strona nie jest tylko wizytówką. Porządkuje ofertę, odpowiada na pytania
            klientów i prowadzi do kontaktu. Poniżej elementy, które sprawdzamy w każdym
            projekcie — także dla firmy z tego miasta.
          </p>
          <div className="city-card-grid city-card-grid--quality">
            {qualityPoints.map((point, index) => (
              <article className="city-quality-card" key={point.title}>
                <span className="city-quality-number">{String(index + 1).padStart(2, '0')}</span>
                <h3>{point.title}</h3>
                <p>{point.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="city-section">
        <div className="container">
          <span className="eyebrow">ZASTOSOWANIA</span>
          <h2>Jak strona może pracować dla firmy z tego miasta?</h2>
          <p className="city-section-lead">
            Model biznesowy zmienia zakres strony. Inne informacje są ważne dla klienta B2B,
            inne dla osoby szukającej lokalnej usługi, a inne dla kupującego w sklepie online.
          </p>
          <div className="city-card-grid city-card-grid--three">
            {city.useCases.map((useCase) => (
              <article className="city-use-case" key={useCase.title}>
                <h3>{useCase.title}</h3>
                <p>{useCase.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="city-section city-section--soft">
        <div className="container">
          <span className="eyebrow">DECYZJA</span>
          <h2>Nowa strona czy modernizacja istniejącej?</h2>
          <div className="city-compare">
            <article className="city-compare-card">
              <span className="city-compare-tag">Nowy projekt</span>
              <h3>Budowa strony od podstaw</h3>
              <p>
                Warto rozważyć, gdy obecna witryna nie odpowiada już modelowi biznesowemu,
                utrudnia dodawanie treści albo jej technologia blokuje rozwój. Nowa strona
                pozwala uporządkować ofertę i architekturę bez dziedziczenia starych decyzji.
              </p>
              <ul>
                <li>zmiana modelu oferty lub grupy odbiorców,</li>
                <li>potrzeba nowych funkcji i integracji,</li>
                <li>strona, której nie da się wygodnie rozwijać,</li>
                <li>zmiana wizerunku i sposobu komunikacji.</li>
              </ul>
            </article>
            <article className="city-compare-card">
              <span className="city-compare-tag">Modernizacja</span>
              <h3>Rozwój istniejącej witryny</h3>
              <p>
                Modernizacja ma sens, gdy technologia i treści stanowią dobrą bazę, ale
                strona wymaga uporządkowania, odświeżenia lub dodania nowych elementów.
                Zakres może obejmować wybrane widoki, formularze, wydajność i warstwę
                redakcyjną.
              </p>
              <ul>
                <li>czytelna, ale przestarzała szata graficzna,</li>
                <li>problemy z formularzami lub szybkością,</li>
                <li>potrzeba nowych podstron i treści,</li>
                <li>zachowanie adresów i dotychczasowego dorobku.</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="city-section">
        <div className="container">
          <span className="eyebrow">TECHNOLOGIE</span>
          <h2>Technologie dopasowane do projektu</h2>
          <p className="city-section-lead">
            Nie promujemy jednego narzędzia dla każdej firmy. Wybór zależy od sposobu
            publikacji treści, funkcji, integracji i planów rozwoju. Poniżej rozwiązania,
            które wykorzystujemy w projektach.
          </p>
          <div className="city-tech-grid">
            {technologyCards.map((tech) => (
              <article className="city-tech-card" key={tech.name}>
                <span className="city-tech-tag">{tech.tag}</span>
                <h3>{tech.name}</h3>
                <p>{tech.text}</p>
                <Link href={tech.href} className="service-link">
                  Poznaj zakres <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
          <p className="city-tech-note">
            Potrzebujesz porównania technologii dla konkretnego projektu?{' '}
            <Link href="/uslugi">Zobacz pełną ofertę tworzenia stron</Link> lub{' '}
            <Link href="/kontakt">zapytaj o rekomendację</Link>.
          </p>
        </div>
      </section>

      <section className="city-section city-section--soft">
        <div className="container">
          <span className="eyebrow">ROZBUDOWA</span>
          <h2>Dodatkowe funkcjonalności strony</h2>
          <p className="city-section-lead">
            Strona może rosnąć razem z firmą. Zakres rozbudowy ustalamy osobno, żeby nie
            płacić za funkcje, które nie są jeszcze potrzebne.
          </p>
          <ul className="city-feature-list">
            {features.map(([title, text]) => (
              <li key={title}>
                <strong>{title}</strong>
                <span>{text}</span>
              </li>
            ))}
          </ul>
          <p className="city-feature-note">
            Każdą funkcję wyceniamy i planujemy indywidualnie. Nie każdy projekt potrzebuje
            sklepu, płatności czy integracji — czasem najlepszym rozwiązaniem jest prostsza,
            dobrze działająca strona.
          </p>
        </div>
      </section>

      <section className="city-section" id="proces">
        <div className="container">
          <span className="eyebrow">PROCES</span>
          <h2>Jak wygląda realizacja strony?</h2>
          <p className="city-section-lead">
            Pracujemy etapami, żeby klient wiedział, co dzieje się na każdym etapie i jakie
            decyzje są potrzebne. Zakres i harmonogram ustalamy przed startem.
          </p>
          <ol className="city-process">
            {processSteps.map(([title, text], index) => (
              <li key={title}>
                <span className="city-process-number">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="city-section city-section--soft">
        <div className="container city-experience">
          <div>
            <span className="eyebrow">DOŚWIADCZENIE</span>
            <h2>Realizacje i doświadczenie</h2>
            <p>
              Zespół SEOMASTERS rozwija strony i serwisy od 2016 roku. Wspieraliśmy ponad
              200 firm w poprawie widoczności i pozyskiwaniu ruchu. Doświadczenie obejmuje
              serwisy firmowe, strony usługowe, blogi i projekty z rozbudowaną warstwą
              redakcyjną.
            </p>
            <p>
              Nie przypisujemy realizacji do miast, w których nie mamy potwierdzonej
              współpracy. Jeśli chcesz zobaczyć zakres i sposób pracy, sprawdź opis usług
              oraz profil firmy.
            </p>
            <div className="city-experience-links">
              <Link href="/o-nas" className="btn-header">
                Poznaj SEOMASTERS
              </Link>
              <Link href="/uslugi" className="service-link">
                Zobacz usługi <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <div className="city-experience-card">
            <span className="city-experience-number">2016</span>
            <p>od tego roku rozwijamy projekty internetowe</p>
            <span className="city-experience-number">200+</span>
            <p>firm, z którymi współpracowaliśmy</p>
            <span className="city-experience-number">1</span>
            <p>Jeden zespół – strategia, treści i wdrożenie strony.</p>
          </div>
        </div>
      </section>

      <section className="city-section city-faq-section" id="faq">
        <div className="container">
          <span className="eyebrow">FAQ</span>
          <h2>Najczęściej zadawane pytania</h2>
          <div className="city-faq-list">
            {faq.map((item) => (
              <details className="city-faq-item" key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section city-cta">
        <div className="container">
          <h2>Tworzenie stron internetowych — {city.name}</h2>
          <p>
            Opisz firmę, obecną stronę i cel, który chcesz osiągnąć. Wrócimy z propozycją
            zakresu i kolejnym krokiem — bez zobowiązań.
          </p>
          <Link href="/kontakt" className="btn-primary">
            Zapytaj o wycenę
          </Link>
        </div>
      </section>
    </div>
  );
}
