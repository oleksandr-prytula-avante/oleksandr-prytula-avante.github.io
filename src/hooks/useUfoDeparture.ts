import { useEffect, useState } from "react";

import {
  createUfoDepartureScheduler,
  type UfoDepartureScheduler,
} from "@root/utils/ufoDepartureScheduler";

const UFO_DEPARTURE_MIN_DELAY_MS = 14_000;
const UFO_DEPARTURE_MAX_DELAY_MS = 32_000;
export const UFO_DEPARTURE_DURATION_MS = 1_200;

export type UfoDepartureChannel = "header" | "main";

type DepartureChannelState = {
  listeners: Set<(isDeparting: boolean) => void>;
  subscriberCount: number;
  scheduler?: UfoDepartureScheduler;
};

// Departures are shared per channel so that duplicated instances of the
// same UFO (closed mobile header and open-menu header) depart together
// instead of jumping on independent random timers. The scheduling state
// machine itself lives in utils/ufoDepartureScheduler (unit-tested).
const channels = new Map<UfoDepartureChannel, DepartureChannelState>();

function getChannelState(channel: UfoDepartureChannel) {
  let state = channels.get(channel);

  if (!state) {
    state = { listeners: new Set(), subscriberCount: 0 };
    channels.set(channel, state);
  }

  return state;
}

export function useUfoDeparture(channel: UfoDepartureChannel = "main") {
  const [isDeparting, setIsDeparting] = useState(
    () => channels.get(channel)?.scheduler?.isDeparting() ?? false,
  );

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    if (reducedMotionQuery.matches) {
      return;
    }

    const state = getChannelState(channel);
    state.listeners.add(setIsDeparting);
    state.subscriberCount += 1;

    if (state.subscriberCount === 1 && !state.scheduler) {
      state.scheduler = createUfoDepartureScheduler({
        minDelayMs: UFO_DEPARTURE_MIN_DELAY_MS,
        maxDelayMs: UFO_DEPARTURE_MAX_DELAY_MS,
        durationMs: UFO_DEPARTURE_DURATION_MS,
        onDepartingChange: (nextIsDeparting) => {
          state.listeners.forEach((listener) => listener(nextIsDeparting));
        },
      });
      state.scheduler.start();
    }

    return () => {
      state.listeners.delete(setIsDeparting);
      state.subscriberCount -= 1;

      if (state.subscriberCount === 0) {
        state.scheduler?.stop();
        channels.delete(channel);
      }
    };
  }, [channel]);

  return isDeparting;
}
