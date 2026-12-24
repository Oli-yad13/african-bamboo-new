"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/content/site";

/** The small arrow inside the dark contact pill. */
function Arrow() {
  return (
    <span aria-hidden="true" className="grid size-7 place-items-center rounded-full bg-paper/12">
      <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </span>
  );
}

/**
 * A clean white bar: the logo on the left, a compact nav, and one dark
 * "Contact us" pill on the right. Below lg the nav moves into a sheet.
 */
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string, match?: string) =>
    pathname === href || (match ? pathname.startsWith(match) : false);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-rule bg-paper transition-shadow duration-300 ${
        scrolled ? "shadow-[0_10px_30px_-18px_rgb(10_26_62/0.28)]" : ""
      }`}
    >
      <div className="wrap flex h-[4.25rem] items-center justify-between gap-6">
        <Link href="/" className="-ml-1 inline-flex min-h-11 items-center rounded-md px-1" aria-label={`${site.name}, home`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/ab-logo-cropped.svg" alt="" width={418} height={132} className="h-8 w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-x-0.5">
            {nav.map((item) => {
              const active = isActive(item.href, item.match);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex min-h-10 items-center rounded-full px-3.5 text-[0.92rem] transition-colors duration-150 ${
                      active ? "bg-cloud font-medium text-ink shadow-[inset_0_0_0_1px_var(--rule)]" : "text-mute hover:bg-cloud hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact-us"
            aria-current={pathname === "/contact-us" ? "page" : undefined}
            className="hidden min-h-10 items-center gap-2.5 rounded-full bg-ink py-1 pr-1.5 pl-4 text-[0.92rem] font-medium text-paper transition-colors duration-150 hover:bg-[#162a5c] sm:inline-flex"
          >
            Contact us
            <Arrow />
          </Link>

          <button
            ref={toggle}
            type="button"
            className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-rule px-4 text-[0.92rem] font-medium lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              {open ? <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" /> : <path d="M2 5h12M2 11h12" />}
            </svg>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="wash fixed inset-x-0 top-[4.25rem] bottom-0 overflow-y-auto border-t border-rule lg:hidden"
        >
          <div className="wrap flex min-h-full flex-col pt-4 pb-10">
            <ul>
              {nav.map((item) => {
                const active = isActive(item.href, item.match);
                return (
                  <li key={item.href} className="border-b border-rule">
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className="serif flex min-h-[4.25rem] items-center justify-between text-[clamp(1.75rem,7vw,2.4rem)] leading-tight tracking-[-0.03em]"
                    >
                      {item.label}
                      {active && <span aria-hidden="true" className="size-2 rounded-full bg-ink" />}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-auto pt-10">
              <Link href="/contact-us" className="pill">
                Contact us
              </Link>
              <p className="t-small mt-6 text-mute">{site.places}</p>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
