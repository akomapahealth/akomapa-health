"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { Linkedin, Mail, Plus, X } from "lucide-react";
import PulseRule from "@/components/shared/PulseRule";
import Image from "@/components/common/Image";
import type { TeamMember } from "@/lib/types";
import { cn } from "@/lib/utils";

export type TeamMemberAppearance = "executive" | "member" | "advisor";

export function getValidTeamEmail(value?: string): string | undefined {
  const email = value?.trim();
  if (!email || email === "#" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return undefined;
  }

  return email;
}

export function getValidTeamLinkedIn(value?: string): string | undefined {
  const candidate = value?.trim();
  if (!candidate || candidate === "#") {
    return undefined;
  }

  try {
    const url = new URL(candidate);
    const hostname = url.hostname.toLowerCase();
    const isLinkedIn =
      hostname === "linkedin.com" || hostname.endsWith(".linkedin.com");

    if (url.protocol !== "https:" || !isLinkedIn || url.pathname === "/") {
      return undefined;
    }

    return url.toString();
  } catch {
    return undefined;
  }
}

export default function TeamMemberDialog({
  member,
  appearance = "executive",
}: {
  member: TeamMember;
  appearance?: TeamMemberAppearance;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const email = getValidTeamEmail(member.socialLinks?.email);
  const linkedin = getValidTeamLinkedIn(member.socialLinks?.linkedin);
  const isAdvisor = appearance === "advisor";
  const isCompact = appearance !== "executive";

  const initials = !isAdvisor && member.image === "/images/team/placeholder.jpg" ? (
    <span aria-hidden="true" className="absolute inset-0 grid place-items-center bg-teal-deep font-heading text-6xl text-gold-light">
      {member.name.split(" ").map((word) => word[0]).join("")}
    </span>
  ) : null;

  const contactClass = cn(
    "inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2",
    isAdvisor
      ? "text-paper/70 hover:bg-paper/10 hover:text-gold-light focus-visible:ring-gold-light"
      : "text-fg-muted hover:bg-teal-deep/[0.06] hover:text-teal-deep focus-visible:ring-focus dark:hover:text-teal-light",
  );

  return (
    <>
      <article
        data-team-member={member.name}
        data-team-role-category={member.roleCategory}
        className={cn("person-card group h-full", isCompact && "person-card--compact")}
      >
        <button
          type="button"
          data-team-bio-trigger={member.name}
          aria-label={`Read ${member.name}'s bio`}
          onClick={() => setIsOpen(true)}
          className={cn("person-card-button", isAdvisor && "bg-night")}
        >
          <span data-team-portrait className={cn("relative block overflow-hidden", isCompact ? "aspect-[4/5]" : "aspect-[4/5] lg:aspect-[3/4]")}>
            {initials ?? (
              <Image
                src={member.image}
                alt={`Headshot of ${member.name}, ${member.title}`}
                fill
                className="object-cover object-center"
                sizes={
                  isCompact
                    ? "(min-width: 1024px) 17vw, (min-width: 640px) 30vw, 46vw"
                    : "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                }
              />
            )}
          </span>
          <span className="person-card-open" aria-hidden="true">
            <Plus className="h-4 w-4" strokeWidth={2} />
          </span>
        </button>

        <div className="flex min-w-0 items-start justify-between gap-3 pt-4">
          <div className="min-w-0">
            <h3 className={cn("person-card-name break-words font-heading", isAdvisor ? "text-paper" : "text-fg")}>
              {member.name}
            </h3>
            <p className={cn("mt-1.5 text-[0.95rem] leading-snug", isAdvisor ? "text-gold-light" : "text-teal-deep dark:text-teal-light")}>
              {member.title}
            </p>
            <p className={cn("mt-1 text-sm leading-snug", isAdvisor ? "text-paper/65" : "text-fg-muted")}>
              {member.affiliation}
            </p>
          </div>
          {!isCompact && (email || linkedin) ? (
            <div className="-mt-1.5 flex shrink-0">
              {email ? (
                <Link href={`mailto:${email}`} aria-label={`Email ${member.name}`} className={contactClass}>
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </Link>
              ) : null}
              {linkedin ? (
                <Link
                  href={linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${member.name} on LinkedIn`}
                  className={contactClass}
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </Link>
              ) : null}
            </div>
          ) : null}
        </div>
      </article>

      <Transition show={isOpen} as={Fragment}>
        <Dialog className="fixed inset-0 z-50" onClose={() => setIsOpen(false)}>
          <TransitionChild
            as={Fragment}
            enter="transition-opacity duration-300 ease-out motion-reduce:duration-0"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity duration-200 ease-out motion-reduce:duration-0"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-night-deep/60" aria-hidden="true" />
          </TransitionChild>

          <div className="fixed inset-y-0 right-0 flex w-full justify-end sm:p-3">
            <TransitionChild
              as={Fragment}
              enter="bio-sheet-enter motion-reduce:transition-opacity"
              enterFrom="translate-x-full opacity-60 motion-reduce:translate-x-0 motion-reduce:opacity-0"
              enterTo="translate-x-0 opacity-100"
              leave="bio-sheet-leave motion-reduce:transition-opacity"
              leaveFrom="translate-x-0 opacity-100"
              leaveTo="translate-x-full opacity-60 motion-reduce:translate-x-0 motion-reduce:opacity-0"
            >
              <DialogPanel className="relative flex h-full w-full max-w-xl flex-col overflow-y-auto overscroll-contain bg-canvas text-fg shadow-[0_24px_60px_-20px_rgb(6_29_35/0.45)] sm:rounded-[1.75rem]">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label={`Close ${member.name} biography`}
                  className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-paper/90 text-night shadow-sm backdrop-blur transition-[background-color,transform] hover:bg-gold active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>

                <div className="relative aspect-[5/4] shrink-0 bg-surface-alt">
                  {initials ?? (
                    <Image
                      src={member.image}
                      alt={`Headshot of ${member.name}, ${member.title}`}
                      fill
                      className="object-cover object-[50%_25%]"
                      sizes="(min-width: 640px) 36rem, 100vw"
                    />
                  )}
                </div>

                <div className="flex-1 p-6 sm:p-9">
                  <DialogTitle as="h2" className="font-heading text-[2rem] font-medium leading-[1.05] tracking-[-0.03em] sm:text-[2.5rem]">
                    {member.name}
                  </DialogTitle>
                  <p className="mt-3 text-base font-semibold text-teal-deep dark:text-teal-light">{member.title}</p>
                  <p className="mt-1 text-sm text-fg-muted">{member.affiliation}</p>
                  <PulseRule className="mt-7 h-8" />
                  <p className="mt-6 max-w-[62ch] text-base leading-8 text-fg/85">{member.bio}</p>

                  {email || linkedin ? (
                    <div className="mt-8 flex flex-wrap gap-3">
                      {email ? (
                        <Link
                          href={`mailto:${email}`}
                          aria-label={`Email ${member.name}`}
                          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-fg/20 px-5 py-2 text-sm font-semibold transition-colors hover:border-teal-deep hover:text-teal-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus dark:hover:border-teal-light dark:hover:text-teal-light"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          Email
                        </Link>
                      ) : null}
                      {linkedin ? (
                        <Link
                          href={linkedin}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`View ${member.name} on LinkedIn`}
                          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-fg/20 px-5 py-2 text-sm font-semibold transition-colors hover:border-teal-deep hover:text-teal-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus dark:hover:border-teal-light dark:hover:text-teal-light"
                        >
                          <Linkedin className="h-4 w-4" aria-hidden="true" />
                          LinkedIn
                        </Link>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </DialogPanel>
            </TransitionChild>
          </div>
        </Dialog>
      </Transition>
    </>
  );
}
