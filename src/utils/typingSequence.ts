export type TypingStep = {
  length: number;
  intervalMs: number;
  charsPerTick?: number;
  delayMs?: number;
};

export type TypingProgress = {
  stepIndex: number;
  visibleChars: number;
  isStarted: boolean;
};

type Schedule = (callback: () => void, delayMs: number) => () => void;

const scheduleTimeout: Schedule = (callback, delayMs) => {
  const id = globalThis.setTimeout(callback, delayMs);
  return () => globalThis.clearTimeout(id);
};

export function startTypingSequence(
  steps: readonly TypingStep[],
  onProgress: (progress: TypingProgress) => void,
  onComplete: () => void,
  schedule: Schedule = scheduleTimeout,
) {
  let isCancelled = false;
  let cancelPending: (() => void) | undefined;

  function startStep(stepIndex: number) {
    if (isCancelled) return;

    const step = steps[stepIndex];

    if (!step) {
      onProgress({ stepIndex, visibleChars: 0, isStarted: false });
      onComplete();
      return;
    }

    const { charsPerTick = 1, length, intervalMs, delayMs } = step;
    let visibleChars = 0;

    function tick() {
      if (isCancelled) return;
      visibleChars = Math.min(visibleChars + charsPerTick, length);
      onProgress({ stepIndex, visibleChars, isStarted: true });

      if (visibleChars >= length) {
        startStep(stepIndex + 1);
      } else {
        cancelPending = schedule(tick, intervalMs);
      }
    }

    function begin() {
      if (isCancelled) return;
      onProgress({ stepIndex, visibleChars, isStarted: true });
      if (length === 0) {
        startStep(stepIndex + 1);
      } else {
        cancelPending = schedule(tick, intervalMs);
      }
    }

    if (delayMs) {
      onProgress({ stepIndex, visibleChars, isStarted: false });
      cancelPending = schedule(begin, delayMs);
    } else {
      begin();
    }
  }

  startStep(0);

  return () => {
    isCancelled = true;
    cancelPending?.();
  };
}
