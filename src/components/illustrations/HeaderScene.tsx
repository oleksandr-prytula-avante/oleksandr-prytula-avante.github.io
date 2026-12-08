import { SVG_ASSET_PATHS } from "@root/constants/assets";
import { Ufo } from "./Ufo";

export function HeaderScene() {
  return (
    <div className="header-scene" aria-hidden="true">
      <div
        className="header-scene__sky"
        style={{ backgroundImage: `url(${SVG_ASSET_PATHS.nightSky})` }}
      />
      {/* Keep the drift phase locked to the shared page clock (31s
          alternate cycle = 62s, base delay -7s from Main.css) so the
          open-menu instance does not jump from the closed-header one. */}
      <Ufo
        className="header-scene__ufo"
        departureChannel="header"
        animationSyncCycleMs={62_000}
        animationBaseDelayMs={7_000}
      />
    </div>
  );
}
