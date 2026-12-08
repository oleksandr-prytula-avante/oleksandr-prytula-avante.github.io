import { useLayoutEffect, useState, type CSSProperties } from "react";

import { SVG_ASSET_PATHS } from "@root/constants/assets";
import {
  UFO_DEPARTURE_DURATION_MS,
  useUfoDeparture,
  type UfoDepartureChannel,
} from "@root/hooks/useUfoDeparture";

import { SvgImage } from "@root/components/SvgImage";

type UfoProps = {
  className: string;
  departureChannel?: UfoDepartureChannel;
  // When set, the CSS drift animation delay is derived from a shared
  // page clock so duplicated instances (closed header vs. open mobile
  // menu) stay at the same animation phase regardless of mount time.
  animationSyncCycleMs?: number;
  animationBaseDelayMs?: number;
};

export function Ufo({
  className,
  departureChannel,
  animationSyncCycleMs,
  animationBaseDelayMs = 0,
}: UfoProps) {
  const isDeparting = useUfoDeparture(departureChannel);
  const [animationDelay, setAnimationDelay] = useState<string | null>(null);

  useLayoutEffect(() => {
    if (!animationSyncCycleMs) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const offset = performance.now() % animationSyncCycleMs;
    /* eslint-disable-next-line react-hooks/set-state-in-effect -- layout effect runs before paint, so the synced delay applies on the first frame without a visible jump */
    setAnimationDelay(`${-(animationBaseDelayMs + offset)}ms`);
  }, [animationSyncCycleMs, animationBaseDelayMs]);

  const resolvedClassName = isDeparting
    ? `${className} ufo--departing`
    : className;
  const style = {
    "--ufo-departure-duration": `${UFO_DEPARTURE_DURATION_MS}ms`,
    ...(animationDelay ? { animationDelay } : {}),
  } as CSSProperties;

  return (
    <SvgImage
      src={SVG_ASSET_PATHS.skyUfo}
      className={resolvedClassName}
      style={style}
    />
  );
}
