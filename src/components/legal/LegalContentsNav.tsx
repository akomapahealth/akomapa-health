"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { LegalContentsItem } from "./LegalDocumentPrimitives";

export default function LegalContentsNav({
  items,
  className,
}: {
  items: readonly LegalContentsItem[];
  className?: string;
}) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const list = useRef<HTMLOListElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => {
    const sections = items.map((item) =>
      document.getElementById(item.href.slice(1)),
    );
    let frame = 0;
    function update() {
      frame = 0;
      let current = 0;
      sections.forEach((section, index) => {
        if (
          section &&
          section.getBoundingClientRect().top <=
            Math.max(190, innerHeight * 0.27)
        )
          current = index;
      });
      setActive(current);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [items]);
  useEffect(() => {
    const menu = list.current;
    const item = menu?.children[active] as HTMLElement | undefined;
    if (!menu || !item || menu.matches(":focus-within, :hover")) return;
    if (
      item.offsetTop < menu.scrollTop ||
      item.offsetTop + item.offsetHeight > menu.scrollTop + menu.clientHeight
    )
      menu.scrollTop = item.offsetTop - menu.clientHeight / 2;
  }, [active, open]);

  return (
    <nav
      data-legal-contents
      aria-label="On this page"
      className={cn("legal-index", className)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <p>On this page</p>
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
      >
        On this page{" "}
        <span>
          {active + 1} / {items.length}
        </span>
        <ChevronDown size={18} aria-hidden />
      </button>
      <ol ref={list} id={id} data-lenis-prevent="" data-open={open}>
        {items.map((item, index) => (
          <li key={item.href}>
            <a
              href={item.href}
              aria-current={index === active ? "location" : undefined}
              onClick={(event) => {
                // Native fragment navigation handles focus, history and scroll-margin.
                // Avoid a second offset from the window-level smooth scroll handler.
                event.stopPropagation();
                setOpen(false);
              }}
            >
              <span aria-hidden>{String(index + 1).padStart(2, "0")}</span>
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
