import { ELocale } from "./types";
import type { Translations } from "./types";
import { EN_TRANSLATIONS } from "./locales/en";
import { RU_TRANSLATIONS } from "./locales/ru";
import { SP_TRANSLATIONS } from "./locales/sp";
import { DE_TRANSLATIONS } from "./locales/de";

export const TRANSLATIONS: Record<ELocale, Translations> = {
  [ELocale.En]: EN_TRANSLATIONS,
  [ELocale.Ru]: RU_TRANSLATIONS,
  [ELocale.Sp]: SP_TRANSLATIONS,
  [ELocale.De]: DE_TRANSLATIONS,
};
