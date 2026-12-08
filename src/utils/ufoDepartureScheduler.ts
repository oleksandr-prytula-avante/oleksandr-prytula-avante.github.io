// Randomized UFO departure scheduler: after a random delay the UFO
// departs for a fixed duration, then the cycle reschedules. Timers and
// randomness are injectable so the state machine is unit-testable
// without waiting real seconds.

type UfoDepartureSchedulerOptions = {
  minDelayMs: number;
  maxDelayMs: number;
  durationMs: number;
  onDepartingChange: (isDeparting: boolean) => void;
  random?: () => number;
  setTimeoutFn?: (callback: () => void, delayMs: number) => number;
  clearTimeoutFn?: (timeoutId: number) => void;
};

export type UfoDepartureScheduler = {
  start: () => void;
  stop: () => void;
  isDeparting: () => boolean;
};

export function createUfoDepartureScheduler({
  minDelayMs,
  maxDelayMs,
  durationMs,
  onDepartingChange,
  random = Math.random,
  setTimeoutFn = (callback, delayMs) => window.setTimeout(callback, delayMs),
  clearTimeoutFn = (timeoutId) => window.clearTimeout(timeoutId),
}: UfoDepartureSchedulerOptions): UfoDepartureScheduler {
  let isStopped = true;
  let isDeparting = false;
  let departureTimer: number | undefined;
  let resetTimer: number | undefined;

  function scheduleDeparture() {
    const delay = minDelayMs + random() * (maxDelayMs - minDelayMs);

    departureTimer = setTimeoutFn(() => {
      if (isStopped) return;

      isDeparting = true;
      onDepartingChange(true);

      resetTimer = setTimeoutFn(() => {
        if (isStopped) return;

        isDeparting = false;
        onDepartingChange(false);
        scheduleDeparture();
      }, durationMs);
    }, delay);
  }

  return {
    start() {
      if (!isStopped) return;
      isStopped = false;
      scheduleDeparture();
    },
    stop() {
      isStopped = true;
      isDeparting = false;
      if (departureTimer !== undefined) clearTimeoutFn(departureTimer);
      if (resetTimer !== undefined) clearTimeoutFn(resetTimer);
      departureTimer = undefined;
      resetTimer = undefined;
    },
    isDeparting: () => isDeparting,
  };
}
