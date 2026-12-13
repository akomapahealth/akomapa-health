"use client";

import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useRef, useState } from "react";
import Image from "@/components/common/Image";

const photographs = [
  { id: 10, caption: "The team at a community screening" },
  { id: 19, caption: "A blood pressure check" },
  { id: 40, caption: "An eye examination" },
  { id: 73, caption: "Akomapa volunteers together" },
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
          {[40, 19, 73].map((id) => (
            <Image
              key={id}
              src={`/highlights/Akomapa-${id}.jpg`}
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
                key={photo.id}
                src={`/highlights/Akomapa-${photo.id}.jpg`}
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
