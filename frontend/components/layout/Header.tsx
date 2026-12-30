"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getNavItems, getSiteProfile } from "../../lib/content";

export default function Header({ overlay = false }: { overlay?: boolean }) {
  const profile = getSiteProfile();
  const navItems = getNavItems("header");
  const pathname = usePathname();
  const [pastHero, setPastHero] = useState(false);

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

  const positionClass = overlay
    ? pastHero
      ? "fixed top-0 inset-x-0 z-20 pt-4 px-4 md:pt-4 md:px-8 transition-[padding] duration-200 header-sticky-in"
      : "absolute top-0 inset-x-0 z-20 pt-8 px-4 md:pt-10 md:px-8 transition-[padding] duration-200"
    : "sticky top-0 z-20 pt-8 px-4 md:pt-10 md:px-8 bg-paper";

  return (
    <header className={positionClass}>
      <div className="mx-auto max-w-[1680px] flex items-center justify-between flex-wrap gap-4 rounded-[20px] md:rounded-full bg-paper px-6 py-4 md:px-10 md:py-0 md:flex-nowrap shadow-[0_8px_24px_rgba(0,0,0,0.12)] min-h-20">
        <Link href="/" className="flex items-center gap-4">
          <img src={profile.logoAsset} alt="Indian Institute of Technology Guwahati crest" className="h-14 w-14 object-contain" />
          <span className="font-heading font-bold text-[18px] -tracking-[0.005em] text-forest">
            {profile.centreName}
          </span>
        </Link>
        <nav className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8 w-full md:w-auto">
          <ul className="list-none flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6 m-0 p-0 w-full md:w-auto">
            {navItems.map((item) => {
              const isActive = item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
              return (
                <li key={item.href} className="group/nav relative flex items-start md:self-stretch md:items-center">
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
    </header>
  );
}
