import type { MouseEvent } from "react";

import { useI18n } from "@root/hooks/useI18n";
import { ELocale, LOCALE_LABEL_KEYS } from "@root/i18n/types";

type MobileLanguageSwitcherProps = {
  isDisabled?: boolean;
};

export function MobileLanguageSwitcher(props: MobileLanguageSwitcherProps) {
  const { isDisabled = false } = props;
  const i18n = useI18n();

  function handleLocaleClick(event: MouseEvent<HTMLButtonElement>) {
    if (isDisabled) {
      return;
    }

    const nextLocale = event.currentTarget.dataset.locale as
      ELocale | undefined;

    if (!nextLocale) {
      return;
    }

    i18n.setLocale(nextLocale);
  }

  return (
    <div className="mt-8 flex w-full flex-wrap items-center justify-center gap-3">
      {i18n.languageOptions.map((nextLocale) => {
        const isActiveLocale = nextLocale === i18n.locale;
        let buttonClassName =
          "subtle-border subtle-border--quiet control-label relative flex h-10 min-w-14 cursor-pointer items-center justify-center rounded-full border bg-white/2 px-4 text-[0.875rem] text-white/80 transition-colors duration-200 ease-out hover:bg-white/8 hover:text-white focus-visible:bg-white/8 focus-visible:text-white";

        if (isDisabled) {
          buttonClassName =
            "subtle-border subtle-border--quiet control-label relative flex h-10 min-w-14 cursor-not-allowed items-center justify-center rounded-full border bg-white/5 px-4 text-[0.875rem] text-white/50";
        } else if (isActiveLocale) {
          buttonClassName =
            "subtle-border subtle-border--quiet control-label relative flex h-10 min-w-14 cursor-pointer items-center justify-center rounded-full border bg-white/8 px-4 text-[0.875rem] text-white";
        }

        return (
          <button
            key={nextLocale}
            type="button"
            data-locale={nextLocale}
            className={buttonClassName}
            onClick={handleLocaleClick}
            disabled={isDisabled}
            aria-pressed={isActiveLocale}
          >
            {i18n.t(LOCALE_LABEL_KEYS[nextLocale])}
          </button>
        );
      })}
    </div>
  );
}
