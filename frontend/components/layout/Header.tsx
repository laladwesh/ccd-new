"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ChevronRight, Menu, X } from "lucide-react";
import { getNavItems, getSiteProfile } from "../../lib/content";

export default function Header({ overlay = false }: { overlay?: boolean }) {
  const profile = getSiteProfile();
  const navItems = getNavItems("header");
  const pathname = usePathname();
  const [pastHero, setPastHero] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!overlay) return;

    function checkScroll() {
      const hero = document.querySelector(".hero-split");
      const heroHeight = hero ? hero.getBoundingClientRect().height : window.innerHeight;
      setPastHero(window.scrollY > heroHeight - 96);
    }

    checkScroll();
    window.addEventListener("scroll", checkScroll, { passive: true });
    return () => window.removeEventListener("scroll", checkScroll);
  }, [overlay]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const positionClass = overlay
    ? pastHero || mobileOpen
      ? "fixed top-0 inset-x-0 z-30 pt-4 px-4 md:pt-4 md:px-8 transition-[padding] duration-200 header-sticky-in"
      : "absolute top-0 inset-x-0 z-30 pt-8 px-4 md:pt-10 md:px-8 transition-[padding] duration-200"
    : "sticky top-0 z-30 pt-8 px-4 md:pt-10 md:px-8 bg-paper";

  const allItems: Array<{ label: string; href: string; children?: Array<{ label: string; href: string }> }> = [
    ...navItems,
    { label: "Contact Us", href: "/contact" },
  ];

  return (
    <header className={positionClass}>
      <div className="mx-auto max-w-[1680px] relative">
        <div className="flex items-center justify-between gap-3 rounded-[20px] md:rounded-full bg-paper px-4 py-3 md:px-10 md:py-0 shadow-[0_8px_24px_rgba(0,0,0,0.12)] min-h-16 md:min-h-20">
          <Link href="/" className="flex items-center gap-3 md:gap-4 min-w-0">
            <img
              src={profile.logoAsset}
              alt="Indian Institute of Technology Guwahati crest"
              className="h-10 w-10 md:h-14 md:w-14 object-contain shrink-0"
            />
            <span className="font-heading font-bold text-[15px] md:text-[18px] -tracking-[0.005em] text-forest truncate">
              {profile.centreName}
            </span>
          </Link>

          <button
            type="button"
            className="md:hidden shrink-0 flex items-center justify-center w-11 h-11 -mr-2 text-forest"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={26} strokeWidth={1.75} /> : <Menu size={26} strokeWidth={1.75} />}
          </button>

          <nav className="hidden md:flex items-center gap-8">
            <ul className="list-none flex items-center gap-6 m-0 p-0">
              {navItems.map((item) => {
                const isActive = item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
                return (
                  <li key={item.href} className="group/nav relative flex self-stretch items-center">
                    <a
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`group/link relative inline-block py-1 font-body font-semibold text-body tracking-wide no-underline transition-colors ${
                        isActive ? "text-forest" : "text-muted hover:text-ink"
                      }`}
                    >
                      {item.label}
                      <span
                        className={`absolute left-0 -bottom-0.5 h-0.5 transition-all ${
                          isActive ? "right-0 bg-forest" : "right-full bg-accent group-hover/link:right-0"
                        }`}
                      />
                    </a>
                    {item.children && item.children.length > 0 && (
                      <div className="nav-dropdown opacity-0 invisible translate-y-1 group-hover/nav:opacity-100 group-hover/nav:visible group-hover/nav:translate-y-0">
                        <ul className="list-none m-0 p-0">
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <a href={child.href} className="nav-dropdown-link">
                                {child.label}
                                <ChevronRight size={16} strokeWidth={1.75} aria-hidden="true" />
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </li>
                );
              })}
              <li>
                <a
                  href="/contact"
                  aria-current={pathname === "/contact" ? "page" : undefined}
                  className={`group relative inline-block py-1 font-body font-semibold text-body tracking-wide no-underline transition-colors ${
                    pathname === "/contact" ? "text-forest" : "text-muted hover:text-ink"
                  }`}
                >
                  Contact Us
                  <span
                    className={`absolute left-0 -bottom-0.5 h-0.5 transition-all ${
                      pathname === "/contact" ? "right-0 bg-forest" : "right-full bg-accent group-hover:right-0"
                    }`}
                  />
                </a>
              </li>
            </ul>
          </nav>
        </div>

        {mobileOpen && (
          <nav
            className="md:hidden absolute top-full left-0 right-0 mt-2 max-h-[calc(100vh-120px)] overflow-y-auto rounded-2xl bg-paper shadow-[0_16px_40px_rgba(0,0,0,0.18)] border border-rule"
            aria-label="Mobile"
          >
            <ul className="list-none m-0 p-2">
              {allItems.map((item) => {
                const isActive = item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
                return (
                  <li key={item.href} className="border-b border-rule last:border-b-0">
                    <a
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`block py-3 px-3 font-body font-semibold text-body no-underline ${
                        isActive ? "text-forest" : "text-ink"
                      }`}
                    >
                      {item.label}
                    </a>
                    {item.children && item.children.length > 0 && (
                      <ul className="list-none m-0 pb-2 px-3">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <a
                              href={child.href}
                              className="flex items-center gap-2 py-2 pl-3 font-body text-caption text-muted no-underline"
                            >
                              <ChevronRight size={14} strokeWidth={1.75} aria-hidden="true" />
                              {child.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
