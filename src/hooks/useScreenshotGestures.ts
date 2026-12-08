// Touch/mouse gestures for the screenshot preview viewport: mouse pans
// only while zoomed; horizontal touch swipes navigate only while
// unzoomed. Pointer capture is set on mouse-drag so fast pans are not
// lost when the pointer leaves the viewport mid-gesture.
import { useRef, type PointerEvent } from "react";

type ScreenshotGestureOptions = {
  isZoomed: boolean;
  hasNavigation: boolean;
  onNavigate: (direction: -1 | 1) => void;
};

type ScreenshotGesture = {
  x: number;
  y: number;
  left: number;
  top: number;
};

export function useScreenshotGestures({
  isZoomed,
  hasNavigation,
  onNavigate,
}: ScreenshotGestureOptions) {
  const gestureRef = useRef<ScreenshotGesture | null>(null);

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    if (event.pointerType === "mouse" && !isZoomed) return;
    const viewport = event.currentTarget;
    gestureRef.current = {
      x: event.clientX,
      y: event.clientY,
      left: viewport.scrollLeft,
      top: viewport.scrollTop,
    };
    if (isZoomed && event.pointerType === "mouse") {
      event.preventDefault();
      viewport.setPointerCapture(event.pointerId);
    }
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const gesture = gestureRef.current;
    if (!gesture || !isZoomed || event.pointerType !== "mouse") return;
    event.currentTarget.scrollLeft = gesture.left + gesture.x - event.clientX;
    event.currentTarget.scrollTop = gesture.top + gesture.y - event.clientY;
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    const gesture = gestureRef.current;
    gestureRef.current = null;
    if (!gesture || isZoomed || !hasNavigation || event.pointerType !== "touch")
      return;
    const deltaX = event.clientX - gesture.x;
    const deltaY = event.clientY - gesture.y;
    if (Math.abs(deltaX) >= 48 && Math.abs(deltaX) > Math.abs(deltaY) * 1.5) {
      onNavigate(deltaX < 0 ? 1 : -1);
    }
  }

  function handleGestureReset() {
    gestureRef.current = null;
  }

  return {
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleGestureReset,
  };
}
