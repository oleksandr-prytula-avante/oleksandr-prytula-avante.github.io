import { useCallback, useEffect, useState } from "react";

import {
  startTypingSequence,
  type TypingStep,
  type TypingProgress,
} from "@root/utils/typingSequence";

export function useTypingSequence(
  steps: readonly TypingStep[],
  isEnabled: boolean,
) {
  const [isCompleted, setIsCompleted] = useState(false);
  const [progress, setProgress] = useState<TypingProgress>({
    stepIndex: 0,
    visibleChars: 0,
    isStarted: false,
  });

  useEffect(() => {
    if (!isEnabled || isCompleted) return;
    return startTypingSequence(steps, setProgress, () => setIsCompleted(true));
  }, [isCompleted, isEnabled, steps]);

  // Completing immediately (used on first pointer/focus interaction in
  // the hero) cancels pending timers via the effect cleanup below.
  const skip = useCallback(() => {
    setIsCompleted(true);
  }, []);

  function getStep(index: number) {
    const isFinished = isCompleted || !isEnabled || progress.stepIndex > index;
    const isStarted =
      isFinished || (progress.stepIndex === index && progress.isStarted);
    let visibleChars = 0;

    if (isFinished) {
      visibleChars = steps[index]?.length ?? 0;
    } else if (progress.stepIndex === index) {
      visibleChars = progress.visibleChars;
    }

    return {
      isStarted,
      isFinished,
      visibleChars,
    };
  }

  return { getStep, skip };
}
