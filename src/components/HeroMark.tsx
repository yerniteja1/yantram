"use client";

import { useEffect, useRef } from "react";
import YMark from "@/components/YMark";
import { motionAllowed } from "@/lib/motion";

const DEPTH = 7; // stacked copies that give the mark its thickness

/** The Y as a 3D object: assembles on load, then turns toward the pointer. */
export default function HeroMark() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      if (!motionAllowed()) return;
      const r = el.getBoundingClientRect();
      const x = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / 500));
      const y = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / 500));
      el.style.setProperty("--ry", `${x * 34}deg`);
      el.style.setProperty("--rx", `${-y * 24}deg`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div ref={ref} className="hero-mark relative h-32 w-32 md:h-44 md:w-44" role="img" aria-label="Yerni logo">
      <div className="hero-mark-tilt absolute inset-0">
        <div className="hero-mark-sway absolute inset-0">
          {Array.from({ length: DEPTH }, (_, i) => {
            const back = DEPTH - 1 - i;
            return (
              <div
                key={i}
                className="absolute inset-0"
                style={{
                  transform: `translateZ(${-back * 3}px)`,
                  filter: back ? `brightness(${0.78 - back * 0.03})` : undefined,
                }}
              >
                <YMark className="h-full w-full overflow-visible" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
