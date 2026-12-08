import { useCallback, useMemo, useState, type MouseEvent } from "react";
import type { ReactNode } from "react";

import { Header } from "@root/components/Header";
import { MountainMist } from "@root/components/illustrations/MountainMist";
import { NightSky } from "@root/components/illustrations/NightSky";
import { Links } from "@root/components/Links";
import { SectionCarousel } from "@root/components/SectionCarousel";
import {
  DESKTOP_MIN_WIDTH_MEDIA_QUERY,
  MIN_ANIMATED_VIEWPORT_MEDIA_QUERY,
} from "@root/constants/mediaQueries";
import { useMediaQuery } from "@root/hooks/useMediaQuery";
import { ESection } from "@root/utils/sections";
import { About } from "@root/layout/About";
import { Education } from "@root/layout/Education/Education";
import { Experience } from "@root/layout/Experience/Experience";
import { Info } from "@root/layout/Info";
import { Projects } from "@root/layout/Projects/Projects";
import type { SkillInteractionProps } from "@root/components/types/skills";
import { getSectionRevealClassName } from "@root/utils/sectionReveal";
import { ETranslationKey } from "@root/i18n/types";
import { useI18n } from "@root/hooks/useI18n";

import "./Main.css";

export function Main() {
  const i18n = useI18n();
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [showSecondaryContent, setShowSecondaryContent] = useState(false);
  const [isHeroPrintingInProgress, setIsHeroPrintingInProgress] =
    useState(true);
  const isRevealAnimationEnabled = useMediaQuery(
    MIN_ANIMATED_VIEWPORT_MEDIA_QUERY,
    false,
  );
  // Mobile-first SSR keeps the full document available for the first mobile paint.
  const isDesktopViewport = useMediaQuery(DESKTOP_MIN_WIDTH_MEDIA_QUERY, false);

  const handleSkillLeave = useCallback(function handleSkillLeave() {
    setHoveredSkill(null);
  }, []);

  function handleSkipLinkClick(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    document.getElementById("main-content")?.focus();
  }

  const skillInteractionHandlers = useMemo<SkillInteractionProps>(
    () => ({
      hoveredSkill,
      onSkillEnter: setHoveredSkill,
      onSkillLeave: handleSkillLeave,
    }),
    [handleSkillLeave, hoveredSkill],
  );

  const sectionContent = useMemo<Record<ESection, ReactNode>>(
    () => ({
      [ESection.About]: <About />,
      [ESection.Experience]: <Experience {...skillInteractionHandlers} />,
      [ESection.Projects]: <Projects {...skillInteractionHandlers} />,
      [ESection.Education]: <Education {...skillInteractionHandlers} />,
    }),
    [skillInteractionHandlers],
  );

  const infoContent = (
    <Info
      {...skillInteractionHandlers}
      onSecondaryContentVisibilityChange={setShowSecondaryContent}
      onHeroPrintingStateChange={setIsHeroPrintingInProgress}
    />
  );
  const areSectionsVisible = !isDesktopViewport || showSecondaryContent;
  const sectionRevealClassName = getSectionRevealClassName(
    isDesktopViewport && isRevealAnimationEnabled,
    areSectionsVisible,
  );

  return (
    <div className="resume-page relative flex h-full flex-col overflow-clip text-white max-[1025px]:overflow-y-auto">
      <a
        className="skip-link"
        href="#main-content"
        onClick={handleSkipLinkClick}
      >
        {i18n.t(ETranslationKey.A11ySkipToContent)}
      </a>
      <div className="resume-content relative z-10 mx-auto flex h-full min-h-0 w-full max-w-[1920px] flex-col px-24 max-[1025px]:px-18 max-[1025px]:pt-24 max-[768px]:px-12 max-[640px]:px-8">
        <NightSky />
        <MountainMist />
        <Header
          isLanguageDisabled={isHeroPrintingInProgress}
          isNavigationDisabled={!areSectionsVisible}
        />
        <main
          id="main-content"
          tabIndex={-1}
          className="w-full min-h-0 flex-1 overflow-hidden max-[1025px]:overflow-visible max-[1025px]:pb-8"
        >
          <div className="flex h-full min-h-0 flex-col max-[1025px]:h-auto max-[768px]:gap-4 min-[1025px]:grid min-[1175px]:grid-cols-[5%_40%_55%] min-[1025px]:max-[1175px]:grid-cols-[5%_45%_50%]">
            <section className="relative hidden h-full min-h-0 min-w-0 min-[1025px]:block">
              <Links isVisible={showSecondaryContent} />
            </section>
            <section className="relative flex min-h-0 min-w-0 flex-col max-[1025px]:pb-4 min-[1025px]:h-full min-[1025px]:justify-center">
              {infoContent}
            </section>
            <section className="relative min-h-0 min-w-0 min-[1025px]:h-full">
              <div className={sectionRevealClassName}>
                <SectionCarousel
                  sections={sectionContent}
                  isLineVisible={areSectionsVisible}
                />
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
