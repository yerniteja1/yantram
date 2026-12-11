"use client";

import { ReactNode, useRef } from "react";
import { motionAllowed } from "@/lib/motion";

/**
 * Pointer-driven 3D tilt with a moving glare. Writes CSS variables straight to
 * the element, so moving the mouse never re-renders React. Mouse only.
 */
export default function Tilt({
  children,
  className,
  max = 7,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const reset = () => {
    const el = ref.current;
    if (!el) return;
    el.removeAttribute("data-tilting");
    el.style.removeProperty("--tx");
    el.style.removeProperty("--ty");
  };

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse" || !motionAllowed()) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.setAttribute("data-tilting", "");
    el.style.setProperty("--tx", `${(0.5 - py) * max}deg`);
    el.style.setProperty("--ty", `${(px - 0.5) * max}deg`);
    el.style.setProperty("--gx", `${px * 100}%`);
    el.style.setProperty("--gy", `${py * 100}%`);
  };

  return (
    <div className={`tilt ${className ?? ""}`}>
      <div ref={ref} onPointerMove={onMove} onPointerLeave={reset} className="tilt-inner">
        {children}
        <div aria-hidden className="tilt-glare" />
      </div>
    </div>
  );
}
