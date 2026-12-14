"use client";

import type { ReactNode } from "react";

export default function HubSectionLinks({ children }: { children: ReactNode }) {
  return (
    <nav
      aria-label="Hub sections"
      className="hub-jumps site-container mx-auto px-4"
      // Preserve native focus and history. The targets already include header clearance.
      onClick={(event) => event.stopPropagation()}
    >
      {children}
    </nav>
  );
}
