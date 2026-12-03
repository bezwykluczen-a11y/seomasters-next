import type { Metadata } from 'next';

const company = 'HBWA SPÓŁKA Z OGRANICZONĄ ODPOWIEDZIALNOŚCIĄ';
const email = 'biuro@seomasters.com.pl';
const url = 'https://seomasters.com.pl/polityka-prywatnosci';

export const metadata: Metadata = {
  title: 'Polityka prywatności',
  description: 'Informacje o administratorze, przetwarzaniu danych osobowych i plikach cookies serwisu SEOMASTERS.',
  alternates: { canonical: url },
  openGraph: { type: 'website', locale: 'pl_PL', url, title: 'Polityka prywatności | SEOMASTERS', description: 'Zasady przetwarzania danych osobowych i cookies.', siteName: 'SEOMASTERS' },
};

const administrator = [
  ['Nazwa pełna', company],
  ['Forma prawna', 'Spółka z ograniczoną odpowiedzialnością'],
  ['Adres siedziby', 'Św. Mikołaja 8 / 11, 50-125 Wrocław, Polska'],
  ['KRS', '0001093718'],
  ['NIP', '8863032168'],
  ['REGON', '528048541'],
  ['Data rejestracji', '11 marca 2024 r.'],
  ['Kapitał zakładowy', '5 000,00 zł'],
];

const sections = [
  ['Zakres przetwarzania', 'Przetwarzamy dane, które podajesz w formularzu kontaktowym, takie jak imię i nazwisko, adres e-mail, opcjonalny numer telefonu oraz treść wiadomości. Dane techniczne mogą być przetwarzane w celu zapewnienia działania i bezpieczeństwa serwisu. Prosimy, aby nie przesyłać w formularzu informacji, które nie są potrzebne do obsługi zapytania.'],
  ['Podstawy prawne', 'Dane z zapytania przetwarzamy w celu podjęcia działań przed zawarciem umowy na Twoje żądanie (art. 6 ust. 1 lit. b RODO) lub na podstawie prawnie uzasadnionego interesu Administratora, w szczególności obsługi korespondencji i obrony przed roszczeniami (art. 6 ust. 1 lit. f RODO). Gdy przepisy wymagają zgody, podstawą jest art. 6 ust. 1 lit. a RODO.'],
  ['Odbiorcy i okres przechowywania', 'Dostęp do danych mogą uzyskać dostawcy hostingu, poczty i obsługi formularzy, w zakresie niezbędnym do świadczenia usług. Dane zapytania przechowujemy przez czas jego obsługi, a następnie przez okres przedawnienia ewentualnych roszczeń lub wymagany przepisami prawa. Dane przetwarzane na podstawie zgody przechowujemy do jej wycofania lub ustania celu.'],
  ['Prawa użytkownika', 'Masz prawo żądać dostępu do danych, ich sprostowania, usunięcia lub ograniczenia przetwarzania, a także prawo do przenoszenia danych. Możesz wnieść sprzeciw wobec przetwarzania opartego na prawnie uzasadnionym interesie oraz wycofać zgodę w dowolnym momencie. Przysługuje Ci także prawo wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych. Podanie danych jest dobrowolne, ale może być konieczne do udzielenia odpowiedzi.'],
  ['Pliki cookies', 'Serwis może wykorzystywać cookies niezbędne do prawidłowego działania. Ustawienia przeglądarki pozwalają blokować lub usuwać cookies; ograniczenie ich obsługi może wpłynąć na działanie niektórych funkcji. Jeśli w serwisie zostaną uruchomione cookies analityczne lub marketingowe wymagające zgody, użytkownik zostanie o tym poinformowany i będzie mógł zarządzać zgodą.'],
  ['Kontakt', <>W sprawach dotyczących danych osobowych skontaktuj się z Administratorem: <a href={`mailto:${email}`}>{email}</a> lub listownie na adres siedziby: Św. Mikołaja 8 / 11, 50-125 Wrocław, Polska. W serwisie nie wskazano odrębnego inspektora ochrony danych.</>],
];

export default function PrivacyPage() {
  return (
    <section className="page-wrapper">
      <div className="container">
        <header className="page-header"><h1>Polityka prywatności</h1><p>Dowiedz się, kto i w jakim celu przetwarza dane przekazane przez formularz serwisu.</p></header>
        <div className="content-grid privacy-content">
          <section className="content-block">
            <h2>Administrator</h2>
            <p>Administratorem danych osobowych jest:</p>
            <dl className="privacy-details">{administrator.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          </section>
          {sections.map(([heading, body], idx) => <section className="content-block" key={idx}><h2>{heading}</h2><p>{body}</p></section>)}
          <p className="privacy-date">Data aktualizacji: 16 listopada 2026 r.</p>
        </div>
      </div>
    </section>
  );
}
