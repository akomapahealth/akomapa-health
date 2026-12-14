"use client";

import { useState, useSyncExternalStore } from "react";
import NkwapaPreview, {
  phone,
  screens,
} from "@/components/shared/NkwapaPreview";

// The server renders the first screen and full-size links. Enable the
// switches only once React can respond to keyboard and pointer input.
const subscribe = () => () => {};

export default function NkwapaShowcase() {
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const [screen, setScreen] = useState(screens[0]);
  return (
    <figure>
      <div data-product-switch role="group" aria-label="Choose a demo screen">
        {screens.map((option) => (
          <button
            key={option.file}
            type="button"
            disabled={!ready}
            aria-pressed={screen === option}
            onClick={() => setScreen(option)}
          >
            {option.label}
          </button>
        ))}
      </div>
      <NkwapaPreview screen={screen} />
      <figcaption className="mt-4 flex flex-wrap justify-between gap-3 text-sm">
        <span>Nkwapa Clinic · Demo</span>
        <span className="flex gap-5 underline underline-offset-4">
          <a
            href={"/static/nkwapa/" + screen.file}
            target="_blank"
            title="Opens in a new tab"
            rel="noopener"
          >
            Enlarge {screen.label.toLowerCase()}
          </a>
          <a href={phone} target="_blank" title="Opens in a new tab" rel="noopener">
            Enlarge phone
          </a>
        </span>
      </figcaption>
    </figure>
  );
}
