import { useCallback, useEffect, useState } from "react";
import type { SetStateAction } from "react";

import { ELocale } from "./types";
import type { ETranslationKey } from "./types";
import { TRANSLATIONS } from "./translations";
import { LOCALE_VALUES, LOCALE_STORAGE_KEY } from "@root/constants/locale";
import { applyLocaleMetadata } from "./metadata";
import { getPreferredBrowserLocale } from "@root/utils/locale";
import { toDisplayText } from "@root/utils/text";

export function useLocale(initialLocale: ELocale = ELocale.En) {
  const [locale, setLocale] = useState<ELocale>(initialLocale);

  useEffect(() => {
    let localeTimer = 0;

    try {
      const browserLocale = getPreferredBrowserLocale();

      localeTimer = window.setTimeout(() => {
        setLocale((currentLocale) => {
          return currentLocale === browserLocale
            ? currentLocale
            : browserLocale;
        });
      }, 0);
    } catch {
      // ignore
    }

    return () => {
      window.clearTimeout(localeTimer);
    };
  }, []);

  const setLocaleWithUrl = useCallback(
    (nextLocale: SetStateAction<ELocale>) => {
      setLocale((currentLocale) => {
        const resolvedLocale =
          typeof nextLocale === "function"
            ? nextLocale(currentLocale)
            : nextLocale;

        try {
          const url = new URL(window.location.href);
          url.searchParams.set("lang", resolvedLocale);
          window.history.replaceState(null, "", url);
        } catch {
          // The locale still changes when URL APIs are unavailable.
        }

        return resolvedLocale;
      });
    },
    [],
  );

  useEffect(() => {
    try {
      if (typeof window !== "undefined") {
        window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
      }
    } catch {
      // ignore
    }
  }, [locale]);

  useEffect(() => {
    applyLocaleMetadata(locale);
  }, [locale]);

  const t = useCallback(
    (key: ETranslationKey) => {
      const value =
        TRANSLATIONS[locale][key] ?? TRANSLATIONS[ELocale.En][key] ?? key;

      return toDisplayText(value);
    },
    [locale],
  );

  return {
    locale,
    setLocale: setLocaleWithUrl,
    t,
    languageOptions: LOCALE_VALUES,
  };
}
