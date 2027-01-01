import type { ReactNode } from "react";
import { EditorialButton } from "@/components/shared/EditorialPrimitives";

export type ClosingAction = { label: string; href: string; external?: boolean };

/**
 * The closing statement every interior page ends on, in the homepage "Join" voice:
 * one large sentence on deep teal, a rule, a short line and at most three actions
 * (the first is the gold one).
 */
export default function ClosingCall({
  id,
  statement,
  body,
  actions = [],
  actionNodes,
  sectionId,
  children,
}: {
  id: string;
  statement: ReactNode;
  body?: ReactNode;
  actions?: readonly ClosingAction[];
  /** Client actions (intake dialogs) rendered in place of `actions`; first child spans both columns. */
  actionNodes?: ReactNode;
  sectionId?: string;
  children?: ReactNode;
}) {
  const [primary, ...rest] = actions;
  return (
    <section id={sectionId} aria-labelledby={id} data-closing-call className="relative overflow-hidden bg-teal-deep text-paper">
      <div className="site-container mx-auto px-4 pt-24 pb-20 md:pt-32 md:pb-24">
        <h2 id={id} data-motion="lines" className="closing-statement font-heading max-w-[17ch] text-paper">
          {statement}
        </h2>
        <div className="mt-14 grid gap-10 border-t border-paper/20 pt-10 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-start lg:gap-16">
          <div className="max-w-md text-base leading-relaxed text-paper/85 md:text-lg">{body}</div>

          <div data-motion="rise" className="closing-actions grid gap-3 sm:grid-cols-2">
            {actionNodes}
            {primary ? (
              <EditorialButton
                href={primary.href}
                external={primary.external}
                variant="amber"
                className="min-h-16 w-full justify-between px-6 py-4 text-lg focus-visible:ring-gold-light focus-visible:ring-offset-teal-deep sm:col-span-2"
              >
                {primary.label}
              </EditorialButton>
            ) : null}
            {rest.map((action, index) => (
              <EditorialButton
                key={action.href}
                href={action.href}
                external={action.external}
                variant={index === 0 ? "light" : "outline-light"}
                className={
                  index === 0
                    ? "min-h-14 w-full justify-between px-5 py-4 text-teal-deep hover:bg-gold-light hover:text-night focus-visible:ring-gold-light focus-visible:ring-offset-teal-deep"
                    : "min-h-14 w-full justify-between border-paper/45 px-5 py-4 hover:border-paper hover:bg-paper hover:text-teal-deep focus-visible:ring-gold-light focus-visible:ring-offset-teal-deep"
                }
              >
                {action.label}
              </EditorialButton>
            ))}
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}
