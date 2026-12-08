// Locale dictionaries spread the English base, so a missing override
// would silently fall back to English at runtime. These tests assert
// presence/non-emptiness everywhere and genuine localization for the
// narrative About story blocks.
import assert from "node:assert/strict";
import { test } from "node:test";

import { ABOUT_STORY_BLOCKS } from "../../src/constants/about.ts";
import { LOCALE_VALUES } from "../../src/constants/locale.ts";
import { ELocale, ETranslationKey } from "../../src/enums/i18n.ts";
import { TRANSLATIONS } from "../../src/i18n/translations.ts";

test("every translation key has a non-empty value in all locales", () => {
  // Dictionary keys are enum values ("locale.en"), not member names.
  const keys = Object.values(ETranslationKey).filter(
    (value): value is ETranslationKey => typeof value === "string",
  );

  for (const locale of LOCALE_VALUES) {
    const dictionary = TRANSLATIONS[locale];

    for (const key of keys) {
      const value = dictionary[key];
      assert.ok(
        typeof value === "string" && value.trim().length > 0,
        `${locale} is missing a non-empty value for ${key}`,
      );
    }
  }
});

test("AC-011 narrative About story blocks are localized in every non-English locale", () => {
  for (const block of ABOUT_STORY_BLOCKS) {
    for (const key of [block.titleKey, block.bodyKey]) {
      const english = TRANSLATIONS[ELocale.En][key];

      for (const locale of [ELocale.Ru, ELocale.Sp, ELocale.De]) {
        assert.notEqual(
          TRANSLATIONS[locale][key],
          english,
          `${locale} copy for ${key} is identical to English`,
        );
      }
    }
  }
});
