import Link from 'next/link';
import { cityPath, groupPublishedCitiesByRegion } from '@/lib/cities';

function pluralLabel(count: number, one: string, few: string, many: string) {
  if (count === 1) return one;
  const lastDigit = count % 10;
  const lastTwoDigits = count % 100;
  if (lastDigit >= 2 && lastDigit <= 4 && (lastTwoDigits < 12 || lastTwoDigits > 14)) {
    return few;
  }
  return many;
}

export default function CitiesSection() {
  const groups = groupPublishedCitiesByRegion();

  if (groups.length === 0) return null;

  return (
    <section className="city-locations" id="lokalizacje">
      <div className="container">
        <div className="city-locations-header">
          <span className="eyebrow">LOKALIZACJE</span>
          <h2>Tworzenie stron internetowych w całej Polsce</h2>
          <p>
            Pracujemy zdalnie z firmami z różnych regionów. Wybierz miejsce, w którym
            prowadzisz działalność, i sprawdź lokalny kontekst współpracy.
          </p>
        </div>

        <div className="city-region-grid">
          {groups.map((group) => (
            <details className="city-region" key={group.region}>
              <summary>
                <span>{group.region}</span>
                <span className="city-region-count">
                  {group.cities.length}{' '}
                  {pluralLabel(group.cities.length, 'miasto', 'miasta', 'miast')}
                </span>
              </summary>
              <div className="city-region-links">
                {group.cities.map((city) => (
                  <Link href={cityPath(city.slug)} key={city.slug}>
                    {city.name}
                  </Link>
                ))}
              </div>
            </details>
          ))}
        </div>

        <p className="city-locations-note">
          Nie widzisz swojego miasta?{' '}
          <Link href="/kontakt">Napisz do nas</Link> — sprawdzimy, jak możemy pomóc.
        </p>
      </div>
    </section>
  );
}
