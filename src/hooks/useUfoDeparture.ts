import { useEffect, useState } from "react";

const UFO_DEPARTURE_MIN_DELAY_MS = 14_000;
const UFO_DEPARTURE_MAX_DELAY_MS = 32_000;
export const UFO_DEPARTURE_DURATION_MS = 1_200;

export type UfoDepartureChannel = "header" | "main";

type DepartureChannelState = {
  listeners: Set<(isDeparting: boolean) => void>;
  subscriberCount: number;
  isDeparting: boolean;
  departureTimer?: number;
  resetTimer?: number;
};

// Departures are shared per channel so that duplicated instances of the
// same UFO (closed mobile header and open-menu header) depart together
// instead of jumping on independent random timers.
const channels = new Map<UfoDepartureChannel, DepartureChannelState>();

function getChannelState(channel: UfoDepartureChannel) {
  let state = channels.get(channel);

  if (!state) {
    state = { listeners: new Set(), subscriberCount: 0, isDeparting: false };
    channels.set(channel, state);
  }

  return state;
}

function getRandomDelay() {
  return (
    UFO_DEPARTURE_MIN_DELAY_MS +
    Math.random() * (UFO_DEPARTURE_MAX_DELAY_MS - UFO_DEPARTURE_MIN_DELAY_MS)
  );
}

function notifyListeners(state: DepartureChannelState) {
  state.listeners.forEach((listener) => listener(state.isDeparting));
}

function scheduleDeparture(state: DepartureChannelState) {
  state.departureTimer = window.setTimeout(() => {
    state.isDeparting = true;
    notifyListeners(state);

    state.resetTimer = window.setTimeout(() => {
      state.isDeparting = false;
      notifyListeners(state);
      scheduleDeparture(state);
    }, UFO_DEPARTURE_DURATION_MS);
  }, getRandomDelay());
}

export function useUfoDeparture(channel: UfoDepartureChannel = "main") {
  const [isDeparting, setIsDeparting] = useState(
    () => getChannelState(channel).isDeparting,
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

    if (state.subscriberCount === 1) {
      scheduleDeparture(state);
    }

    return () => {
      state.listeners.delete(setIsDeparting);
      state.subscriberCount -= 1;

      if (state.subscriberCount === 0) {
        window.clearTimeout(state.departureTimer);
        window.clearTimeout(state.resetTimer);
        state.isDeparting = false;
      }
    };
  }, [channel]);

  return isDeparting;
}
