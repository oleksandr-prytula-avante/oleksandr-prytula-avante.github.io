import { useMemo } from "react";

import {
  HI_TYPING_INTERVAL_MS,
  ROLE_TYPING_INTERVAL_MS,
  ENGINEERING_TOOLKIT_TYPING_INTERVAL_MS,
  NAME_TYPING_INTERVAL_MS,
  NEED_MORE_DETAILS_TYPING_INTERVAL_MS,
  HERO_TYPING_STEP_DOUBLE_CHARS,
} from "@root/constants/animations";
import {
  ENGINEERING_TOOLKIT_COLON_EXTRA_LENGTH,
  ENGINEERING_TOOLKIT_COLON_TRIM_INDEX,
  NAME_TYPING_START_DELAY_MS,
  NEED_MORE_DETAILS_START_DELAY_MS,
} from "@root/constants/hero";
import { useTypingSequence } from "./useTypingSequence";

// Step order is the on-screen reading order: hi → name → role →
// toolkit heading → prompt. CTA buttons are not a typing step; they
// reveal together once the prompt step finishes (see Info footer).

type HeroTypingTexts = {
  hi: string;
  name: string;
  surname: string;
  role: string;
  engineeringToolkit: string;
  needMoreDetails: string;
};

export function useHeroTyping(
  texts: HeroTypingTexts,
  isDesktopViewport: boolean,
  isAnimationViewport: boolean,
) {
  const {
    hi: hiText,
    name: nameText,
    surname: surnameText,
    role: roleText,
    engineeringToolkit: engineeringToolkitText,
    needMoreDetails: needMoreDetailsText,
  } = texts;
  const fullNameLength = nameText.length + surnameText.length;
  const engineeringToolkitBaseText = engineeringToolkitText.endsWith(":")
    ? engineeringToolkitText.slice(0, ENGINEERING_TOOLKIT_COLON_TRIM_INDEX)
    : engineeringToolkitText;
  const engineeringToolkitTotalLength =
    engineeringToolkitBaseText.length + ENGINEERING_TOOLKIT_COLON_EXTRA_LENGTH;

  const steps = useMemo(
    () => [
      {
        length: hiText.length,
        intervalMs: HI_TYPING_INTERVAL_MS,
        charsPerTick: HERO_TYPING_STEP_DOUBLE_CHARS,
      },
      {
        length: fullNameLength,
        intervalMs: NAME_TYPING_INTERVAL_MS,
        delayMs: NAME_TYPING_START_DELAY_MS,
      },
      { length: roleText.length, intervalMs: ROLE_TYPING_INTERVAL_MS },
      {
        length: engineeringToolkitTotalLength,
        intervalMs: ENGINEERING_TOOLKIT_TYPING_INTERVAL_MS,
      },
      {
        length: needMoreDetailsText.length,
        intervalMs: NEED_MORE_DETAILS_TYPING_INTERVAL_MS,
        delayMs: NEED_MORE_DETAILS_START_DELAY_MS,
      },
    ],
    [
      hiText,
      fullNameLength,
      roleText,
      engineeringToolkitTotalLength,
      needMoreDetailsText,
    ],
  );
  const typing = useTypingSequence(steps, isAnimationViewport);
  const hi = typing.getStep(0);
  const name = typing.getStep(1);
  const role = typing.getStep(2);
  const toolkit = typing.getStep(3);
  const details = typing.getStep(4);
  const visibleHiChars = hi.visibleChars;
  const visibleNameChars = name.visibleChars;
  const visibleRoleChars = role.visibleChars;
  const visibleEngineeringToolkitChars = toolkit.visibleChars;
  const visibleNeedMoreDetailsChars = details.visibleChars;
  // Both CTA buttons appear together once the prompt has finished typing;
  // the CV label itself is rendered statically, never typed into the button.
  const isCtaVisible = details.isFinished;
  const visibleName = nameText.slice(
    0,
    Math.min(visibleNameChars, nameText.length),
  );
  const visibleSurname = surnameText.slice(
    0,
    Math.max(visibleNameChars - nameText.length, 0),
  );
  const visibleEngineeringToolkitBaseChars = Math.min(
    visibleEngineeringToolkitChars,
    engineeringToolkitBaseText.length,
  );
  const isEngineeringToolkitColonVisible =
    visibleEngineeringToolkitChars > engineeringToolkitBaseText.length;
  const isLineVisible = hi.isFinished;
  const isHiTyping = hi.isStarted && !hi.isFinished;
  const isNameTyping = name.isStarted && !name.isFinished;
  const isTypingNameRow = visibleNameChars < nameText.length;
  const isRoleTyping = role.isStarted && !role.isFinished;
  const isEngineeringToolkitTyping = toolkit.isStarted && !toolkit.isFinished;
  const isNeedMoreDetailsTypingStarted = details.isStarted;
  const showSecondaryContent = !isDesktopViewport || toolkit.isFinished;
  const isSecondaryContentReady = isDesktopViewport
    ? toolkit.isStarted
    : details.isFinished;

  return {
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
    skipTyping: typing.skip,
  };
}
