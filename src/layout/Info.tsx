import { useEffect } from "react";

import { Tags } from "@root/components/Tags/Tags";
import { ESection, toSectionHash } from "@root/utils/sections";
import { CV_PATH } from "@root/constants/paths";
import {
  DESKTOP_MIN_WIDTH_MEDIA_QUERY,
  MIN_ANIMATED_VIEWPORT_MEDIA_QUERY,
} from "@root/constants/mediaQueries";
import { SectionHeading } from "@root/components/SectionHeading";
import { useHeroTyping } from "@root/hooks/useHeroTyping";
import { useI18n } from "@root/hooks/useI18n";
import { useMediaQuery } from "@root/hooks/useMediaQuery";
import { ETranslationKey } from "@root/i18n/types";
import { TypingCursor } from "@root/components/TypingCursor";
import { TypingText } from "@root/components/TypingText";
import {
  DEFAULT_CHAR_COUNT,
  DISABLED_TAB_INDEX,
  ENABLED_TAB_INDEX,
} from "@root/constants/hero";
import type { SkillInteractionProps } from "@root/components/types/skills";

type InfoProps = SkillInteractionProps & {
  onSecondaryContentVisibilityChange: (isVisible: boolean) => void;
  onHeroPrintingStateChange: (isPrinting: boolean) => void;
};

export function Info(props: InfoProps) {
  const {
    hoveredSkill = null,
    onSkillEnter,
    onSkillLeave,
    onSecondaryContentVisibilityChange,
    onHeroPrintingStateChange,
  } = props;
  const i18n = useI18n();
  const isDesktopViewport = useMediaQuery(DESKTOP_MIN_WIDTH_MEDIA_QUERY, false);
  const isAnimationViewport = useMediaQuery(
    MIN_ANIMATED_VIEWPORT_MEDIA_QUERY,
    false,
  );

  const hiText = i18n.t(ETranslationKey.HeroHiIm);
  const nameText = i18n.t(ETranslationKey.HeroName);
  const surnameText = i18n.t(ETranslationKey.HeroSurname);
  const roleText = i18n.t(ETranslationKey.HeroRole);
  const engineeringToolkitText = i18n.t(ETranslationKey.HeroEngineeringToolkit);
  const needMoreDetailsText = i18n.t(ETranslationKey.HeroNeedMoreDetails);
  const cvDownloadText = i18n.t(ETranslationKey.HeroCvDownload);
  const viewProjectsText = i18n.t(ETranslationKey.HeroViewProjects);
  const {
    engineeringToolkitBaseText,
    visibleHiChars,
    visibleName,
    visibleSurname,
    visibleRoleChars,
    visibleEngineeringToolkitBaseChars,
    isEngineeringToolkitColonVisible,
    isLineVisible,
    isHiTyping,
    isNameTyping,
    isTypingNameRow,
    isRoleTyping,
    isEngineeringToolkitTyping,
    isNeedMoreDetailsTypingStarted,
    isCtaVisible,
    visibleNeedMoreDetailsChars,
    showSecondaryContent,
    isSecondaryContentReady,
    skipTyping,
  } = useHeroTyping(
    {
      hi: hiText,
      name: nameText,
      surname: surnameText,
      role: roleText,
      engineeringToolkit: engineeringToolkitText,
      needMoreDetails: needMoreDetailsText,
    },
    isDesktopViewport,
    isAnimationViewport,
  );

  function renderTypingCursor(shouldRender: boolean, color?: string) {
    if (!shouldRender) {
      return null;
    }

    return <TypingCursor color={color} />;
  }

  useEffect(() => {
    onHeroPrintingStateChange(!isSecondaryContentReady);
    onSecondaryContentVisibilityChange(isSecondaryContentReady);
  }, [
    isSecondaryContentReady,
    onHeroPrintingStateChange,
    onSecondaryContentVisibilityChange,
  ]);

  function handleTypingSkip() {
    skipTyping();
  }

  const hiTypingCursor = renderTypingCursor(isHiTyping);
  const nameTypingCursor = renderTypingCursor(isNameTyping && isTypingNameRow);
  const surnameTypingCursor = renderTypingCursor(
    isNameTyping && !isTypingNameRow,
  );
  const roleTypingCursor = renderTypingCursor(
    isRoleTyping,
    "var(--color-accent)",
  );
  const engineeringToolkitTypingCursor = renderTypingCursor(
    isEngineeringToolkitTyping,
  );
  const needMoreDetailsTypingCursor = renderTypingCursor(
    isNeedMoreDetailsTypingStarted &&
      visibleNeedMoreDetailsChars < needMoreDetailsText.length,
  );
  const ctaClassName = isCtaVisible
    ? "compact-control shrink-0 whitespace-nowrap"
    : "compact-control compact-control--pending shrink-0 whitespace-nowrap";
  let engineeringToolkitColon = null;

  if (isEngineeringToolkitColonVisible) {
    engineeringToolkitColon = <span>:</span>;
  }

  let description = null;

  if (showSecondaryContent) {
    description = (
      <div className="hero-info__secondary">
        <Tags
          hoveredSkill={hoveredSkill}
          onSkillEnter={onSkillEnter}
          onSkillLeave={onSkillLeave}
        />

        <div className="hero-info__footer mt-6 flex shrink-0 flex-nowrap items-center justify-end gap-2 text-base leading-[1.4] whitespace-nowrap max-[1025px]:flex-wrap max-[1025px]:justify-start max-[1025px]:text-[clamp(0.875rem,3.8vw,1.125rem)] max-[640px]:flex-col max-[640px]:items-start min-[1025px]:max-[1366px]:text-sm">
          <p className="shrink-0 font-medium text-white">
            <TypingText text={needMoreDetailsText}>
              {needMoreDetailsText.slice(0, visibleNeedMoreDetailsChars)}
              {needMoreDetailsTypingCursor}
            </TypingText>
          </p>
          <a
            className={`${ctaClassName} max-[1024px]:w-full max-[1024px]:justify-center`}
            href={CV_PATH}
            target="_blank"
            rel="noreferrer"
            aria-hidden={!isCtaVisible}
            tabIndex={isCtaVisible ? ENABLED_TAB_INDEX : DISABLED_TAB_INDEX}
          >
            {cvDownloadText}
          </a>
          <a
            className={`${ctaClassName} compact-control--desktop-only`}
            href={toSectionHash(ESection.Projects)}
            aria-hidden={!isCtaVisible}
            tabIndex={isCtaVisible ? ENABLED_TAB_INDEX : DISABLED_TAB_INDEX}
          >
            {viewProjectsText}
          </a>
        </div>
      </div>
    );
  }

  return (
    <div
      className="hero-info flex min-h-0 min-w-0 flex-col px-10 pt-11 pb-7 max-[1025px]:p-0 min-[1025px]:max-[1174px]:px-4"
      onPointerDownCapture={handleTypingSkip}
      onFocusCapture={handleTypingSkip}
    >
      <div className="mb-4 shrink-0">
        <SectionHeading
          animateLine
          isLineVisible={isLineVisible}
          title={
            <TypingText text={hiText}>
              {hiText.slice(0, visibleHiChars)}
              {hiTypingCursor}
            </TypingText>
          }
        />
      </div>

      <div className="-mt-[2.8125rem] flex shrink-0 items-start gap-6 min-[1367px]:-mt-[3.125rem] max-[1025px]:mt-2 max-[640px]:gap-4">
        <h1 className="text-6xl font-bold uppercase leading-none tracking-[-0.02em] text-white max-[1366px]:text-5xl min-[640px]:max-[1025px]:flex min-[640px]:max-[1025px]:items-end min-[640px]:max-[1025px]:gap-3">
          <span className="block">
            <TypingText text={nameText}>
              {visibleName}
              {nameTypingCursor}
            </TypingText>
          </span>
          <span className="mt-1 block min-[640px]:mt-0 max-[640px]:mt-4">
            <TypingText text={surnameText}>
              {visibleSurname}
              {surnameTypingCursor}
            </TypingText>
          </span>
        </h1>
      </div>

      <p className="mt-6 shrink-0 text-[1.25rem] font-medium uppercase text-[color:var(--color-accent)] min-[1025px]:max-[1366px]:text-sm max-[1025px]:text-[1.125rem]">
        <TypingText text={roleText}>
          {roleText.slice(0, visibleRoleChars)}
          {roleTypingCursor}
        </TypingText>
      </p>

      <p className="hero-info__toolkit-heading mt-4 shrink-0 whitespace-nowrap text-[1rem] font-medium uppercase text-white min-[1025px]:max-[1366px]:text-[0.875rem] max-[1025px]:text-[0.9375rem]">
        <TypingText text={`${engineeringToolkitBaseText}:`}>
          {engineeringToolkitBaseText.slice(
            DEFAULT_CHAR_COUNT,
            visibleEngineeringToolkitBaseChars,
          )}
          {engineeringToolkitColon}
          {engineeringToolkitTypingCursor}
        </TypingText>
      </p>

      {description}
    </div>
  );
}
