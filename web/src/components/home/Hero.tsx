"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { photos } from "@/content/media";
import { site } from "@/content/site";
import { Btn } from "@/components/ui";
import { Reveal } from "@/components/fx/Reveal";
import { Mist } from "@/components/fx/Mist";

/**
 * The signature: the highlands at golden hour under live mist. The mist
 * parts around the pointer and lifts as the page scrolls, until the land
 * is clear. Reduced motion or no WebGL: the photograph under a still veil.
 */
export function Hero() {
  const section = useRef<HTMLElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const progress = useRef(0);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = el.offsetHeight || 1;
      const p = Math.min(1, Math.max(0, window.scrollY / (h * 0.85)));
      progress.current = p;
      if (photo.current && !still) photo.current.style.transform = `translate3d(0, ${p * 12}%, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={section}
      data-header-dark
      aria-labelledby="hero-title"
      className="on-night relative isolate flex h-[100svh] min-h-[40rem] items-end overflow-hidden"
    >
      <div ref={photo} className="absolute inset-0 -z-20 will-change-transform">
        <div className="intro-settle absolute inset-0">
          <Image
            src={photos.highlandDusk.src}
            alt={photos.highlandDusk.alt}
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-[50%_60%]"
          />
        </div>
      </div>
      {/* Still veil: the whole effect when the live mist can't run, a base when it can. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(90%_55%_at_30%_42%,rgb(232_238_245/0.42),transparent_70%),radial-gradient(70%_40%_at_85%_30%,rgb(255_244_228/0.3),transparent_70%)]"
      />
      <Mist progress={progress} className="absolute inset-0 -z-10 size-full" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(6_17_43/0.55)_0%,transparent_22%,transparent_45%,rgb(6_17_43/0.5)_70%,rgb(6_17_43/0.88)_100%)]"
      />

      <div className="wrap grid w-full gap-10 pb-[clamp(2.5rem,6vw,5rem)] lg:grid-cols-12 lg:items-end">
        <Reveal as="h1" id="hero-title" immediate className="display max-w-[19ch] text-[clamp(2.6rem,5.6vw,5.6rem)] leading-[1.02] tracking-[-0.042em] lg:col-span-9">
          {site.description}
        </Reveal>
        <div className="intro-fade flex flex-wrap gap-3 lg:col-span-3 lg:justify-end" style={{ "--d": "0.9s" } as React.CSSProperties}>
          <Btn href="/our-approach">See our approach</Btn>
          <Btn href="/contact-us" variant="ghost" className="text-paper">
            Contact us
          </Btn>
        </div>
      </div>
    </section>
  );
}
