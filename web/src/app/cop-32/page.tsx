import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";
import { Kicker, Pic, ToConfirm } from "@/components/ui";
import { Reveal } from "@/components/fx/Reveal";
import { Uncover } from "@/components/fx/Uncover";
import { PledgeForm } from "@/components/cop/PledgeForm";
import { cop } from "@/content/cop";
import { pavilion, photos } from "@/content/media";

export const metadata: Metadata = {
  title: cop.meta.title,
  description: cop.meta.description,
};

export default function CopPage() {
  const { hero, pavilion: pav, sponsor, pledge } = cop;
  return (
    <>
      {/* Hero: the headline on navy, the concept model set large across the seam into the page. */}
      <section data-header-dark aria-labelledby="cop-title" className="on-night relative isolate">
        <div className="wrap grid gap-8 pt-[calc(var(--header-h)+clamp(3rem,8vw,7rem))] pb-[clamp(14rem,33vw,30rem)] lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Kicker>{hero.kicker}</Kicker>
            <Reveal as="h1" id="cop-title" immediate className="display t-page mt-6 max-w-[15ch]">
              {hero.title}
            </Reveal>
          </div>
          <p className="t-lede intro-fade max-w-[34ch] text-night-mute lg:col-span-4 lg:pb-2" style={{ "--d": "0.7s" } as React.CSSProperties}>
            {hero.intro}
          </p>
        </div>
      </section>
      <div className="wrap relative -mt-[clamp(10rem,27vw,23.5rem)]">
        <div className="photo relative aspect-[4/3] shadow-[0_2.5rem_5rem_-2rem_rgb(6_17_43/0.45)] sm:aspect-[16/10]">
          <div className="intro-settle absolute inset-0">
            <Image
              src={pavilion.hero.src}
              alt={pavilion.hero.alt}
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 1472px) 88rem, 100vw"
              className="object-cover object-[50%_45%]"
            />
          </div>
        </div>
      </div>

      {/* The pavilion: why it matters, the three facts, and where its bamboo comes from. */}
      <section aria-labelledby="pavilion" className="wrap band">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Kicker>{pav.kicker}</Kicker>
            <Reveal id="pavilion" className="display t-h2 mt-6 max-w-[18ch]">
              {pav.title}
            </Reveal>
          </div>
          <p className="prose-line text-mute lg:col-span-5 lg:pb-1">{pav.text}</p>
        </div>

        <div className="mt-[clamp(3rem,6vw,5.5rem)] grid gap-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-12">
          <Uncover className="aspect-[4/3] lg:col-span-7">
            <Pic img={photos.groveSlope} sizes="(min-width: 1024px) 56vw, 100vw" />
          </Uncover>
          <div className="flex flex-col justify-between gap-[clamp(2.5rem,5vw,4rem)] lg:col-span-5">
            <dl className="grid">
              {pav.facts.map((f) => (
                <div key={f.label} className="flex flex-col border-t border-rule py-5 last:border-b">
                  <dd className="display order-1 text-[clamp(2.2rem,3.6vw,3.4rem)] leading-none tracking-[-0.04em]">{f.value}</dd>
                  <dt className="t-small order-2 mt-2 text-mute">{f.label}</dt>
                </div>
              ))}
            </dl>
            <Uncover className="aspect-[5/4]">
              <Pic img={photos.splitting} sizes="(min-width: 1024px) 40vw, 100vw" />
            </Uncover>
          </div>
        </div>
      </section>

      {/* Why sponsor: a navy chapter; the people behind every beam, then three reasons set as rows. */}
      <section data-header-dark aria-labelledby="why-sponsor" className="on-night band">
        <div className="wrap">
          <Kicker>{sponsor.kicker}</Kicker>
          <Reveal id="why-sponsor" className="display t-h2 mt-6 max-w-[16ch]">
            {sponsor.title}
          </Reveal>
          <Uncover className="mt-[clamp(2.5rem,5vw,4.5rem)] aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]">
            <Pic img={photos.farmersGrove} sizes="(min-width: 1472px) 88rem, 100vw" className="object-[50%_40%]" />
          </Uncover>
          <ul className="mt-[clamp(2.5rem,5vw,4.5rem)]">
            {sponsor.reasons.map((r) => (
              <li
                key={r.tag}
                className="grid gap-3 border-t border-night-line py-[clamp(1.75rem,3.5vw,2.75rem)] last:border-b md:grid-cols-12 md:gap-8"
              >
                <p className="text-sky md:col-span-3 md:pt-2">{r.tag}</p>
                <h3 className="display t-statement md:col-span-4">{r.title}</h3>
                <p className="max-w-[44ch] text-night-mute md:col-span-5 md:pt-2">{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Make a pledge: the case on the left, the form on the right. */}
      <section aria-labelledby="pledge" className="bg-mist">
        <div className="wrap band grid gap-[clamp(2.5rem,5vw,4rem)] lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              <Kicker>{pledge.kicker}</Kicker>
              <Reveal id="pledge" className="display t-h2 mt-6">
                {pledge.title}
              </Reveal>
              <p className="prose-line mt-6 max-w-[44ch] text-mute">{pledge.text}</p>
              <p className="mt-4">
                <ToConfirm>{pledge.amountsNote}</ToConfirm>
              </p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <PledgeForm />
          </div>
        </div>
      </section>

      <div className="pt-[clamp(1.25rem,2.5vw,2rem)]">
        <CtaBand />
      </div>
    </>
  );
}
