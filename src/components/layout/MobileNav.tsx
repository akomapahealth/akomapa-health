"use client";

import { Fragment, Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dialog, DialogPanel, Transition, TransitionChild } from "@headlessui/react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import BrandLogo from "@/components/shared/BrandLogo";
import {
  isNavigationItemActive,
  isNavigationGroup,
  isNavigationPathActive,
  type NavigationItem,
  type NavigationNode,
} from "@/config/navigation";

type MobileNavProps = {
  isOpen: boolean;
  onClose: () => void;
  navigation: readonly NavigationItem[];
};

function MobileNavigationNodes({
  items,
  pathname,
  onClose,
  depth = 0,
}: {
  items: readonly NavigationNode[];
  pathname: string;
  onClose: () => void;
  depth?: number;
}) {
  return (
    <div
      className={`space-y-1 border-l-2 pl-3 ${
        depth === 0
          ? "border-teal/20 dark:border-teal-light/25"
          : "ml-3 border-teal-deep/12 dark:border-paper/12"
      }`}
    >
      {items.map((item) =>
        isNavigationGroup(item) ? (
          <div key={item.name} className="space-y-1.5 py-1">
            <p
              className={`px-3 py-1 font-subheading text-sm font-semibold ${
                isNavigationItemActive(pathname, item)
                  ? "text-teal-strong dark:text-teal-light"
                  : "text-[#3F4443] dark:text-paper/85"
              }`}
            >
              {item.name}
            </p>
            <MobileNavigationNodes
              items={item.children}
              pathname={pathname}
              onClose={onClose}
              depth={depth + 1}
            />
          </div>
        ) : (
          <Link
            key={item.name}
            href={item.href}
            onClick={onClose}
            aria-current={
              isNavigationPathActive(pathname, item.href) ? "page" : undefined
            }
            className={`flex min-h-11 items-center rounded-md px-3 py-2 font-body text-sm leading-snug transition-colors ${
              isNavigationPathActive(pathname, item.href)
                ? "bg-teal/10 font-medium text-teal-strong dark:bg-teal-light/12 dark:text-teal-light"
                : "text-ink hover:bg-gold/10 hover:text-gold-ink dark:text-paper dark:hover:bg-gold/12 dark:hover:text-gold-light"
            }`}
          >
            {item.name}
          </Link>
        ),
      )}
    </div>
  );
}

function MobileNavContent({ isOpen, onClose, navigation }: MobileNavProps) {
  const pathname = usePathname();
  
  return (
    <Transition show={isOpen} as={Fragment}>
      <Dialog
        as="div"
        className="relative z-50 xl:hidden"
        onClose={onClose}
      >
        {/* Backdrop */}
        <TransitionChild 
          as={Fragment}
          enter="transition-opacity ease-out duration-[var(--duration-ui)] motion-reduce:transition-none"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="transition-opacity ease-in duration-[var(--duration-ui)] motion-reduce:transition-none"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div 
            className="fixed inset-0 bg-night-deep/45" 
          />
        </TransitionChild>

        <div className="fixed inset-0 z-50 flex">
          {/* Sidebar */}
          <TransitionChild 
            as={Fragment}
            enter="transform transition ease-out duration-[var(--duration-ui)] motion-reduce:transition-none"
            enterFrom="motion-safe:translate-x-full opacity-0"
            enterTo="translate-x-0 opacity-100"
            leave="transform transition ease-in duration-[var(--duration-ui)] motion-reduce:transition-none"
            leaveFrom="translate-x-0 opacity-100"
            leaveTo="motion-safe:translate-x-full opacity-0"
          >
            <DialogPanel 
              className="relative ml-auto flex h-full w-full max-w-[22rem] flex-col overflow-hidden border-l border-hairline bg-canvas shadow-[-16px_0_40px_rgba(6,29,35,0.14)]"
            >
              <div className="flex shrink-0 items-center justify-between border-b border-hairline bg-canvas px-5 py-4">
                <Link href="/" onClick={onClose} className="flex items-center">
                  <BrandLogo href="" width={150} height={42} imageClassName="h-8" />
                </Link>
                <button
                  type="button"
                  className="-mr-2 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full p-2 text-fg-muted transition-colors hover:bg-fg/[0.06] hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                  onClick={onClose}
                >
                  <span className="sr-only">Close menu</span>
                  <X className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>

              <div className="flex-1 space-y-6 overflow-y-auto px-5 py-6">
                {navigation.map((item) => (
                  <div key={item.name} className="space-y-2">
                    {item.href ? (
                      <Link
                        href={item.href}
                        onClick={onClose}
                        aria-current={
                          isNavigationPathActive(pathname, item.href)
                            ? "page"
                            : undefined
                        }
                        className={`flex min-h-11 items-center rounded-md px-3 py-2.5 font-subheading text-[15px] font-medium leading-none ${
                          isNavigationItemActive(pathname, item)
                            ? "bg-teal/10 text-teal-strong dark:bg-teal-light/12 dark:text-teal-light"
                            : "text-ink hover:bg-gold/10 hover:text-gold-ink dark:text-paper dark:hover:bg-gold/12 dark:hover:text-gold-light"
                        }`}
                      >
                        {item.name}
                      </Link>
                    ) : (
                      <p
                        className={`px-3 font-subheading text-sm font-semibold leading-5 tracking-normal ${
                          isNavigationItemActive(pathname, item)
                            ? "text-teal-strong dark:text-teal-light"
                            : "text-ink-muted dark:text-paper/70"
                        }`}
                      >
                        {item.name}
                      </p>
                    )}
                    
                    {isNavigationGroup(item) && (
                      <MobileNavigationNodes
                        items={item.children}
                        pathname={pathname}
                        onClose={onClose}
                      />
                    )}
                  </div>
                ))}
              </div>

              <div className="shrink-0 border-t border-hairline bg-canvas p-5">
                <Button
                  asChild
                  className="min-h-12 w-full rounded-full bg-gold font-subheading font-semibold text-night shadow-none hover:bg-gold-light hover:text-night"
                >
                  <Link href="/donate" onClick={onClose}>Donate</Link>
                </Button>
              </div>
            </DialogPanel>
          </TransitionChild>
        </div>
      </Dialog>
    </Transition>
  );
}

export default function MobileNav(props: MobileNavProps) {
  return (
    <Suspense fallback={null}>
      <MobileNavContent {...props} />
    </Suspense>
  );
}
