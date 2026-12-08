import assert from "node:assert/strict";
import { test } from "node:test";

import { createUfoDepartureScheduler } from "../../src/utils/ufoDepartureScheduler.ts";

// Manual timer harness: records scheduled callbacks instead of waiting
// real seconds, mirroring the typingSequence test harness.
function createHarness(randomValues: number[]) {
  const scheduled: Array<{ callback: () => void; delay: number; id: number }> =
    [];
  const cleared: number[] = [];
  let nextId = 1;
  let randomIndex = 0;

  return {
    scheduled,
    cleared,
    runNext() {
      const next = scheduled.shift();
      next?.callback();
      return next;
    },
    options: {
      minDelayMs: 1_000,
      maxDelayMs: 3_000,
      durationMs: 500,
      random: () =>
        randomValues[Math.min(randomIndex++, randomValues.length - 1)],
      setTimeoutFn: (callback: () => void, delay: number) => {
        const id = nextId++;
        scheduled.push({ callback, delay, id });
        return id;
      },
      clearTimeoutFn: (id: number) => {
        cleared.push(id);
      },
    },
  };
}

test("scheduler departs after the randomized delay, resets, and reschedules", () => {
  const harness = createHarness([0.5, 0]);
  const changes: boolean[] = [];
  const scheduler = createUfoDepartureScheduler({
    ...harness.options,
    onDepartingChange: (value) => changes.push(value),
  });

  scheduler.start();

  // random() = 0.5 → delay halfway between min and max.
  assert.equal(harness.scheduled.length, 1);
  assert.equal(harness.scheduled[0].delay, 2_000);
  assert.equal(scheduler.isDeparting(), false);

  harness.runNext();
  assert.equal(scheduler.isDeparting(), true);
  assert.deepEqual(changes, [true]);
  assert.equal(harness.scheduled[0].delay, 500);

  harness.runNext();
  assert.equal(scheduler.isDeparting(), false);
  assert.deepEqual(changes, [true, false]);

  // Rescheduled with the next random value (0 → minimum delay).
  assert.equal(harness.scheduled.length, 1);
  assert.equal(harness.scheduled[0].delay, 1_000);
});

test("scheduler stop clears timers and blocks pending callbacks", () => {
  const harness = createHarness([0]);
  const changes: boolean[] = [];
  const scheduler = createUfoDepartureScheduler({
    ...harness.options,
    onDepartingChange: (value) => changes.push(value),
  });

  scheduler.start();
  const pending = harness.scheduled[0];
  scheduler.stop();

  assert.deepEqual(harness.cleared, [pending.id]);
  pending.callback();
  assert.deepEqual(changes, []);
  assert.equal(scheduler.isDeparting(), false);
});

test("scheduler stop during departure prevents the reset callback", () => {
  const harness = createHarness([0]);
  const changes: boolean[] = [];
  const scheduler = createUfoDepartureScheduler({
    ...harness.options,
    onDepartingChange: (value) => changes.push(value),
  });

  scheduler.start();
  harness.runNext();
  assert.equal(scheduler.isDeparting(), true);

  const pendingReset = harness.scheduled[0];
  scheduler.stop();
  assert.equal(scheduler.isDeparting(), false);

  pendingReset.callback();
  assert.deepEqual(changes, [true]);
});
