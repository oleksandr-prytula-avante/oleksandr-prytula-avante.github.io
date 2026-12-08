import { SVG_ASSET_PATHS } from "@root/constants/assets";
import { UFO_DEPARTURE_DURATION_MS } from "@root/hooks/useUfoDeparture";
import { useUfoDeparture } from "@root/hooks/useUfoDeparture";
import type { CSSProperties } from "react";

import { SvgImage } from "@root/components/SvgImage";

type UfoProps = {
  className: string;
};

export function Ufo({ className }: UfoProps) {
  const isDeparting = useUfoDeparture();
  const resolvedClassName = isDeparting
    ? `${className} ufo--departing`
    : className;
  const style = {
    "--ufo-departure-duration": `${UFO_DEPARTURE_DURATION_MS}ms`,
  } as CSSProperties;

  return (
    <SvgImage
      src={SVG_ASSET_PATHS.skyUfo}
      className={resolvedClassName}
      style={style}
    />
  );
}
