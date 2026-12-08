import { lazy, Suspense, useRef, useState, type MouseEvent } from "react";

import { getProjectThumbnailPath } from "@root/constants/assets";
import type { ProjectTimelineItem } from "@root/constants/projects";
import { useI18n } from "@root/hooks/useI18n";
import { ETranslationKey } from "@root/i18n/types";

import "./ProjectGallery.css";

const ScreenshotPreview = lazy(async () => {
  const module = await import("@root/components/ScreenshotPreview");
  return { default: module.ScreenshotPreview };
});

type ProjectGalleryProps = {
  item: ProjectTimelineItem;
};

export function ProjectGallery({ item }: ProjectGalleryProps) {
  const i18n = useI18n();
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const [isAllScreenshotsExpanded, setIsAllScreenshotsExpanded] =
    useState(false);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  const screenshotIndexes = item.screenshots.map((_, index) => index);
  const featuredIndexes = screenshotIndexes.filter(
    (index) => item.screenshots[index].featured,
  );
  const remainingIndexes = screenshotIndexes.filter(
    (index) => !item.screenshots[index].featured,
  );

  function handleAllScreenshotsToggle() {
    setIsAllScreenshotsExpanded((value) => !value);
  }

  function handlePreviewClose() {
    setPreviewIndex(null);
    requestAnimationFrame(() =>
      openerRef.current?.focus({ preventScroll: true }),
    );
  }

  function renderTile(index: number) {
    const screenshot = item.screenshots[index];
    const caption = i18n.t(screenshot.captionKey);

    function handleTileClick(event: MouseEvent<HTMLButtonElement>) {
      openerRef.current = event.currentTarget;
      setPreviewIndex(index);
    }

    return (
      <figure key={screenshot.src} className="project-gallery__tile">
        <button
          type="button"
          onClick={handleTileClick}
          aria-label={`${i18n.t(ETranslationKey.ProjectsOpenScreenshot)}: ${caption}`}
          className="subtle-border project-gallery__preview relative block w-full cursor-zoom-in overflow-hidden rounded-lg border bg-white transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--color-accent)]"
        >
          <img
            src={getProjectThumbnailPath(screenshot.src)}
            alt={`${i18n.t(item.textKeys.name)} – ${caption}`}
            width={screenshot.width}
            height={screenshot.height}
            loading="lazy"
            decoding="async"
            className="project-gallery__image block h-full w-full object-cover"
          />
        </button>
      </figure>
    );
  }

  return (
    <div className="project-gallery mt-6 pb-2">
      <p className="project-gallery__role">
        {i18n.t(ETranslationKey.ProjectsRole)}:{" "}
        {i18n.t(ETranslationKey.ExperienceOmnoraJobTitle)}
      </p>
      <h3 className="project-gallery__heading">
        {i18n.t(ETranslationKey.ProjectsFeaturedScreenshots)}
      </h3>
      <div className="project-gallery__grid project-gallery__grid--featured">
        {featuredIndexes.map(renderTile)}
      </div>

      <div className="project-gallery__toggle-row">
        <button
          type="button"
          aria-expanded={isAllScreenshotsExpanded}
          aria-controls="project-gallery-all"
          className="compact-control"
          onClick={handleAllScreenshotsToggle}
        >
          {`${i18n.t(ETranslationKey.ProjectsScreenshots)} (${item.screenshots.length})`}
          <span aria-hidden="true">{isAllScreenshotsExpanded ? "▴" : "▾"}</span>
        </button>
      </div>

      {isAllScreenshotsExpanded && (
        <div id="project-gallery-all" className="project-gallery__grid">
          {remainingIndexes.map(renderTile)}
        </div>
      )}

      {previewIndex !== null && (
        <Suspense fallback={null}>
          <ScreenshotPreview
            screenshots={item.screenshots}
            currentIndex={previewIndex}
            onNavigate={setPreviewIndex}
            projectName={i18n.t(item.textKeys.name)}
            onClose={handlePreviewClose}
          />
        </Suspense>
      )}
    </div>
  );
}
