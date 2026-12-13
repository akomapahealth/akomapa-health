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
import { Linkedin, Mail, X } from "lucide-react";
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

function TeamPortrait({
  member,
  appearance,
}: {
  member: TeamMember;
  appearance: TeamMemberAppearance;
}) {
  return (
    <div
      data-team-portrait
      className={cn(
        "relative aspect-[4/5] overflow-hidden rounded-md",
        appearance === "advisor" ? "bg-ink" : "bg-mist dark:bg-ink",
      )}
    >
      <Image
        src={member.image}
        alt={`Headshot of ${member.name}, ${member.title}`}
        fill
        className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none"
        sizes={
          appearance === "member"
            ? "(min-width: 1024px) 18vw, (min-width: 640px) 32vw, 36vw"
            : "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
        }
      />
    </div>
  );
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
  const isMember = appearance === "member";

  const controlClass = cn(
    "inline-flex min-h-11 items-center justify-center rounded-md border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
    isAdvisor
      ? "border-gold-light/70 text-gold-light hover:bg-gold-light hover:text-night focus-visible:ring-gold-light focus-visible:ring-offset-night"
      : "border-teal-deep text-teal-deep hover:bg-teal-deep hover:text-paper focus-visible:ring-teal-deep dark:border-teal-light dark:text-teal-light dark:hover:bg-teal-light dark:hover:text-night dark:focus-visible:ring-gold-light",
  );

  const iconControlClass = cn(
    "inline-flex h-11 w-11 items-center justify-center rounded-md border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
    isAdvisor
      ? "border-paper/45 text-paper hover:border-gold-light hover:text-gold-light focus-visible:ring-gold-light focus-visible:ring-offset-night"
      : "border-night/45 text-night hover:border-teal hover:text-teal focus-visible:ring-teal-deep dark:border-paper/45 dark:text-paper dark:hover:border-teal-light dark:hover:text-teal-light dark:focus-visible:ring-gold-light",
  );

  return (
    <>
      <article
        data-team-member={member.name}
        data-team-role-category={member.roleCategory}
        className={cn(
          "group h-full min-w-0 border-t pt-5",
          isMember
            ? "grid grid-cols-[minmax(7rem,0.78fr)_minmax(0,1.22fr)] gap-5 border-teal-deep/25 sm:grid-cols-[minmax(8rem,0.8fr)_minmax(0,1.2fr)] dark:border-teal-light/30"
            : "flex flex-col",
          isAdvisor
            ? "border-paper/25"
            : !isMember && "border-night/20 dark:border-paper/25",
        )}
      >
        <TeamPortrait member={member} appearance={appearance} />

        <div className={cn("flex min-w-0 flex-1 flex-col", !isMember && "pt-5")}>
          <p
            className={cn(
              "font-subheading text-sm font-semibold tracking-normal",
              isAdvisor
                ? "text-gold-light"
                : "text-teal-deep dark:text-teal-light",
            )}
          >
            {member.affiliation}
          </p>
          <h3
            className={cn(
              "mt-3 break-words font-heading text-xl font-medium",
              isAdvisor
                ? "text-paper"
                : "text-night dark:text-paper",
            )}
          >
            {member.name}
          </h3>
          <p
            className={cn(
              "mt-2 text-base leading-relaxed",
              isAdvisor
                ? "text-paper/75"
                : "text-ink/80 dark:text-mist/80",
            )}
          >
            {member.title}
          </p>

          <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
            <button
              type="button"
              data-team-bio-trigger={member.name}
              onClick={() => setIsOpen(true)}
              className={controlClass}
            >
              Read bio
            </button>
            {email ? (
              <Link
                href={`mailto:${email}`}
                aria-label={`Email ${member.name}`}
                className={iconControlClass}
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </Link>
            ) : null}
            {linkedin ? (
              <Link
                href={linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label={`View ${member.name} on LinkedIn`}
                className={iconControlClass}
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </Link>
            ) : null}
          </div>
        </div>
      </article>

      <Transition show={isOpen} as={Fragment}>
        <Dialog className="fixed inset-0 z-50" onClose={() => setIsOpen(false)}>
          <TransitionChild
            as={Fragment}
            enter="ease-out duration-200 motion-reduce:!opacity-100 motion-reduce:transition-none"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-150 motion-reduce:transition-none"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-night-deep/75" />
          </TransitionChild>

          <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 sm:p-6">
              <TransitionChild
                as={Fragment}
                enter="ease-out duration-200 motion-reduce:!opacity-100 motion-reduce:transition-none motion-reduce:transform-none"
                enterFrom="opacity-0 translate-y-3"
                enterTo="opacity-100 translate-y-0"
                leave="ease-in duration-150 motion-reduce:transition-none motion-reduce:transform-none"
                leaveFrom="opacity-100 translate-y-0"
                leaveTo="opacity-0 translate-y-3"
              >
                <DialogPanel className="relative max-h-[calc(100vh-2rem)] w-full max-w-4xl overflow-y-auto rounded-md bg-paper text-night shadow-2xl dark:bg-night dark:text-paper sm:max-h-[calc(100vh-3rem)]">
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label={`Close ${member.name} biography`}
                    className="absolute right-3 top-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-md bg-paper text-night shadow-sm transition-colors hover:bg-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-deep focus-visible:ring-offset-2 dark:bg-night dark:text-paper dark:hover:bg-teal-deep dark:focus-visible:ring-gold-light"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>

                  <div className="grid md:grid-cols-[minmax(15rem,0.8fr)_minmax(0,1.2fr)]">
                    <div className="relative aspect-[4/3] bg-mist md:aspect-auto md:min-h-[32rem] dark:bg-ink">
                      <Image
                        src={member.image}
                        alt={`Headshot of ${member.name}, ${member.title}`}
                        fill
                        className="object-cover object-center"
                        sizes="(min-width: 768px) 38vw, 100vw"
                      />
                    </div>

                    <div className="p-6 sm:p-8 md:p-10">
                      <DialogTitle
                        as="h2"
                        className="mt-3 pr-12 font-heading text-2xl font-medium sm:text-3xl"
                      >
                        {member.name}
                      </DialogTitle>
                      <p className="mt-2 font-subheading text-sm font-semibold tracking-normal text-teal-deep dark:text-teal-light">
                        {member.affiliation}
                      </p>
                      <p className="mt-2 text-base font-semibold text-teal dark:text-teal-light sm:text-lg">
                        {member.title}
                      </p>
                      <p className="mt-7 max-w-[70ch] text-base leading-8 text-ink/85 dark:text-mist/85">
                        {member.bio}
                      </p>

                      {email || linkedin ? (
                        <div className="mt-8 border-t border-night/15 pt-6 dark:border-paper/20">
                          <p className="font-subheading text-sm font-semibold tracking-normal">
                            Connect
                          </p>
                          <div className="mt-4 flex flex-wrap gap-3">
                            {email ? (
                              <Link
                                href={`mailto:${email}`}
                                aria-label={`Email ${member.name}`}
                                className="inline-flex min-h-11 items-center gap-2 rounded-md border border-night/20 px-4 py-2 text-sm font-semibold hover:border-teal hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus dark:border-paper/25 dark:hover:border-teal-light dark:hover:text-teal-light"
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
                                className="inline-flex min-h-11 items-center gap-2 rounded-md border border-night/20 px-4 py-2 text-sm font-semibold hover:border-teal hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus dark:border-paper/25 dark:hover:border-teal-light dark:hover:text-teal-light"
                              >
                                <Linkedin className="h-4 w-4" aria-hidden="true" />
                                LinkedIn
                              </Link>
                            ) : null}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </DialogPanel>
              </TransitionChild>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  );
}
