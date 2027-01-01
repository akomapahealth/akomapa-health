"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "@/components/common/Image";
import { collections } from "@/data/outreach";

export default function OutreachGallery({ hub }: { hub: string }) {
  const [index, setIndex] = useState(0);
  const collection = collections[hub];
  if (!collection) return null;
  const { place, scenes } = collection;
  const [src, alt] = scenes[index];
  const move = (step: number) =>
    setIndex((i) => (i + step + scenes.length) % scenes.length);
  function neighbor(step: number) {
    const [path] = scenes[(index + step + scenes.length) % scenes.length];
    return (
      <button
        type="button"
        className="outreach-neighbor"
        onClick={() => move(step)}
        aria-label={
          step < 0 ? "Show preceding photograph" : "Show following photograph"
        }
      >
        <Image
          src={path}
          alt=""
          fill
          sizes="(min-width: 768px) 25vw, 1px"
          className="object-cover"
        />
      </button>
    );
  }
  return (
    <figure className="my-10" aria-label={place + " outreach photographs"}>
      <div className="outreach-frame">
        {neighbor(-1)}
        <Image
          key={src}
          src={src}
          alt={alt}
          width={1200}
          height={800}
          sizes="(min-width: 1024px) 70vw, 100vw"
          className="outreach-current"
        />
        {neighbor(1)}
      </div>
      <figcaption className="mt-4 flex items-start justify-between gap-4">
        <div aria-live="polite" aria-atomic="true">
          <strong>
            {place} · {index + 1} / {scenes.length}
          </strong>
          <p className="mt-1 text-sm">{alt}</p>
        </div>
        <div className="flex gap-2">
          <button
            className="outreach-step"
            type="button"
            aria-label="Previous outreach photo"
            onClick={() => move(-1)}
          >
            <ArrowLeft size={19} />
          </button>
          <button
            className="outreach-step"
            type="button"
            aria-label="Next outreach photo"
            onClick={() => move(1)}
          >
            <ArrowRight size={19} />
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
