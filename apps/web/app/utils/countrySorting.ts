/**
 * ISO codes (isoCode2) that should always appear first in country dropdowns,
 * in this exact order. The shop primarily serves the DACH region, so Germany
 * and Austria are pinned to the top.
 */
export const PRIORITIZED_COUNTRY_ISO_CODES = ['DE', 'AT'];

/**
 * Returns a new array with the prioritized countries (e.g. Germany, Austria) moved
 * to the top in the configured order. All remaining countries keep their original
 * order, so any pre-existing sorting (alphabetical, API order, ...) is preserved.
 */
export function prioritizeCountries<T extends { isoCode2?: string }>(countries: T[]): T[] {
  if (!Array.isArray(countries) || countries.length === 0) return countries;

  const prioritized = PRIORITIZED_COUNTRY_ISO_CODES.map((isoCode) =>
    countries.find((country) => country.isoCode2?.toUpperCase() === isoCode),
  ).filter((country): country is T => Boolean(country));

  const rest = countries.filter(
    (country) => !PRIORITIZED_COUNTRY_ISO_CODES.includes(country.isoCode2?.toUpperCase() ?? ''),
  );

  return [...prioritized, ...rest];
}
