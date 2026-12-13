"use client";

import { useEffect, useState } from "react";

// Module scope survives client navigations; false only for the very first render.
let hasNavigated = false;

/** Barba-style page change: a teal curtain lifts off each newly entered route. */
export default function MainTemplate({ children }: { children: React.ReactNode }) {
  const [curtain] = useState(() => hasNavigated);
  useEffect(() => {
    hasNavigated = true;
  }, []);

  return (
    <>
      {curtain ? <div className="route-curtain" aria-hidden="true" /> : null}
      <div className={curtain ? "route-enter" : undefined}>{children}</div>
    </>
  );
}
