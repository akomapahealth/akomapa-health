"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "@/components/common/Image";
import { gsap, useGSAP } from "@/lib/motion/gsap";

export type ModelItem = {
  title: string;
  photo: number;
  body: string;
  href: string;
  cta: string;
};

const photoSrc = (n: number) => `/highlights/Akomapa-${n}.jpg`;

/**
 * Index of the five components. Fine pointers get a photo frame that trails the cursor
 * and wipes to the hovered row's photograph; touch and keyboard get an inline thumbnail
 * per row (CSS), and keyboard focus parks the frame beside the focused row.
 */
export default function ModelIndex({ items }: { items: readonly ModelItem[] }) {
  const root = useRef<HTMLDivElement>(null);

  // Hover tweens start in event handlers; stop any still running when the index unmounts.
  useGSAP(() => () => gsap.killTweensOf(root.current?.querySelectorAll(".model-cursor, .model-cursor *") ?? []), {
    scope: root,
  });

  const move = useRef<{ x: (v: number) => void; y: (v: number) => void } | null>(null);
  const active = useRef(-1);

  const ensureMovers = () => {
    const frame = root.current?.querySelector<HTMLElement>(".model-cursor");
    if (!frame) return null;
    move.current ??= {
      x: gsap.quickTo(frame, "x", { duration: 0.65, ease: "power3" }),
      y: gsap.quickTo(frame, "y", { duration: 0.65, ease: "power3" }),
    };
    return frame;
  };

  const show = (index: number) => {
    const frame = ensureMovers();
    if (!frame || index === active.current) return;
    const layers = gsap.utils.toArray<HTMLElement>(".model-cursor-layer", frame);
    const previous = active.current;
    active.current = index;
    gsap.to(frame, { scale: 1, opacity: 1, duration: 0.5, ease: "expo.out", overwrite: "auto" });
    gsap.set(layers, { zIndex: 0 });
    gsap.set(layers[index], { zIndex: 2 });
    if (previous >= 0) gsap.set(layers[previous], { zIndex: 1 });
    gsap.fromTo(
      layers[index],
      { clipPath: previous < 0 ? "inset(0% 0% 0% 0%)" : index > previous ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7, ease: "expo.out", overwrite: true },
    );
    gsap.fromTo(layers[index].querySelector("img"), { scale: 1.25 }, { scale: 1, duration: 0.9, ease: "expo.out", overwrite: true });
  };

  const hide = () => {
    const frame = root.current?.querySelector<HTMLElement>(".model-cursor");
    active.current = -1;
    if (frame) gsap.to(frame, { scale: 0.6, opacity: 0, duration: 0.4, ease: "power3.out", overwrite: "auto" });
  };

  const follow = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse" || !root.current) return;
    ensureMovers();
    const box = root.current.getBoundingClientRect();
    move.current?.x(event.clientX - box.left);
    move.current?.y(event.clientY - box.top);
  };

  const park = (index: number, row: HTMLElement) => {
    if (!root.current) return;
    ensureMovers();
    const box = root.current.getBoundingClientRect();
    const r = row.getBoundingClientRect();
    move.current?.x(box.width * 0.72);
    move.current?.y(r.top - box.top + r.height / 2);
    show(index);
  };

  return (
    <div ref={root} className="model-index" onPointerMove={follow} onPointerLeave={hide}>
      <ul className="model-list">
        {items.map((item, index) => (
          <li key={item.title} className="model-row">
            <Link
              href={item.href}
              className="model-link group"
              onPointerEnter={(event) => event.pointerType === "mouse" && show(index)}
              onFocus={(event) => park(index, event.currentTarget)}
              onBlur={hide}
            >
              <span className="model-thumb" aria-hidden="true">
                <Image src={photoSrc(item.photo)} alt="" fill sizes="96px" className="object-cover" />
              </span>
              <h3 className="model-title font-heading">{item.title}</h3>
              <p className="model-body">{item.body}</p>
              <span className="sr-only">{item.cta}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="model-cursor" aria-hidden="true">
        {items.map((item) => (
          <div key={item.title} className="model-cursor-layer">
            <Image src={photoSrc(item.photo)} alt="" fill sizes="22rem" className="object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}
