"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import MobileNav from "./MobileNav";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import BrandLogo from "@/components/shared/BrandLogo";
import {
  isNavigationItemActive,
  isNavigationGroup,
  isNavigationPathActive,
  mainNavigation,
  type NavigationGroup,
  type NavigationNode,
} from "@/config/navigation";

const navLinkClass = (isActive: boolean) =>
  `relative flex min-h-11 items-center gap-1 whitespace-nowrap px-2.5 font-subheading text-[0.9375rem] font-medium leading-none transition-colors duration-200 after:absolute after:inset-x-2.5 after:bottom-1.5 after:origin-left after:transition-transform after:duration-300 after:ease-[var(--ease-out-expo)] hover:after:scale-x-100 data-[state=open]:after:scale-x-100 ${
    isActive
      ? "text-fg after:h-0.5 after:scale-x-100 after:bg-gold dark:text-gold-light dark:after:bg-gold-light"
      : "text-fg/80 after:h-px after:scale-x-0 after:bg-current hover:text-fg"
  }`;

const dropdownPanelClass =
  "min-w-64 rounded-2xl border border-hairline bg-surface p-2 shadow-[0_18px_40px_-12px_rgba(6,29,35,0.22)] dark:bg-night-raised";

const dropdownItemClass = (isActive: boolean) =>
  `flex min-h-11 items-center rounded-xl px-3.5 py-2.5 text-[0.9375rem] font-body cursor-pointer outline-none transition-colors ${
    isActive
      ? "bg-gold/20 font-medium text-fg focus:bg-gold/30 dark:bg-gold/12 dark:text-gold-light dark:focus:bg-gold/20"
      : "text-fg/85 hover:bg-surface-alt hover:text-fg focus:bg-surface-alt focus:text-fg"
  }`;

function NavDropdownNode({
  item,
  pathname,
}: {
  item: NavigationNode;
  pathname: string;
}) {
  const isActive = isNavigationItemActive(pathname, item);

  if (isNavigationGroup(item)) {
    return (
      <DropdownMenuSub>
        <DropdownMenuSubTrigger className={dropdownItemClass(isActive)}>
          {item.name}
        </DropdownMenuSubTrigger>
        <DropdownMenuSubContent
          sideOffset={6}
          className={dropdownPanelClass}
        >
          {item.children.map((child) => (
            <NavDropdownNode
              key={child.name}
              item={child}
              pathname={pathname}
            />
          ))}
        </DropdownMenuSubContent>
      </DropdownMenuSub>
    );
  }

  return (
    <DropdownMenuItem asChild>
      <Link
        href={item.href}
        aria-current={
          isNavigationPathActive(pathname, item.href) ? "page" : undefined
        }
        className={dropdownItemClass(isActive)}
      >
        {item.name}
      </Link>
    </DropdownMenuItem>
  );
}

function NavDropdown({
  item,
  pathname,
  open,
  onOpenChange,
}: {
  item: NavigationGroup;
  pathname: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const isActive = isNavigationItemActive(pathname, item);

  return (
    <DropdownMenu open={open} onOpenChange={onOpenChange}>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className={`group ${navLinkClass(isActive)}`}
          aria-haspopup="menu"
        >
          {item.name}
          <ChevronDown className="h-3.5 w-3.5 opacity-60 transition-transform duration-200 group-data-[state=open]:rotate-180" aria-hidden="true" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className={dropdownPanelClass}>
        {item.children.map((child) => (
          <NavDropdownNode
            key={child.name}
            item={child}
            pathname={pathname}
          />
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  // One dropdown at a time. The floating masthead keeps its controls clickable
  // while a menu is open, so uncontrolled menus would stack. The open menu is
  // tied to the route it was opened on, so any navigation closes it.
  const [openDropdown, setOpenDropdown] = useState<{
    pathname: string;
    name: string;
  } | null>(null);
  const openDropdownName =
    openDropdown?.pathname === pathname ? openDropdown.name : null;

  const handleDropdownOpenChange = (name: string, open: boolean) => {
    setOpenDropdown((current) => {
      if (open) return { pathname, name };
      return current?.name === name ? null : current;
    });
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      data-masthead={isScrolled ? "compact" : "open"}
      className="sticky top-0 z-50 w-full"
    >
      <div className="site-container mx-auto px-4">
        <div className="grid grid-cols-[auto_1fr_auto] items-center gap-6 2xl:gap-10">
          <BrandLogo className="flex-shrink-0" imageClassName="h-auto w-[clamp(8rem,39vw,12rem)]" priority />

          <nav
            className="hidden items-center justify-self-center gap-x-1 xl:flex 2xl:gap-x-3"
            aria-label="Main"
          >
            {mainNavigation.map((item) =>
              isNavigationGroup(item) ? (
                <NavDropdown
                  key={item.name}
                  item={item}
                  pathname={pathname}
                  open={openDropdownName === item.name}
                  onOpenChange={(open) =>
                    handleDropdownOpenChange(item.name, open)
                  }
                />
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  aria-current={
                    isNavigationPathActive(pathname, item.href)
                      ? "page"
                      : undefined
                  }
                  className={navLinkClass(isNavigationItemActive(pathname, item))}
                >
                  {item.name}
                </Link>
              )
            )}
          </nav>

          <div className="col-start-3 hidden items-center gap-2.5 xl:flex">
            <Button
              asChild
              className="min-h-11 rounded-full bg-gold px-5 font-subheading font-semibold text-night shadow-none hover:bg-gold-light hover:text-night"
            >
              <Link href="/donate">Donate</Link>
            </Button>
            <ThemeToggle />
          </div>

          <div className="col-start-3 flex items-center space-x-2 xl:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-expanded={isMobileMenuOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-fg transition-colors hover:bg-fg/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              <span className="sr-only">Open main menu</span>
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <MobileNav
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        navigation={mainNavigation}
      />
    </header>
  );
}
