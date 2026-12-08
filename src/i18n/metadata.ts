import { HTML_LANGUAGE_BY_LOCALE } from "@root/constants/locale";
import { SEO_BY_LOCALE, SITE_URL } from "@root/constants/seo";
import type { ELocale } from "./types";

export function applyLocaleMetadata(locale: ELocale) {
  const metadata = SEO_BY_LOCALE[locale];
  const language = HTML_LANGUAGE_BY_LOCALE[locale];
  document.documentElement.lang = language;
  document.title = metadata.title;

  const setMeta = (selector: string, value: string) => {
    document
      .querySelector<HTMLMetaElement>(selector)
      ?.setAttribute("content", value);
  };
  setMeta('meta[name="description"]', metadata.description);
  setMeta('meta[property="og:title"]', metadata.title);
  setMeta('meta[property="og:description"]', metadata.description);
  setMeta('meta[property="og:locale"]', language);
  setMeta('meta[name="twitter:title"]', metadata.title);
  setMeta('meta[name="twitter:description"]', metadata.description);

  document
    .querySelector<HTMLLinkElement>('link[rel="canonical"]')
    ?.setAttribute("href", `${SITE_URL}?lang=${locale}`);
}
