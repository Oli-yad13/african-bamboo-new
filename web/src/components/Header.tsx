"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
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
      className={`sticky top-0 z-50 bg-paper transition-[box-shadow] duration-200 ${
        scrolled ? "shadow-[0_1px_0_0_var(--line)]" : ""
      }`}
    >
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <Link href="/" className="inline-flex min-h-11 items-center" aria-label={`${site.name}, home`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/ab-logo-cropped.svg" alt="" width={418} height={132} className="h-9 w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-x-7">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href, item.match) ? "page" : undefined}
                  className={`inline-flex min-h-11 items-center text-[0.95rem] transition-colors hover:text-leaf ${
                    isActive(item.href, item.match)
                      ? "underline decoration-leaf decoration-2 underline-offset-[0.45em]"
                      : "text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact-us" className="link inline-flex min-h-11 items-center text-[0.95rem] font-medium">
                Contact us
              </Link>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className="inline-flex min-h-11 items-center text-[0.95rem] font-medium lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="fixed inset-x-0 top-[4.5rem] bottom-0 overflow-y-auto bg-paper lg:hidden"
        >
          <ul className="wrap pt-6 pb-12">
            {[...nav, { href: "/contact-us", label: "Contact us", match: undefined }].map((item) => (
              <li key={item.href} className="border-b border-line">
                <Link
                  href={item.href}
                  aria-current={isActive(item.href, item.match) ? "page" : undefined}
                  className="serif flex min-h-16 items-center text-[1.9rem] leading-tight"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
