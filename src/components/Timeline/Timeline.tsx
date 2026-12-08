import { useEffect, useRef, useState, type CSSProperties } from "react";

import { EFocusPhase } from "@root/enums/timeline";
import { DESKTOP_MIN_WIDTH_MEDIA_QUERY } from "@root/constants/mediaQueries";
import { useActiveSectionHash } from "@root/hooks/useActiveSectionHash";
import { useMediaQuery } from "@root/hooks/useMediaQuery";
import { useTimelineFocus } from "@root/hooks/useTimelineFocus";
import { useTimelineReveal } from "@root/hooks/useTimelineReveal";
import { ESection, toSectionHash } from "@root/utils/sections";
import { TIMELINE_REVEAL_STAGGER_MS } from "@root/constants/animations";
import { TIMELINE_EMPTY_STATE_VALUE } from "@root/constants/timeline";
import { TimelineItem } from "./TimelineItem";
import type {
  TimelineContentProps,
  TimelineDataItem,
} from "@root/components/types/timeline";

import "./Timeline.css";

type TimelineProps<TItem extends TimelineDataItem> =
  TimelineContentProps<TItem> & {
    items: TItem[];
    activeSectionHash: string;
  };

type TimelineItemRenderState = {
  isTargetItem: boolean;
  isFocused: boolean;
  isExpanded: boolean;
  isDimmed: boolean;
  shouldHideRightContent: boolean;
  isToggleLocked: boolean;
};

export function Timeline<TItem extends TimelineDataItem>(
  props: TimelineProps<TItem>,
) {
  const {
    activeSectionHash,
    items,
    hoveredSkill,
    onSkillEnter,
    onSkillLeave,
    FirstRowComponent,
    SecondRowComponent,
    ThirdRowComponent,
    DetailsComponent,
  } = props;
  const [lineHeight, setLineHeight] = useState(TIMELINE_EMPTY_STATE_VALUE);
  const isDesktopViewport = useMediaQuery(DESKTOP_MIN_WIDTH_MEDIA_QUERY, false);
  const articleRef = useRef<HTMLElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);
  const { activeHash } = useActiveSectionHash(toSectionHash(ESection.About));
  const isTimelineActive =
    !isDesktopViewport || activeHash === activeSectionHash;
  const {
    shouldReveal: shouldRevealItems,
    isComplete: isInitialRevealComplete,
  } = useTimelineReveal(listRef, isTimelineActive, items.length);

  function measureLineGeometry() {
    setLineHeight(
      Math.max(
        listRef.current?.scrollHeight ?? TIMELINE_EMPTY_STATE_VALUE,
        TIMELINE_EMPTY_STATE_VALUE,
      ),
    );
  }

  const {
    focusedItemId,
    focusPhase,
    isFocusExitActive,
    hasFocusedItem,
    focusShiftById,
    toggleFocusedItem,
  } = useTimelineFocus({
    listRef,
    articleRef,
    isDesktopViewport,
    isTimelineActive,
    shouldRevealItems,
    itemCount: items.length,
    onViewportResizeMeasure: measureLineGeometry,
  });

  useEffect(() => {
    const listElement = listRef.current;

    if (!listElement) {
      setLineHeight(TIMELINE_EMPTY_STATE_VALUE);

      return;
    }

    const observedList = listElement;

    measureLineGeometry();

    const rafId = window.requestAnimationFrame(measureLineGeometry);
    const resizeObserver = new ResizeObserver(measureLineGeometry);
    resizeObserver.observe(observedList);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
    };
  }, [focusedItemId, focusPhase, isDesktopViewport, shouldRevealItems]);

  let focusListClass = "";

  if (focusPhase === EFocusPhase.Entering) {
    focusListClass = "timeline-list--focus-entering";
  } else if (focusPhase === EFocusPhase.Focused) {
    focusListClass = "timeline-list--focused";
  } else if (focusPhase === EFocusPhase.Exiting) {
    focusListClass = "timeline-list--focus-exiting";

    if (isFocusExitActive) {
      focusListClass += " timeline-list--focus-exit-active";
    }
  }

  const isFocusedPhase = focusPhase === EFocusPhase.Focused;
  const isTargetFocusPhase =
    focusPhase === EFocusPhase.Preparing ||
    focusPhase === EFocusPhase.Entering ||
    focusPhase === EFocusPhase.Focused;
  const isTransitionPhase =
    focusPhase === EFocusPhase.Preparing ||
    focusPhase === EFocusPhase.Entering ||
    focusPhase === EFocusPhase.Exiting;

  function createHandleTimelineItemToggle(
    itemId: string,
    isTargetItem: boolean,
    isToggleLocked: boolean,
  ) {
    return function handleTimelineItemToggle() {
      if (isToggleLocked || !isDesktopViewport) {
        return;
      }

      toggleFocusedItem(itemId, isTargetItem);
    };
  }

  function getTimelineItemRenderState(itemId: string): TimelineItemRenderState {
    if (!isDesktopViewport) {
      return {
        isTargetItem: false,
        isFocused: false,
        isExpanded: false,
        isDimmed: false,
        shouldHideRightContent: false,
        isToggleLocked: !isInitialRevealComplete,
      };
    }

    const isTargetItem = hasFocusedItem && focusedItemId === itemId;
    const isFocused = isTargetFocusPhase && isTargetItem;
    const isExpanded = isFocusedPhase && isTargetItem;
    const isDimmed = isFocusedPhase && hasFocusedItem && !isTargetItem;
    const isTargetItemMoving =
      items.length > 1 && isTargetItem && isTransitionPhase;
    const shouldHideRightContent =
      (hasFocusedItem && !isTargetItem) || isTargetItemMoving;
    const isToggleLocked =
      !isInitialRevealComplete ||
      isTransitionPhase ||
      (isFocusedPhase && !isTargetItem);

    return {
      isTargetItem,
      isFocused,
      isExpanded,
      isDimmed,
      shouldHideRightContent,
      isToggleLocked,
    };
  }

  function renderTimelineItem(item: TItem, index: number) {
    const itemState = getTimelineItemRenderState(item.id);

    return (
      <TimelineItem
        key={item.id}
        item={item}
        FirstRowComponent={FirstRowComponent}
        SecondRowComponent={SecondRowComponent}
        ThirdRowComponent={ThirdRowComponent}
        DetailsComponent={DetailsComponent}
        hoveredSkill={hoveredSkill}
        onSkillEnter={onSkillEnter}
        onSkillLeave={onSkillLeave}
        shouldHideRightContent={itemState.shouldHideRightContent}
        hasActiveItem={hasFocusedItem}
        isActiveItem={itemState.isTargetItem}
        isExpanded={itemState.isExpanded}
        isFocused={itemState.isFocused}
        isDimmed={itemState.isDimmed}
        itemIndex={index}
        focusShiftPx={focusShiftById?.[item.id] ?? TIMELINE_EMPTY_STATE_VALUE}
        animationDelayMs={index * TIMELINE_REVEAL_STAGGER_MS}
        isToggleDisabled={itemState.isToggleLocked}
        onToggle={createHandleTimelineItemToggle(
          item.id,
          itemState.isTargetItem,
          itemState.isToggleLocked,
        )}
      />
    );
  }

  return (
    <article
      ref={articleRef}
      className={`timeline relative min-w-0 text-white ${isDesktopViewport ? "h-full overflow-y-auto" : "h-auto"}`}
    >
      <span
        className="timeline__rail pointer-events-none absolute z-0 w-px"
        style={!isDesktopViewport ? { height: `${lineHeight}px` } : undefined}
      />

      <ul
        ref={listRef}
        style={{ "--timeline-item-count": items.length } as CSSProperties}
        className={`timeline-list relative z-10 ${isDesktopViewport ? "h-full" : "h-auto"} ${shouldRevealItems ? "timeline-list--active" : ""} ${focusListClass} flex flex-col justify-start`}
      >
        {items.map(renderTimelineItem)}
      </ul>
    </article>
  );
}
