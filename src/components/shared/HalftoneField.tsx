"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/** Smooth 0..1 field: drifting interference bands, plus a swell under the pointer. */
export function fieldValue(x: number, y: number, t: number, px = -9, py = -9) {
  const bands =
    0.5 +
    0.28 * Math.sin(x * 0.9 + t * 0.3) * Math.cos(y * 1.25 - t * 0.22) +
    0.22 * Math.sin((x + y * 0.6) * 0.55 + t * 0.18);
  const d2 = (x - px) ** 2 + (y - py) ** 2;
  return Math.min(1, Math.max(0, bands + 0.4 * Math.exp(-d2 / 0.5)));
}

/**
 * Generated halftone: a dot grid whose dot size follows a slow field.
 * Colours come from the --hf-bg / --hf-dot / --hf-dot-soft custom properties on the canvas.
 */
export default function HalftoneField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gap = 15;
    let unit = 190; // px per field unit, scaled with the canvas so phones see the same pattern
    let w = 0;
    let h = 0;
    let colors = { bg: "", dot: "", soft: "" };
    let pointer = { x: -9, y: -9, tx: -9, ty: -9 };
    let frame = 0;
    let visible = false;
    let t = Math.random() * 40;

    const readColors = () => {
      const s = getComputedStyle(canvas);
      colors = {
        bg: s.getPropertyValue("--hf-bg").trim(),
        dot: s.getPropertyValue("--hf-dot").trim(),
        soft: s.getPropertyValue("--hf-dot-soft").trim(),
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      unit = Math.max(110, Math.min(190, w / 6.5));
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      readColors();
      draw();
    };

    const draw = () => {
      ctx.fillStyle = colors.bg;
      ctx.fillRect(0, 0, w, h);
      const max = gap * 0.5;
      for (let y = gap / 2; y < h; y += gap) {
        for (let x = gap / 2; x < w; x += gap) {
          const v = fieldValue(x / unit, y / unit, t, pointer.x, pointer.y);
          const strong = v > 0.58;
          const r = strong ? max * Math.min(1, (v - 0.4) / 0.5) : max * 0.42 * v;
          if (r < 0.5) continue;
          ctx.fillStyle = strong ? colors.dot : colors.soft;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const tick = () => {
      t += 0.008;
      pointer.x += (pointer.tx - pointer.x) * 0.08;
      pointer.y += (pointer.ty - pointer.y) * 0.08;
      draw();
      frame = visible ? requestAnimationFrame(tick) : 0;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !still && !frame) frame = requestAnimationFrame(tick);
    });
    const ro = new ResizeObserver(resize);
    const onMove = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.tx = (e.clientX - box.left) / unit;
      pointer.ty = (e.clientY - box.top) / unit;
    };
    const onLeave = () => {
      pointer = { ...pointer, tx: -9, ty: -9 };
    };
    // Theme switches change the custom properties; repaint when the class on <html> flips.
    const mo = new MutationObserver(() => {
      readColors();
      draw();
    });

    ro.observe(canvas);
    io.observe(canvas);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    const host = canvas.parentElement ?? canvas;
    if (!still) {
      host.addEventListener("pointermove", onMove);
      host.addEventListener("pointerleave", onLeave);
    }

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={cn("halftone-field block h-full w-full", className)} />;
}
