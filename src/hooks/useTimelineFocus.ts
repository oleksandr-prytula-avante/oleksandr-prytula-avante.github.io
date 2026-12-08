/* eslint-disable react-hooks/set-state-in-effect -- DOM measurement and animation phase synchronization require effect updates. */
// Desktop timeline focus machine: Idle → Preparing → Entering → Focused
// → Exiting. Geometry (per-item shift from the first row) is measured
// from the live DOM before Entering so CSS transforms animate from
// correct positions; see spec §10/§18 before touching timings here.
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type RefObject,
} from "react";

import { EFocusPhase } from "@root/enums/timeline";
import { TIMELINE_FOCUS_TRANSITION_MS } from "@root/constants/animations";
import {
  TIMELINE_EMPTY_STATE_VALUE,
  TIMELINE_FIRST_ITEM_INDEX,
} from "@root/constants/timeline";

type UseTimelineFocusOptions = {
  listRef: RefObject<HTMLUListElement | null>;
  articleRef: RefObject<HTMLElement | null>;
  isDesktopViewport: boolean;
  isTimelineActive: boolean;
  shouldRevealItems: boolean;
  itemCount: number;
  onViewportResizeMeasure?: () => void;
};

export function useTimelineFocus({
  listRef,
  articleRef,
  isDesktopViewport,
  isTimelineActive,
  shouldRevealItems,
  itemCount,
  onViewportResizeMeasure,
}: UseTimelineFocusOptions) {
  const [focusedItemId, setFocusedItemId] = useState<string | null>(null);
  const [focusPhase, setFocusPhase] = useState<EFocusPhase>(EFocusPhase.Idle);
  const [isFocusExitActive, setIsFocusExitActive] = useState(false);
  const [focusShiftById, setFocusShiftById] = useState<Record<
    string,
    number
  > | null>(null);
  const hasFocusedItem = focusedItemId !== null;

  const onViewportResizeMeasureRef = useRef(onViewportResizeMeasure);

  useEffect(() => {
    onViewportResizeMeasureRef.current = onViewportResizeMeasure;
  }, [onViewportResizeMeasure]);

  const resetFocusState = useCallback(() => {
    setFocusedItemId(null);
    setFocusPhase(EFocusPhase.Idle);
    setIsFocusExitActive(false);
  }, []);

  const measureFocusShiftFromLayout = useCallback(() => {
    const listElement = listRef.current;

    if (!listElement) {
      setFocusShiftById(null);

      return;
    }

    const itemElements = Array.from(
      listElement.querySelectorAll<HTMLElement>("[data-timeline-item-id]"),
    );

    const firstElement = itemElements[TIMELINE_FIRST_ITEM_INDEX];

    if (!firstElement) {
      setFocusShiftById(null);
      return;
    }

    const firstTop = firstElement.getBoundingClientRect().top;
    const firstItemId = firstElement.dataset.timelineItemId;
    const nextShiftById: Record<string, number> = {};

    itemElements.forEach((itemElement) => {
      const itemId = itemElement.dataset.timelineItemId;

      if (!itemId) {
        return;
      }

      const itemTop = itemElement.getBoundingClientRect().top;

      nextShiftById[itemId] = Math.round(itemTop - firstTop);
    });

    if (firstItemId) {
      nextShiftById[firstItemId] = TIMELINE_EMPTY_STATE_VALUE;
    }

    setFocusShiftById(nextShiftById);
  }, [listRef]);

  useEffect(() => {
    if (!isTimelineActive || !isDesktopViewport) {
      resetFocusState();
    }
  }, [isTimelineActive, isDesktopViewport, resetFocusState]);

  useEffect(() => {
    if (!focusedItemId || focusPhase !== EFocusPhase.Preparing) {
      return;
    }

    measureFocusShiftFromLayout();

    // Two frames: re-measure after layout settles, then start Entering
    // so the transform animates from settled geometry (not mid-layout).
    let secondRafId = TIMELINE_EMPTY_STATE_VALUE;

    const firstRafId = window.requestAnimationFrame(() => {
      measureFocusShiftFromLayout();
      secondRafId = window.requestAnimationFrame(() => {
        setFocusPhase(EFocusPhase.Entering);
      });
    });

    return () => {
      window.cancelAnimationFrame(firstRafId);
      window.cancelAnimationFrame(secondRafId);
    };
  }, [focusedItemId, focusPhase, measureFocusShiftFromLayout]);

  useEffect(() => {
    if (!focusedItemId || focusPhase !== EFocusPhase.Entering) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setFocusPhase(EFocusPhase.Focused);
    }, TIMELINE_FOCUS_TRANSITION_MS);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [focusedItemId, focusPhase]);

  useEffect(() => {
    if (!focusedItemId || focusPhase !== EFocusPhase.Exiting) {
      return;
    }

    setIsFocusExitActive(false);

    const rafId = window.requestAnimationFrame(() => {
      setIsFocusExitActive(true);
    });

    const timeoutId = window.setTimeout(() => {
      setFocusedItemId(null);
      setFocusPhase(EFocusPhase.Idle);
      setIsFocusExitActive(false);
    }, TIMELINE_FOCUS_TRANSITION_MS);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timeoutId);
    };
  }, [focusedItemId, focusPhase]);

  useEffect(() => {
    const listElement = listRef.current;

    if (!listElement) {
      setFocusShiftById(null);
      return;
    }

    measureFocusShiftFromLayout();
    const rafId = window.requestAnimationFrame(measureFocusShiftFromLayout);

    let previousViewportHeight = window.innerHeight;

    function handleVerticalResize() {
      const nextViewportHeight = window.innerHeight;

      if (nextViewportHeight === previousViewportHeight) {
        return;
      }

      previousViewportHeight = nextViewportHeight;
      measureFocusShiftFromLayout();
      onViewportResizeMeasureRef.current?.();
    }

    window.addEventListener("resize", handleVerticalResize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleVerticalResize);
    };
  }, [shouldRevealItems, listRef, measureFocusShiftFromLayout]);

  function toggleFocusedItem(itemId: string, isTargetItem: boolean) {
    if (itemCount === 1) {
      if (isTargetItem) {
        resetFocusState();
      } else {
        setFocusedItemId(itemId);
        setFocusPhase(EFocusPhase.Focused);
      }
      return;
    }

    if (focusPhase === EFocusPhase.Idle) {
      measureFocusShiftFromLayout();
      articleRef.current?.scrollTo({ top: 0, behavior: "instant" });
      setFocusedItemId(itemId);
      setFocusPhase(EFocusPhase.Preparing);
      return;
    }

    if (focusPhase === EFocusPhase.Focused && isTargetItem) {
      setFocusPhase(EFocusPhase.Exiting);
    }
  }

  return {
    focusedItemId,
    focusPhase,
    isFocusExitActive,
    hasFocusedItem,
    focusShiftById,
    toggleFocusedItem,
  };
}
