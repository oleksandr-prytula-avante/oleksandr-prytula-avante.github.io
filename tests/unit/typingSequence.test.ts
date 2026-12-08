import assert from "node:assert/strict";
import test from "node:test";

import { startTypingSequence } from "../../src/utils/typingSequence.ts";

test("typing sequence advances through every step in order", () => {
  const progress: Array<[number, number]> = [];
  const scheduled: Array<() => void> = [];
  let completed = false;

  startTypingSequence(
    [
      { length: 2, intervalMs: 10 },
      { length: 1, intervalMs: 10 },
    ],
    ({ stepIndex, visibleChars }) => progress.push([stepIndex, visibleChars]),
    () => {
      completed = true;
    },
    (callback) => {
      scheduled.push(callback);
      return () => undefined;
    },
  );

  while (scheduled.length > 0) scheduled.shift()?.();

  assert.equal(completed, true);
  assert.deepEqual(progress.at(-1), [2, 0]);
  assert.ok(progress.some(([step, chars]) => step === 0 && chars === 2));
  assert.ok(progress.some(([step, chars]) => step === 1 && chars === 1));
});

test("typing sequence cancellation prevents pending progress", () => {
  const scheduled: Array<() => void> = [];
  let progressEvents = 0;
  const cancel = startTypingSequence(
    [{ length: 3, intervalMs: 10 }],
    () => {
      progressEvents += 1;
    },
    () => assert.fail("cancelled sequence must not complete"),
    (callback) => {
      scheduled.push(callback);
      return () => undefined;
    },
  );

  cancel();
  scheduled.forEach((callback) => callback());
  assert.equal(progressEvents, 1);
});

test("typing sequence honors per-step start delay", () => {
  const scheduled: Array<() => void> = [];
  const events: Array<{
    stepIndex: number;
    visibleChars: number;
    isStarted: boolean;
  }> = [];
  let completed = false;

  startTypingSequence(
    [{ length: 1, intervalMs: 10, delayMs: 50 }],
    (progress) => events.push(progress),
    () => {
      completed = true;
    },
    (callback) => {
      scheduled.push(callback);
      return () => undefined;
    },
  );

  // The step announces itself as not-yet-started while the delay runs.
  assert.deepEqual(events, [
    { stepIndex: 0, visibleChars: 0, isStarted: false },
  ]);
  assert.equal(scheduled.length, 1);

  scheduled.shift()?.();
  assert.deepEqual(events.at(-1), {
    stepIndex: 0,
    visibleChars: 0,
    isStarted: true,
  });

  while (scheduled.length > 0) scheduled.shift()?.();
  assert.equal(completed, true);
});

test("typing sequence caps charsPerTick overshoot at the step length", () => {
  const scheduled: Array<() => void> = [];
  const seen: number[] = [];

  startTypingSequence(
    [{ length: 3, intervalMs: 10, charsPerTick: 2 }],
    ({ visibleChars }) => seen.push(visibleChars),
    () => undefined,
    (callback) => {
      scheduled.push(callback);
      return () => undefined;
    },
  );

  while (scheduled.length > 0) scheduled.shift()?.();

  // Final 0 is the completion progress event past the last step.
  assert.deepEqual(seen, [0, 2, 3, 0]);
});

test("typing sequence advances immediately past zero-length steps", () => {
  const scheduled: Array<() => void> = [];
  let completed = false;

  startTypingSequence(
    [
      { length: 0, intervalMs: 10 },
      { length: 1, intervalMs: 10 },
    ],
    () => undefined,
    () => {
      completed = true;
    },
    (callback) => {
      scheduled.push(callback);
      return () => undefined;
    },
  );

  while (scheduled.length > 0) scheduled.shift()?.();
  assert.equal(completed, true);
});
