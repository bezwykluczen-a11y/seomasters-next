export type IndustryPoint = {
  title: string;
  text: string;
};

export type IndustryFaq = {
  q: string;
  a: string;
};

export type Industry = {
  slug: string;
  name: string;
  eyebrow: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  intro: string;
  image: string;
  photoAlt: string;
  focusTitle: string;
  focusText: string;
  points: IndustryPoint[];
  pageSections: IndustryPoint[];
  faqs: IndustryFaq[];
};

export const industries: Industry[] = [
  {
    slug: 'restauracje',
    name: 'Restauracje',
    eyebrow: 'GASTRONOMIA',
    title: 'Strony internetowe dla restauracji',
    metaTitle: 'Strony internetowe dla restauracji',
    metaDescription: 'Strona restauracji z aktualnym menu, godzinami, lokalizacją i prostą ścieżką rezerwacji lub zamówienia.',
    summary: 'Menu, godziny i rezerwacja w jednym miejscu — by goście łatwo zaplanowali wizytę.',
    intro: 'Gość często sprawdza restaurację tuż przed wyjściem: szuka menu, godzin, adresu i informacji o rezerwacji. Strona powinna pokazywać te odpowiedzi od razu, a nie odsyłać do kilku niespójnych miejsc.',
    image: '/industries/restauracje-v2.webp',
    photoAlt: 'Obsługa gościa przy stoliku w restauracji',
    focusTitle: 'Najpierw decyzje gościa',
    focusText: 'Zanim ktoś zadzwoni lub zarezerwuje stolik, chce wiedzieć, czy to miejsce pasuje do okazji i jak z niego skorzystać. Układ strony może prowadzić od menu i atmosfery lokalu do konkretnego kontaktu.',
    points: [
      { title: 'Menu, które da się szybko sprawdzić', text: 'Czytelne kategorie, ceny i oznaczenia pomagają znaleźć danie. Menu powinno być łatwe do aktualizacji, także przy zmianach sezonowych.' },
      { title: 'Rezerwacja bez niejasności', text: 'Pokaż, czy stolik rezerwuje się telefonicznie, formularzem czy przez zewnętrzny system. Nie prezentuj funkcji, których lokal faktycznie nie obsługuje.' },
      { title: 'Wizyta na miejscu lub zamówienie', text: 'Godziny, dojazd, oferta na wynos i warunki dostawy powinny odpowiadać rzeczywistemu sposobowi obsługi gości.' },
    ],
    pageSections: [
      { title: 'Charakter lokalu', text: 'Pokaż wnętrze, kuchnię i styl obsługi własnymi zdjęciami. Kilka konkretnych kadrów jest bardziej pomocnych niż ogólne hasła o wyjątkowej atmosferze.' },
      { title: 'Informacje praktyczne', text: 'Adres, godziny, kontakt i aktualne menu powinny być dostępne bez szukania ich w mediach społecznościowych.' },
      { title: 'Kolejny krok', text: 'Jeden wyraźny przycisk może prowadzić do telefonu, rezerwacji albo zamówienia — zależnie od procesu, który działa w restauracji.' },
    ],
    faqs: [
      { q: 'Czy menu powinno być dostępne jako plik PDF?', a: 'Może być dodatkiem, ale główne menu warto umieścić także w czytelnym układzie strony. Dzięki temu łatwiej je przeglądać na telefonie i poprawiać pojedyncze pozycje.' },
      { q: 'Czy strona może przyjmować rezerwacje?', a: 'Tak, jeśli restauracja ma ustalony sposób ich obsługi. Można podłączyć formularz lub istniejący system, a przy prostym procesie wystarczy widoczny numer telefonu.' },
      { q: 'Jak często aktualizować ofertę sezonową?', a: 'Za każdym razem, gdy zmienia się menu, dostępność lub godziny. W projekcie warto przewidzieć prostą edycję tych informacji przez zespół lokalu.' },
    ],
  },
  {
    slug: 'gabinet-lekarski',
    name: 'Gabinety lekarskie',
    eyebrow: 'OCHRONA ZDROWIA',
    title: 'Strona internetowa dla gabinetu lekarskiego',
    metaTitle: 'Strona internetowa dla gabinetu lekarskiego',
    metaDescription: 'Strona gabinetu lekarskiego z zakresem świadczeń, informacją o lekarzu, przygotowaniu do wizyty i kontaktem.',
    summary: 'Specjalizacja, zasady wizyt i wiarygodne informacje dla pacjenta — bez ukrywania ważnych szczegółów.',
    intro: 'Przed umówieniem wizyty pacjent chce sprawdzić, czy gabinet zajmuje się jego potrzebą, gdzie się znajduje i jak przygotować się do spotkania. Strona porządkuje te informacje, nie zastępując konsultacji medycznej.',
    image: '/industries/gabinet-lekarski.webp',
    photoAlt: 'Lekarka omawiająca informacje z pacjentką w gabinecie',
    focusTitle: 'Czytelność i zaufanie pacjenta',
    focusText: 'Ważne są konkretne informacje: kto przyjmuje, jakie świadczenia są dostępne, jak umówić termin oraz co zrobić w razie zmiany wizyty. Język powinien być spokojny i zrozumiały.',
    points: [
      { title: 'Specjalizacja i zakres', text: 'Opisz usługi i ograniczenia oferty prostymi słowami. Nie składaj obietnic dotyczących efektów leczenia.' },
      { title: 'Przygotowanie do wizyty', text: 'Poinformuj o dokumentach, badaniach lub zasadach organizacyjnych, jeśli gabinet rzeczywiście ich wymaga.' },
      { title: 'Bezpieczny kontakt', text: 'Zwykły formularz powinien zbierać tylko niezbędne dane kontaktowe. Nie proś pacjentów o przesyłanie szczegółów zdrowotnych niezabezpieczonym kanałem.' },
    ],
    pageSections: [
      { title: 'Informacje o zespole', text: 'Przedstaw lekarza, kwalifikacje i obszar praktyki w oparciu o zatwierdzone informacje gabinetu.' },
      { title: 'Organizacja wizyty', text: 'Adres, dostępność, sposób zapisu, odwołania i ewentualne przygotowanie powinny być łatwe do znalezienia.' },
      { title: 'Dostępność na telefonie', text: 'Pacjent powinien móc zadzwonić, sprawdzić mapę lub przejść do systemu rejestracji bez powiększania strony.' },
    ],
    faqs: [
      { q: 'Czy gabinet musi mieć rejestrację online?', a: 'Nie. Można pozostawić zapisy telefoniczne albo połączyć stronę z systemem, z którego gabinet już korzysta. Ważne, aby informacja o sposobie zapisu była jednoznaczna.' },
      { q: 'Czy formularz kontaktowy powinien pytać o objawy?', a: 'Nie należy zbierać w zwykłym formularzu więcej danych zdrowotnych, niż jest to niezbędne i odpowiednio zabezpieczone. Do rozpoczęcia kontaktu zwykle wystarcza prośba o oddzwonienie.' },
      { q: 'Jak prezentować kwalifikacje lekarza?', a: 'Używaj potwierdzonych tytułów, specjalizacji i informacji zaakceptowanych przez gabinet. Opis powinien jasno informować o kompetencjach, bez obietnic wyniku leczenia.' },
    ],
  },
  {
    slug: 'psycholog',
    name: 'Gabinety psychologiczne',
    eyebrow: 'POMOC PSYCHOLOGICZNA',
    title: 'Strona internetowa dla gabinetu psychologicznego',
    metaTitle: 'Strona internetowa dla gabinetu psychologicznego',
    metaDescription: 'Strona gabinetu psychologicznego wyjaśniająca zakres pracy, formy spotkań, zasady kontaktu i sposób umówienia pierwszej konsultacji.',
    summary: 'Spokojna i rzetelna prezentacja specjalisty, zakresu pomocy i pierwszej konsultacji.',
    intro: 'Pierwszy kontakt z psychologiem bywa trudny. Strona może obniżyć próg wejścia, odpowiadając na podstawowe pytania o formę spotkań, zakres pracy i sposób umówienia rozmowy — bez nacisku i obietnic szybkiego efektu.',
    image: '/industries/gabinety-psychologiczne.webp',
    photoAlt: 'Psycholog prowadzący konsultację z pacjentką',
    focusTitle: 'Spokojna i odpowiedzialna komunikacja',
    focusText: 'Jasno opisz, z kim pracujesz, jak wygląda pierwsze spotkanie i jakie są zasady poufności. Treść powinna pomagać podjąć decyzję, a nie diagnozować czytelnika.',
    points: [
      { title: 'Podejście i zakres pracy', text: 'Wyjaśnij, jakiego rodzaju konsultacje prowadzisz i dla kogo są przeznaczone. Oddziel informację o praktyce od porady terapeutycznej.' },
      { title: 'Pierwsza konsultacja', text: 'Opisz czas, formę, lokalizację i sposób zapisu, aby osoba zainteresowana wiedziała, czego się spodziewać.' },
      { title: 'Prywatność', text: 'Formularz powinien umożliwiać prośbę o kontakt bez zachęcania do opisywania wrażliwych doświadczeń.' },
    ],
    pageSections: [
      { title: 'O psychologu', text: 'Przedstaw wykształcenie, doświadczenie i obszary pracy językiem zgodnym z rzeczywistymi kwalifikacjami.' },
      { title: 'Jak wygląda spotkanie', text: 'Krótki opis pierwszej konsultacji, dostępnych form i zasad organizacyjnych zmniejsza niepewność przed zapisem.' },
      { title: 'Kontakt bez presji', text: 'Daj możliwość wyboru telefonu, e-maila lub prośby o oddzwonienie. Nie wymagaj ujawniania szczegółów problemu na stronie.' },
    ],
    faqs: [
      { q: 'Czy na stronie psychologa warto opisać pierwszą konsultację?', a: 'Tak. Informacja o przebiegu, czasie, formie i zasadach spotkania pomaga przygotować się do kontaktu i nie powinna obiecywać konkretnego rezultatu.' },
      { q: 'Czy można prowadzić zapisy online?', a: 'Można podać bezpieczny system rezerwacji albo krótki formularz kontaktowy. W formularzu nie warto prosić o szczegółowy opis sytuacji osobistej.' },
      { q: 'Jakie zdjęcie pasuje do strony gabinetu?', a: 'Najbardziej pomocne bywa autentyczne zdjęcie specjalisty lub spokojnego wnętrza. Powinno oddawać charakter miejsca, a nie sugerować gwarantowane efekty terapii.' },
    ],
  },
  {
    slug: 'firma-budowlana',
    name: 'Firmy budowlane',
    eyebrow: 'BUDOWNICTWO',
    title: 'Strona internetowa dla firmy budowlanej',
    metaTitle: 'Strona internetowa dla firmy budowlanej',
    metaDescription: 'Strona firmy budowlanej z zakresem robót, obszarem działania, etapami realizacji i galerią własnych prac.',
    summary: 'Zakres robót, realne realizacje i jasny proces od pierwszego zapytania do wyceny.',
    intro: 'Klient planujący budowę lub remont chce wiedzieć, jakie prace wykonuje firma, gdzie działa i jak wygląda współpraca. Strona powinna pomóc ocenić dopasowanie jeszcze przed rozmową o terminie i budżecie.',
    image: '/industries/firmy-budowlane.webp',
    photoAlt: 'Pracownicy omawiają prace na placu budowy',
    focusTitle: 'Dowody pracy i jasny zakres',
    focusText: 'Zamiast ogólnych deklaracji pokaż typy robót, etapy i zdjęcia projektów, które firma rzeczywiście wykonała. Każda realizacja powinna mieć zgodę na publikację i krótki opis zakresu.',
    points: [
      { title: 'Zakres robót', text: 'Rozdziel główne usługi, prace dodatkowe i zlecenia, których firma nie przyjmuje. To ułatwia dopasowanie zapytania.' },
      { title: 'Realizacje z kontekstem', text: 'Zdjęcie warto uzupełnić o rodzaj prac, etap i miejscowość tylko wtedy, gdy klient zgadza się na takie oznaczenie.' },
      { title: 'Wycena i harmonogram', text: 'Wyjaśnij, jakich danych potrzeba do wstępnej rozmowy i od czego zależą termin oraz koszt projektu.' },
    ],
    pageSections: [
      { title: 'Usługi według potrzeb', text: 'Osobne podstrony dla najważniejszych rodzajów prac pomagają klientowi znaleźć właściwy zakres bez czytania jednej długiej listy.' },
      { title: 'Proces realizacji', text: 'Opisz kolejne kroki, sposób ustalania zakresu, komunikację i moment przygotowania oferty.' },
      { title: 'Galeria prawdziwych prac', text: 'Dobre zdjęcia pokazują detale, skalę i wykonanie. Publikuj tylko materiały własne lub używane za zgodą.' },
    ],
    faqs: [
      { q: 'Czy na stronie warto podawać ceny robót?', a: 'Jeśli zakres jest powtarzalny, można podać przykładowe widełki lub sposób wyceny. Przy indywidualnych projektach lepiej opisać czynniki wpływające na koszt i dane potrzebne do kalkulacji.' },
      { q: 'Jak pokazać realizacje budowlane?', a: 'Dodaj własne zdjęcia i krótko opisz, co obejmowała praca. Nie publikuj adresów ani wizerunków klientów bez ich zgody.' },
      { q: 'Czy formularz powinien zbierać dokumentację projektu?', a: 'Na początek wystarczy opis, lokalizacja i preferowana forma kontaktu. Jeśli potrzebne są pliki, sposób ich bezpiecznego przekazania należy ustalić osobno.' },
    ],
  },
  {
    slug: 'mechanik',
    name: 'Mechanicy samochodowi',
    eyebrow: 'MOTORYZACJA',
    title: 'Strona internetowa dla mechanika samochodowego',
    metaTitle: 'Strona internetowa dla mechanika samochodowego',
    metaDescription: 'Strona warsztatu samochodowego z zakresem napraw, informacją o przyjęciu auta, godzinami i łatwym kontaktem.',
    summary: 'Klient szybko sprawdza, czy warsztat wykonuje potrzebną usługę i jak zgłosić samochód.',
    intro: 'Kierowca często szuka warsztatu w chwili, gdy potrzebuje konkretnej naprawy. Strona powinna od razu pokazać rodzaje usług, godziny, sposób przyjęcia auta i informacje potrzebne do pierwszego kontaktu.',
    image: '/industries/mechanik.webp',
    photoAlt: 'Mechanicy diagnozują samochód w warsztacie',
    focusTitle: 'Mniej zgadywania przed telefonem',
    focusText: 'Przejrzysta lista usług, lokalizacja i zasady przyjęcia auta pozwalają klientowi zorientować się, czy warsztat zajmie się jego sprawą. Nie obiecuj naprawy ani terminu bez potwierdzenia przez serwis.',
    points: [
      { title: 'Usługi i ograniczenia', text: 'Wymień typy napraw, marek lub układów, które warsztat faktycznie obsługuje, oraz wskaż, kiedy potrzebny jest wcześniejszy kontakt.' },
      { title: 'Zgłoszenie samochodu', text: 'Telefon, formularz lub system rezerwacji powinny prowadzić do realnego procesu przyjęcia auta.' },
      { title: 'Zaufanie przez przejrzystość', text: 'Pokaż warsztat i sposób pracy własnymi zdjęciami. Opinie publikuj tylko wtedy, gdy pochodzą z prawdziwego źródła i można je zweryfikować.' },
    ],
    pageSections: [
      { title: 'Naprawy według kategorii', text: 'Podziel ofertę na czytelne grupy, na przykład diagnostykę, serwis okresowy i naprawy mechaniczne, zgodnie z rzeczywistą ofertą warsztatu.' },
      { title: 'Przed wizytą', text: 'Adres, godziny, sposób umówienia i informacja o pozostawieniu pojazdu pomagają przygotować przyjazd.' },
      { title: 'Zapytanie o problem', text: 'Formularz może pytać o markę, model i krótki opis usterki, ale nie powinien sugerować, że diagnoza online zastąpi oględziny.' },
    ],
    faqs: [
      { q: 'Czy warsztat powinien przyjmować rezerwacje przez stronę?', a: 'Tylko jeśli obsługuje terminy w taki sposób. Formularz zapytania o wizytę może być bezpiecznym początkiem, a termin warto potwierdzić przez warsztat.' },
      { q: 'Jakich danych o samochodzie pytać w formularzu?', a: 'Wystarczy zakres potrzebny do wstępnego kontaktu, na przykład marka, model i krótki opis problemu. Numer rejestracyjny nie jest niezbędny na pierwszym etapie.' },
      { q: 'Czy zdjęcia naprawionych aut pomagają?', a: 'Tak, jeśli pokazują rzeczywiste prace i nie ujawniają danych właściciela. Krótki opis wykonanej usługi jest bardziej użyteczny niż sama fotografia.' },
    ],
  },
  {
    slug: 'firma-cnc',
    name: 'Firmy CNC',
    eyebrow: 'PRODUKCJA',
    title: 'Strona internetowa dla firmy CNC',
    metaTitle: 'Strona internetowa dla firmy CNC',
    metaDescription: 'Strona zakładu CNC pokazująca park maszynowy, materiały, możliwości produkcyjne i sposób przygotowania zapytania.',
    summary: 'Możliwości produkcyjne zakładu i jasna droga od zapytania do wyceny.',
    intro: 'Klient B2B chce sprawdzić, jakie detale i serie może zlecić, jakie materiały obejmuje oferta oraz co przygotować do wyceny. Strona zakładu CNC powinna odpowiadać na te pytania konkretnie i bez niepotwierdzonych parametrów.',
    image: '/industries/firma-cnc.webp',
    photoAlt: 'Obróbka detalu na maszynie CNC',
    focusTitle: 'Dane, które porządkują zapytanie',
    focusText: 'Opis parku maszynowego, materiałów, tolerancji i wielkości serii powinien wynikać z aktualnych możliwości zakładu. Dobrze zaprojektowana ścieżka zapytania pomaga przekazać komplet danych do rozmowy handlowej.',
    points: [
      { title: 'Możliwości produkcyjne', text: 'Wymień technologie, materiały i zakresy wymiarów, które firma potwierdza. Aktualizuj informacje po zmianie parku maszynowego.' },
      { title: 'Zapytanie o wycenę', text: 'Podpowiedz, jakie parametry, ilości i terminy pozwolą przygotować ofertę. Pliki techniczne przyjmuj tylko przez uzgodniony kanał.' },
      { title: 'Jakość i proces', text: 'Opisz kontrolę jakości, dokumentację i etapy współpracy zgodnie z rzeczywistym standardem firmy.' },
    ],
    pageSections: [
      { title: 'Technologie i park maszynowy', text: 'Dane techniczne najlepiej przedstawić w tabeli lub krótkich kartach, które łatwo porównać i aktualizować.' },
      { title: 'Branże i zastosowania', text: 'Wskaż typy klientów lub elementów, które firma faktycznie obsługuje. Nie sugeruj certyfikatów ani kompetencji bez potwierdzenia.' },
      { title: 'Współpraca B2B', text: 'Pokaż osobę kontaktową, wymagane dane do zapytania i kolejne etapy od dokumentacji do produkcji.' },
    ],
    faqs: [
      { q: 'Jakie informacje powinna zawierać strona firmy CNC?', a: 'Najczęściej przydają się technologie, materiały, zakres wymiarów, obsługiwane serie i sposób kontaktu. Publikowane parametry powinny być zgodne z aktualnymi możliwościami zakładu.' },
      { q: 'Czy można przesyłać rysunki techniczne przez formularz?', a: 'Można przygotować bezpieczny proces przekazywania plików, ale nie należy przyjmować poufnej dokumentacji przez przypadkowy, publiczny formularz. Sposób przekazania warto uzgodnić z firmą.' },
      { q: 'Jak pokazać park maszynowy?', a: 'Zdjęcia własnych maszyn i stanowisk mogą uzupełnić listę technologii. Nie powinny odsłaniać danych klienta ani ekranów z dokumentacją.' },
    ],
  },
  {
    slug: 'detailing',
    name: 'Firmy detailingowe',
    eyebrow: 'AUTO DETAILING',
    title: 'Strona internetowa dla firmy detailingowej',
    metaTitle: 'Strona internetowa dla firmy detailingowej',
    metaDescription: 'Strona detailingu z opisem pakietów, procesu pielęgnacji, zdjęciami realizacji i sposobem rezerwacji terminu.',
    summary: 'Pakiety, rzeczywiste efekty pracy i przygotowanie auta do usługi przedstawione bez przesadnych obietnic.',
    intro: 'W detailingu klient porównuje zakres pakietów, czas pracy i efekty, jakich może się spodziewać. Strona powinna wyjaśnić różnice między usługami oraz pokazać autentyczne realizacje w uczciwych warunkach.',
    image: '/industries/detailing.webp',
    photoAlt: 'Detailer poleruje czerwony samochód w studiu detailingowym',
    focusTitle: 'Widoczny zakres pracy',
    focusText: 'Zdjęcia przyciągają uwagę, ale to opis procesu, stanu auta i różnic między pakietami buduje realistyczne oczekiwania. Strona powinna wyjaśnić, że końcowy zakres może zależeć od oględzin pojazdu.',
    points: [
      { title: 'Pakiety i różnice', text: 'Porównaj zakres czynności, orientacyjny czas i warunki kwalifikacji auta do usługi. Unikaj obietnic identycznego efektu dla każdego pojazdu.' },
      { title: 'Przed i po', text: 'Pokazuj tę samą powierzchnię, podobne oświetlenie i rzeczywisty rezultat. Podpisz, jakiej usługi dotyczy zdjęcie.' },
      { title: 'Rezerwacja terminu', text: 'Wyjaśnij, co klient powinien podać przy zapisie i kiedy wycena wymaga wcześniejszych oględzin.' },
    ],
    pageSections: [
      { title: 'Usługi według celu', text: 'Rozdziel pielęgnację wnętrza, korektę lakieru i zabezpieczenia tylko w zakresie, który firma faktycznie oferuje.' },
      { title: 'Proces i przygotowanie auta', text: 'Opisz orientacyjny czas, warunki przyjęcia i elementy, które mogą wpłynąć na końcową wycenę.' },
      { title: 'Galeria bez retuszu efektów', text: 'Zdjęcia powinny wiernie przedstawiać pracę. Podpisy i porównania pomagają zrozumieć, jaki zabieg wykonano.' },
    ],
    faqs: [
      { q: 'Czy można podać cenę pakietu detailingu na stronie?', a: 'Można przedstawić cenę startową lub zakres, jeśli firma jasno wyjaśnia, od czego zależy ostateczna wycena. Stan i rozmiar pojazdu mogą wymagać indywidualnej oceny.' },
      { q: 'Jak przygotować zdjęcia przed i po?', a: 'Fotografuj tę samą część auta z podobnej odległości i w zbliżonym świetle. Opisz wykonaną usługę i nie poprawiaj cyfrowo widocznego efektu.' },
      { q: 'Czy strona powinna zawierać kalendarz rezerwacji?', a: 'Tylko jeśli kalendarz odzwierciedla rzeczywistą dostępność stanowisk. W przeciwnym razie można zebrać preferowany termin i potwierdzać go bezpośrednio.' },
    ],
  },
];

export function getIndustry(slug: string) {
  return industries.find((industry) => industry.slug === slug);
}
