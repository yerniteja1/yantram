"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/Icon";
import { MOTION_EVENT } from "@/lib/motion";

const KEY = "yerni-motion";

export default function MotionToggle() {
  const [on, setOn] = useState(true);

  const apply = (next: boolean) => {
    setOn(next);
    document.documentElement.dataset.motion = next ? "on" : "off";
    window.dispatchEvent(new Event(MOTION_EVENT));
  };

  useEffect(() => {
    // read the saved choice after hydration so server and client HTML match
    const id = window.setTimeout(() => {
      if (localStorage.getItem(KEY) === "off") apply(false);
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <button
      type="button"
      onClick={() => {
        localStorage.setItem(KEY, on ? "off" : "on");
        apply(!on);
      }}
      aria-pressed={!on}
      className="motion-toggle fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full border border-stone-300/80 bg-white/90 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wider text-stone-700 shadow-[0_8px_24px_rgba(15,27,51,0.08)] backdrop-blur-md transition-colors hover:border-amber-400"
    >
      <span className={`h-2 w-2 rounded-full ${on ? "bg-emerald-600" : "bg-stone-400"}`} />
      <span>{on ? "Pause motion" : "Play motion"}</span>
      <Icon name="leaf" className="text-[15px]" />
    </button>
  );
}
