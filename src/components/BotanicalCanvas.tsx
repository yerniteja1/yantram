"use client";

import { useEffect, useRef } from "react";
import { MOTION_EVENT, motionAllowed } from "@/lib/motion";

class RootBranch {
  x: number;
  y: number;
  angle: number;
  depth: number;
  maxDepth: number;
  color: string;
  length = 0;
  maxLength: number;
  speed: number;
  children: RootBranch[] = [];
  hasSpawned = false;
  buds: { dist: number; size: number; hue: string }[] = [];
  curlOffset: number;
  unfurl = 0; // leaf that opens at the tip of a finished branch

  constructor(
    startX: number,
    startY: number,
    angle: number,
    depth: number,
    maxDepth: number,
    color: string
  ) {
    this.x = startX;
    this.y = startY;
    this.angle = angle;
    this.depth = depth;
    this.maxDepth = maxDepth;
    this.color = color;
    this.maxLength = 50 + Math.random() * 90;
    this.speed = 0.5 + Math.random() * 0.8;
    this.curlOffset = Math.random() * 100;
  }

  update() {
    if (this.length < this.maxLength) {
      this.length += this.speed;
      if (Math.random() < 0.04 && this.buds.length < 3) {
        this.buds.push({
          dist: this.length,
          size: 1.5 + Math.random() * 2.5,
          hue: Math.random() > 0.5 ? "#177F86" : "#F7931A",
        });
      }
    } else if (!this.hasSpawned && this.depth < this.maxDepth) {
      this.hasSpawned = true;
      const endX = this.x + Math.cos(this.angle) * this.maxLength;
      const endY = this.y + Math.sin(this.angle) * this.maxLength;
      const branchCount = Math.random() > 0.35 ? 2 : 1;
      for (let i = 0; i < branchCount; i++) {
        const spread = (i === 0 ? -1 : 1) * (0.25 + Math.random() * 0.45);
        this.children.push(
          new RootBranch(endX, endY, this.angle + spread, this.depth + 1, this.maxDepth, this.color)
        );
      }
    }
    if (this.length >= this.maxLength && this.depth === this.maxDepth) {
      this.unfurl = Math.min(1, this.unfurl + 0.012);
    }
    for (const child of this.children) child.update();
  }

  draw(ctx: CanvasRenderingContext2D, time: number, mouse: { x: number; y: number }) {
    if (this.length <= 0) return;
    const endX = this.x + Math.cos(this.angle) * this.length;
    const endY = this.y + Math.sin(this.angle) * this.length;
    const dx = mouse.x - endX;
    const dy = mouse.y - endY;
    const distToMouse = Math.sqrt(dx * dx + dy * dy) || 1;
    let bendX = 0;
    let bendY = 0;
    if (distToMouse < 220) {
      const influence = (1 - distToMouse / 220) * 12;
      bendX = (dx / distToMouse) * influence;
      bendY = (dy / distToMouse) * influence;
    }
    const midX = (this.x + endX) / 2 + Math.sin(time * 0.002 + this.curlOffset) * 6 + bendX;
    const midY = (this.y + endY) / 2 + Math.cos(time * 0.002 + this.curlOffset) * 6 + bendY;

    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.quadraticCurveTo(midX, midY, endX, endY);
    ctx.lineWidth = Math.max(0.6, (this.maxDepth - this.depth) * 0.7);
    ctx.strokeStyle = this.color;
    ctx.lineCap = "round";
    ctx.stroke();

    for (const b of this.buds) {
      if (b.dist <= this.length) {
        const ratio = b.dist / this.maxLength;
        const bx = this.x + (endX - this.x) * ratio;
        const by = this.y + (endY - this.y) * ratio;
        ctx.beginPath();
        ctx.arc(bx, by, b.size, 0, Math.PI * 2);
        ctx.fillStyle = b.hue;
        ctx.globalAlpha = 0.45;
        ctx.fill();
        ctx.globalAlpha = 1.0;
      }
    }
    if (this.unfurl > 0) {
      const len = 13 * this.unfurl;
      ctx.save();
      ctx.translate(endX, endY);
      ctx.rotate(this.angle + Math.sin(time * 0.02 + this.curlOffset) * 0.25);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(len, -len * 0.7, len * 2, 0);
      ctx.quadraticCurveTo(len, len * 0.7, 0, 0);
      ctx.fillStyle = this.color;
      ctx.fill();
      ctx.restore();
    }
    for (const child of this.children) child.draw(ctx, time, mouse);
  }
}

const LEAF_COLORS = ["23, 127, 134", "247, 147, 26", "47, 125, 225", "69, 201, 193"];

/** Draw each leaf/spore once; frames then only blit these images. */
function makeSprite(rgb: string, spore: boolean) {
  const c = document.createElement("canvas");
  c.width = c.height = 96;
  const g = c.getContext("2d")!;
  g.translate(48, 48);
  if (spore) {
    const glow = g.createRadialGradient(0, 0, 0, 0, 0, 46);
    glow.addColorStop(0, `rgba(${rgb}, 0.9)`);
    glow.addColorStop(0.25, `rgba(${rgb}, 0.55)`);
    glow.addColorStop(1, `rgba(${rgb}, 0)`);
    g.fillStyle = glow;
    g.fillRect(-48, -48, 96, 96);
  } else {
    const fill = g.createLinearGradient(-26, -44, 26, 44);
    fill.addColorStop(0, `rgba(${rgb}, 1)`);
    fill.addColorStop(1, `rgba(${rgb}, 0.55)`);
    g.beginPath();
    g.moveTo(0, -46);
    g.quadraticCurveTo(30, 0, 0, 46);
    g.quadraticCurveTo(-30, 0, 0, -46);
    g.fillStyle = fill;
    g.fill();
    g.beginPath();
    g.moveTo(0, -38);
    g.lineTo(0, 38);
    g.strokeStyle = "rgba(255, 255, 255, 0.6)";
    g.lineWidth = 2;
    g.stroke();
  }
  return c;
}

type Leaf = {
  x: number;
  y: number;
  z: number; // depth: 0.45 far, 0.7 middle, 1 near
  size: number;
  fall: number;
  drift: number;
  angle: number;
  spin: number;
  flip: number;
  flipSpeed: number;
  wobble: number;
  sprite: HTMLCanvasElement;
};

const wrap = (v: number, max: number) => ((((v + 40) % (max + 80)) + max + 80) % (max + 80)) - 40;

export default function BotanicalCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let raf = 0;
    let time = 0;
    let last = 0;
    let gust = 0;
    let lastScroll = window.scrollY;
    let scroll = window.scrollY;
    let roots: RootBranch[] = [];
    const mouse = { x: -1000, y: -1000, targetX: -1000, targetY: -1000 };

    const sprites = LEAF_COLORS.flatMap((rgb) => [makeSprite(rgb, false), makeSprite(rgb, false), makeSprite(rgb, true)]);

    const initRoots = () => {
      roots = [
        new RootBranch(0, height * 0.18, 0.22, 0, 4, "rgba(23, 127, 134, 0.17)"),
        new RootBranch(0, height * 0.52, 0.15, 0, 4, "rgba(247, 147, 26, 0.17)"),
        new RootBranch(0, height * 0.85, -0.2, 0, 4, "rgba(47, 125, 225, 0.15)"),
        new RootBranch(width, height * 0.32, Math.PI - 0.25, 0, 4, "rgba(47, 125, 225, 0.15)"),
        new RootBranch(width, height * 0.68, Math.PI + 0.18, 0, 4, "rgba(23, 127, 134, 0.16)"),
      ];
    };

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    size();
    initRoots();

    const count = width < 768 ? 22 : 48;
    const leaves: Leaf[] = Array.from({ length: count }, (_, i) => {
      const z = [0.45, 0.7, 1][i % 3];
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        z,
        size: (18 + Math.random() * 24) * z,
        fall: (0.35 + Math.random() * 0.6) * z,
        drift: (Math.random() - 0.5) * 0.5,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.02,
        flip: Math.random() * Math.PI,
        flipSpeed: 0.008 + Math.random() * 0.02,
        wobble: Math.random() * 100,
        sprite: sprites[Math.floor(Math.random() * sprites.length)],
      };
    }).sort((a, b) => a.z - b.z);

    const draw = (dt: number) => {
      time += dt;
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;
      gust *= Math.pow(0.94, dt);
      const lean = mouse.x < -500 ? 0 : mouse.x / width - 0.5;
      ctx.clearRect(0, 0, width, height);

      ctx.save();
      ctx.translate(lean * -10, 0);
      for (const root of roots) {
        if (dt) root.update();
        root.draw(ctx, time, mouse);
      }
      ctx.restore();

      for (const leaf of leaves) {
        leaf.y += (leaf.fall + Math.abs(gust) * 0.05 * leaf.z) * dt;
        leaf.x += (leaf.drift + gust * 0.12 * leaf.z + Math.sin(time * 0.018 + leaf.wobble) * 0.5) * dt;
        leaf.angle += (leaf.spin + gust * 0.003) * dt;
        leaf.flip += leaf.flipSpeed * dt;

        // near layers move further with scroll and pointer than far ones
        const sx = wrap(leaf.x - lean * 60 * leaf.z, width);
        const sy = wrap(leaf.y - scroll * 0.25 * leaf.z, height);
        const dx = sx - mouse.x;
        const dy = sy - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 150 && dist > 0.01) {
          const force = (1 - dist / 150) * 3.5 * leaf.z * dt;
          leaf.x += (dx / dist) * force;
          leaf.y += (dy / dist) * force;
        }

        ctx.save();
        ctx.globalAlpha = 0.12 + leaf.z * 0.3;
        ctx.translate(sx, sy);
        ctx.rotate(leaf.angle);
        ctx.scale(1, 0.25 + Math.abs(Math.sin(leaf.flip)) * 0.75);
        ctx.drawImage(leaf.sprite, -leaf.size / 2, -leaf.size / 2, leaf.size, leaf.size);
        ctx.restore();
      }
    };

    /** A finished still frame for reduced motion. */
    const drawStill = () => {
      for (let i = 0; i < 900; i++) for (const root of roots) root.update();
      draw(0);
    };

    let running = false;
    const loop = (now: number) => {
      draw(last ? Math.min((now - last) / 16.67, 3) : 1);
      last = now;
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || document.hidden || !motionAllowed()) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onResize = () => {
      // phones resize on every address-bar show/hide: only regrow on width change
      const widthChanged = window.innerWidth !== width;
      size();
      if (widthChanged) initRoots();
      if (!running) {
        if (widthChanged) drawStill();
        else draw(0);
      }
    };
    const onPointer = (e: PointerEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };
    const onPointerEnd = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return;
      mouse.x = mouse.y = mouse.targetX = mouse.targetY = -1000;
    };
    const onScroll = () => {
      const y = window.scrollY;
      if (running) {
        scroll = y;
        gust = Math.max(-14, Math.min(14, gust + (y - lastScroll) * 0.03));
      }
      lastScroll = y;
    };
    const onVisibility = () => (document.hidden ? stop() : start());
    const onMotion = () => (motionAllowed() ? start() : stop());

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onPointer, { passive: true });
    window.addEventListener("pointerup", onPointerEnd);
    window.addEventListener("pointercancel", onPointerEnd);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener(MOTION_EVENT, onMotion);
    document.addEventListener("visibilitychange", onVisibility);

    // start after first paint so the animation never competes with page load
    const startTimer = window.setTimeout(() => {
      if (motionAllowed()) start();
      else drawStill();
    }, 600);

    return () => {
      window.clearTimeout(startTimer);
      stop();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("pointerup", onPointerEnd);
      window.removeEventListener("pointercancel", onPointerEnd);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener(MOTION_EVENT, onMotion);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-0 h-full w-full" aria-hidden />;
}
