import { ELocale } from "@root/enums/i18n";
import { LOCALE_STORAGE_KEY, LOCALE_VALUES } from "@root/constants/locale";

function isLocale(value: string | null): value is ELocale {
  return value !== null && LOCALE_VALUES.includes(value as ELocale);
}

// Precedence: explicit ?lang= query → persisted choice → browser
// language → English. Runs after mount so SSR always starts in English.
export function getPreferredBrowserLocale(): ELocale {
  if (typeof window === "undefined") {
    return ELocale.En;
  }

  const queryLocale = new URLSearchParams(window.location.search).get("lang");

  if (isLocale(queryLocale)) {
    return queryLocale;
  }

  const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);

  if (isLocale(stored)) {
    return stored;
  }

  const lang = window.navigator.language.toLowerCase();
  const matchedBrowserLocale = LOCALE_VALUES.find((locale) => {
    // The Spanish locale code is "sp" while browsers report "es-*".
    const browserPrefix = locale === ELocale.Sp ? "es" : locale;
    return lang.startsWith(browserPrefix);
  });

  return matchedBrowserLocale ?? ELocale.En;
}
