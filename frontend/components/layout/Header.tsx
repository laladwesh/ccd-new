"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { getNavItems, getSiteProfile } from "../../lib/content";

export default function Header({ overlay = false }: { overlay?: boolean }) {
  const profile = getSiteProfile();
  const navItems = getNavItems("header");
  const pathname = usePathname();

  return (
    <header className={overlay ? "absolute top-0 inset-x-0 z-20 pt-8 px-4 md:pt-10 md:px-8" : "relative z-20 pt-8 px-4 md:pt-10 md:px-8"}>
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
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`group relative inline-block py-1 font-body font-semibold text-body tracking-wide no-underline transition-colors ${
                      isActive ? "text-forest" : "text-muted hover:text-ink"
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute left-0 -bottom-0.5 h-0.5 transition-all ${
                        isActive ? "right-0 bg-forest" : "right-full bg-accent group-hover:right-0"
                      }`}
                    />
                  </a>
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
                Contact the Cell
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
