"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, type NavItem } from "@/content/site";

/**
 * Fixed header. Light type over any section marked `data-header-dark`
 * (photo heroes, navy chapters), dark type elsewhere; a surface appears
 * once the page has moved; it steps aside while reading down and returns
 * on the way back up.
 */
export function Header() {
  const pathname = usePathname();
  const [overDark, setOverDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    let lastY = window.scrollY;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const probe = (barRef.current?.offsetHeight ?? 76) / 2;
      const darks = document.querySelectorAll<HTMLElement>("[data-header-dark]");
      let dark = false;
      darks.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= probe && r.bottom >= probe) dark = true;
      });
      setOverDark(dark);
      setScrolled(y > 8);
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 480);
        lastY = y;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  // Close everything on navigation.
  useEffect(() => {
    setOpen(null);
    setMenu(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMenu(false);
      }
    };
    const onDown = (e: PointerEvent) => {
      if (!barRef.current?.contains(e.target as Node)) setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = menu ? "hidden" : "";
  }, [menu]);

  const light = overDark && !menu;
  const surface = scrolled && !menu ? (light ? "bg-night/75 backdrop-blur-xl" : "bg-paper/85 backdrop-blur-xl shadow-[0_1px_0_var(--rule)]") : "";
  const active = (item: NavItem) =>
    item.href === "/" ? pathname === "/" : pathname.startsWith(item.href.split("/").slice(0, 2).join("/"));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-[var(--ease-out)] ${hidden && !open && !menu ? "-translate-y-full" : ""}`}
    >
      <div
        ref={barRef}
        className={`transition-[background-color,color,box-shadow] duration-300 ${surface} ${light ? "text-paper" : "text-night"}`}
      >
        <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-6">
          <Link href="/" aria-label="African Bamboo, home" className="relative -m-2 block p-2">
            <Image
              src={light || menu ? "/brand/ab-logo-cropped-white.svg" : "/brand/ab-logo-cropped.svg"}
              alt=""
              width={418}
              height={132}
              preload
              className="h-9 w-auto lg:h-10"
            />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {nav.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className="relative"
                  onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(item.label)}
                  onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(null)}
                >
                  <button
                    type="button"
                    aria-expanded={open === item.label}
                    aria-controls={`menu-${item.label}`}
                    onClick={() => setOpen(open === item.label ? null : item.label)}
                    className={`flex min-h-11 items-center gap-1.5 rounded-full px-3.5 text-[0.95rem] font-medium transition-colors ${active(item) ? "" : "opacity-80 hover:opacity-100"}`}
                  >
                    {item.label}
                    <svg viewBox="0 0 12 12" aria-hidden="true" className={`size-3 transition-transform duration-300 ${open === item.label ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="m3 4.5 3 3 3-3" />
                    </svg>
                  </button>
                  <div
                    id={`menu-${item.label}`}
                    hidden={open !== item.label}
                    className="absolute top-full left-1/2 w-max -translate-x-1/2 pt-2"
                  >
                    <ul className="card min-w-[17rem] p-2 text-night shadow-[0_24px_60px_-24px_rgb(10_26_62/0.35)]">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            className="flex flex-col rounded-xl px-4 py-3 transition-colors hover:bg-mist focus-visible:bg-mist"
                          >
                            {c.kicker ? <span className="t-small text-sky-deep">{c.kicker}</span> : null}
                            <span className={c.kicker ? "max-w-[22rem] font-medium" : "font-medium"}>{c.label}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active(item) ? "page" : undefined}
                  className={`flex min-h-11 items-center rounded-full px-3.5 text-[0.95rem] font-medium transition-opacity ${active(item) ? "" : "opacity-80 hover:opacity-100"}`}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/contact-us" className={`btn ${light ? "btn-sky" : "btn-primary"} hidden min-h-11 pr-1.5 sm:inline-flex`}>
              Contact us
              <span className="btn-arrow size-8">
                <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8h9.5M8.5 3.8 12.7 8l-4.2 4.2" />
                </svg>
              </span>
            </Link>
            <button
              type="button"
              aria-expanded={menu}
              aria-controls="mobile-menu"
              onClick={() => setMenu(!menu)}
              className={`relative grid size-11 place-items-center rounded-full lg:hidden ${menu ? "text-paper" : ""}`}
            >
              <span className="sr-only">{menu ? "Close menu" : "Open menu"}</span>
              <span aria-hidden="true" className={`absolute h-[1.5px] w-5 bg-current transition-transform duration-300 ${menu ? "rotate-45" : "-translate-y-[4px]"}`} />
              <span aria-hidden="true" className={`absolute h-[1.5px] w-5 bg-current transition-transform duration-300 ${menu ? "-rotate-45" : "translate-y-[4px]"}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Phone and tablet menu. */}
      <div
        id="mobile-menu"
        hidden={!menu}
        className="on-night fixed inset-0 -z-10 overflow-y-auto pt-[var(--header-h)] lg:hidden"
      >
        <nav aria-label="Main" className="wrap flex min-h-full flex-col pt-6 pb-10">
          <ul className="flex flex-col">
            {nav.map((item) => (
              <li key={item.label} className="border-b border-night-line py-4">
                <Link href={item.href} className="display block text-[2rem] leading-tight">
                  {item.label}
                </Link>
                {item.children ? (
                  <ul className="mt-3 flex flex-col gap-1">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className="flex min-h-11 items-center text-night-mute hover:text-paper">
                          {c.kicker ? `${c.kicker}: ${c.label}` : c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
          <Link href="/contact-us" className="btn btn-sky mt-10 self-start">
            Contact us
            <span className="btn-arrow">
              <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h9.5M8.5 3.8 12.7 8l-4.2 4.2" />
              </svg>
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
