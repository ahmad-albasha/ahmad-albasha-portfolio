import type { Locale } from "@/i18n/routing";

/** A value written once per language. Used throughout /data so content stays out of components. */
export type Localized<T = string> = Record<Locale, T>;

export function localize<T>(value: Localized<T>, locale: Locale): T {
  return value[locale];
}

const dateLocale = (locale: string) => (locale === "ar" ? "ar-LB-u-nu-latn" : "en");

/**
 * "Aug 2025" / "آب 2025" from an ISO year-month ("2025-08"). Arabic uses the Lebanese month names and
 * the Western digits that are standard in Lebanon, matching the rest of the Arabic copy.
 */
export function monthYear(isoMonth: string, locale: string): string {
  const [year, month] = isoMonth.split("-").map(Number);
  return new Intl.DateTimeFormat(dateLocale(locale), { month: "short", year: "numeric" }).format(new Date(year, month - 1));
}

/** "October 1, 2026" from an ISO date. */
export function fullDate(isoDate: string, locale: string): string {
  return new Intl.DateTimeFormat(dateLocale(locale), { dateStyle: "long", timeZone: "UTC" }).format(new Date(isoDate));
}
