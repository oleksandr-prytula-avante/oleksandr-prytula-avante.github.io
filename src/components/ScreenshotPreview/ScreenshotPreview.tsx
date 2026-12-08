import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from "react";

import { getProjectPreviewPath } from "@root/constants/assets";
import type { ProjectTimelineItem } from "@root/constants/projects";
import { useI18n } from "@root/hooks/useI18n";
import { useScreenshotGestures } from "@root/hooks/useScreenshotGestures";
import { ETranslationKey } from "@root/i18n/types";
import { ChevronLeftIcon } from "@root/components/icons/ChevronLeftIcon";
import { ChevronRightIcon } from "@root/components/icons/ChevronRightIcon";
import { CloseIcon } from "@root/components/icons/CloseIcon";
import { ZoomIcon } from "@root/components/icons/ZoomIcon";
import { ScreenshotPreviewControl } from "./ScreenshotPreviewControl";

import "./ScreenshotPreview.css";

type ScreenshotPreviewProps = {
  screenshots: ProjectTimelineItem["screenshots"];
  currentIndex: number;
  onNavigate: (index: number) => void;
  projectName: string;
  onClose: () => void;
};

export function ScreenshotPreview({
  screenshots,
  currentIndex,
  onNavigate,
  projectName,
  onClose,
}: ScreenshotPreviewProps) {
  const i18n = useI18n();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const activeThumbnailRef = useRef<HTMLButtonElement>(null);
  // True only when the press started on the backdrop itself, so a drag
  // that begins on the image and releases outside does not close (and
  // an inside press cannot masquerade as a backdrop click).
  const startedOnBackdropRef = useRef(false);
  const [isZoomed, setIsZoomed] = useState(false);
  // Callers guarantee a valid index into a non-empty screenshot list.
  const screenshot = screenshots[currentIndex]!;
  const caption = i18n.t(screenshot.captionKey);
  const hasNavigation = screenshots.length > 1;
  const zoomLabel = i18n.t(
    isZoomed
      ? ETranslationKey.ProjectsFitScreenshot
      : ETranslationKey.ProjectsZoomScreenshot,
  );

  function selectScreenshot(index: number) {
    setIsZoomed(false);
    onNavigate((index + screenshots.length) % screenshots.length);
  }

  function navigate(direction: -1 | 1) {
    selectScreenshot(currentIndex + direction);
  }

  const {
    handlePointerDown: handleViewportPointerDown,
    handlePointerMove: handleViewportPointerMove,
    handlePointerUp: handleViewportPointerUp,
    handleGestureReset: handleViewportGestureReset,
  } = useScreenshotGestures({
    isZoomed,
    hasNavigation,
    onNavigate: navigate,
  });

  function handleBackdropPointerDown(event: PointerEvent<HTMLDialogElement>) {
    startedOnBackdropRef.current = event.target === event.currentTarget;
  }

  function handleBackdropClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget && startedOnBackdropRef.current) {
      event.currentTarget.close();
    }
  }

  function handleDialogKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (
      !hasNavigation ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey
    ) {
      return;
    }

    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      navigate(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  function handlePreviousScreenshotClick() {
    navigate(-1);
  }

  function handleNextScreenshotClick() {
    navigate(1);
  }

  function handleZoomToggleClick() {
    setIsZoomed(!isZoomed);
  }

  function handleDialogCloseClick() {
    dialogRef.current?.close();
  }

  function handleThumbnailClick(event: MouseEvent<HTMLButtonElement>) {
    const index = Number(event.currentTarget.dataset.screenshotIndex);

    if (Number.isInteger(index)) {
      selectScreenshot(index);
    }
  }

  useEffect(() => {
    if (dialogRef.current && !dialogRef.current.open)
      dialogRef.current.showModal();
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    const thumbnail = activeThumbnailRef.current;
    if (!rail || !thumbnail) return;
    const isReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    rail.scrollTo({
      left:
        thumbnail.offsetLeft - (rail.clientWidth - thumbnail.offsetWidth) / 2,
      behavior: isReducedMotion ? "instant" : "smooth",
    });
  }, [currentIndex]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    viewport.scrollTo({
      left: isZoomed ? (viewport.scrollWidth - viewport.clientWidth) / 2 : 0,
      top: isZoomed ? (viewport.scrollHeight - viewport.clientHeight) / 2 : 0,
    });
  }, [isZoomed, currentIndex]);

  return (
    /* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- native <dialog> handles backdrop clicks and arrow-key navigation itself; handlers only observe them */
    <dialog
      ref={dialogRef}
      className="screenshot-preview"
      aria-label={`${projectName} – ${i18n.t(ETranslationKey.ProjectsScreenshots)}`}
      onClose={onClose}
      onPointerDown={handleBackdropPointerDown}
      onClick={handleBackdropClick}
      onKeyDown={handleDialogKeyDown}
    >
      <div className="screenshot-preview__shell">
        <header className="screenshot-preview__header">
          <div className="screenshot-preview__identity">
            <p className="screenshot-preview__project">{projectName}</p>
            <div className="screenshot-preview__meta">
              <span className="screenshot-preview__kind">
                {i18n.t(ETranslationKey.ProjectsScreenshots)}
              </span>
              <span className="screenshot-preview__counter">
                <span>{String(currentIndex + 1).padStart(2, "0")}</span> /{" "}
                {String(screenshots.length).padStart(2, "0")}
              </span>
            </div>
          </div>
          <div className="screenshot-preview__controls">
            {hasNavigation && (
              <>
                <ScreenshotPreviewControl
                  label={i18n.t(ETranslationKey.ProjectsPreviousScreenshot)}
                  onClick={handlePreviousScreenshotClick}
                >
                  <ChevronLeftIcon />
                </ScreenshotPreviewControl>
                <ScreenshotPreviewControl
                  label={i18n.t(ETranslationKey.ProjectsNextScreenshot)}
                  onClick={handleNextScreenshotClick}
                >
                  <ChevronRightIcon />
                </ScreenshotPreviewControl>
                <span
                  className="screenshot-preview__divider"
                  aria-hidden="true"
                />
              </>
            )}
            <ScreenshotPreviewControl
              label={zoomLabel}
              isPressed={isZoomed}
              onClick={handleZoomToggleClick}
            >
              <ZoomIcon isZoomed={isZoomed} />
            </ScreenshotPreviewControl>
            <ScreenshotPreviewControl
              label={i18n.t(ETranslationKey.ProjectsClosePreview)}
              onClick={handleDialogCloseClick}
            >
              <CloseIcon />
            </ScreenshotPreviewControl>
          </div>
        </header>
        <div
          ref={viewportRef}
          className="screenshot-preview__viewport"
          data-zoomed={isZoomed}
          onDoubleClick={handleZoomToggleClick}
          onPointerDown={handleViewportPointerDown}
          onPointerMove={handleViewportPointerMove}
          onPointerUp={handleViewportPointerUp}
          onPointerCancel={handleViewportGestureReset}
          onLostPointerCapture={handleViewportGestureReset}
        >
          <img
            key={screenshot.src}
            src={getProjectPreviewPath(screenshot.src)}
            alt={`${projectName} – ${caption}`}
            width={screenshot.width}
            height={screenshot.height}
            draggable={false}
            className="screenshot-preview__image"
          />
        </div>
        <footer className="screenshot-preview__footer">
          <div
            className="screenshot-preview__caption"
            aria-live="polite"
            aria-atomic="true"
          >
            <p>{caption}</p>
            <span>
              {screenshot.width} × {screenshot.height}
            </span>
            <span className="sr-only">
              {currentIndex + 1} / {screenshots.length}
            </span>
          </div>
          {hasNavigation && (
            <div ref={railRef} className="screenshot-preview__rail">
              {screenshots.map((item, index) => {
                const isCurrent = index === currentIndex;
                const thumbnailCaption = i18n.t(item.captionKey);
                return (
                  <button
                    key={item.src}
                    ref={isCurrent ? activeThumbnailRef : undefined}
                    type="button"
                    className="subtle-border screenshot-preview__thumbnail"
                    data-active={isCurrent}
                    aria-current={isCurrent ? "true" : undefined}
                    aria-label={`${i18n.t(ETranslationKey.ProjectsOpenScreenshot)}: ${thumbnailCaption}`}
                    title={thumbnailCaption}
                    data-screenshot-index={index}
                    onClick={handleThumbnailClick}
                  >
                    <img
                      src={getProjectPreviewPath(item.src)}
                      alt=""
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                    />
                    <span aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </footer>
      </div>
    </dialog>
  );
}
