export const MOTION_EVENT = "yerni:motion";

/** False when the visitor asked for reduced motion or pressed pause. */
export function motionAllowed() {
  return (
    document.documentElement.dataset.motion !== "off" &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
