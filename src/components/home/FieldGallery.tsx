"use client";

import { ugPhoto, uccPhoto } from "@/data/outreach";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useRef, useState } from "react";
import Image from "@/components/common/Image";

const photographs = [
  { src: "/highlights/Akomapa-10.jpg", caption: "The team at a community screening" },
  { src: ugPhoto(31), caption: "A blood pressure check" },
  { src: uccPhoto(15), caption: "An eye examination" },
  { src: uccPhoto(5), caption: "Akomapa volunteers together" },
];

export default function FieldGallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [opened, setOpened] = useState(false);
  const photo = photographs[index];
  const move = (step: number) =>
    setIndex(
      (value) => (value + step + photographs.length) % photographs.length,
    );

  return (
    <>
      <button
        type="button"
        className="field-prints"
        aria-haspopup="dialog"
        onClick={() => {
          setOpened(true);
          dialog.current?.showModal();
        }}
      >
        <span aria-hidden="true">
          {photographs.slice(1).map(({src}) => (
            <Image
              key={src}
              src={src}
              alt=""
              width={88}
              height={64}
              fetchPriority="low"
            />
          ))}
        </span>
        <span>
          View photos <ArrowRight size={17} aria-hidden="true" />
        </span>
      </button>
      <dialog
        ref={dialog}
        className="field-viewer"
        aria-label="Community health photographs"
        onClose={() => setOpened(false)}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}
      >
        <button
          type="button"
          aria-label="Close photos"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        {opened && (
          <figure>
            <div className="relative min-h-0 flex-1">
              <Image
                key={photo.src}
                src={photo.src}
                fill
                sizes="100vw"
                loading="eager"
                className="object-contain"
                alt={photo.caption}
              />
            </div>
            <figcaption aria-live="polite" aria-atomic="true">
              {index + 1} / {photographs.length} &nbsp; {photo.caption}
            </figcaption>
          </figure>
        )}
        <div className="flex justify-center gap-4">
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => move(-1)}
          >
            <ArrowLeft />
          </button>
          <button type="button" aria-label="Next photo" onClick={() => move(1)}>
            <ArrowRight />
          </button>
        </div>
      </dialog>
    </>
  );
}
