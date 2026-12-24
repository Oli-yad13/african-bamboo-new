import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { photos, sketches } from "@/content/media";
import {
  featuredTitle,
  hub,
  items,
  pillar,
  press,
  type HubItem,
} from "@/content/insights";
import { CtaBand } from "@/components/CtaBand";
import { Kicker, Pic, ToConfirm } from "@/components/ui";
import { Reveal } from "@/components/fx/Reveal";
import { Uncover } from "@/components/fx/Uncover";
import { ItemMeta } from "@/components/insights/ItemMeta";
import { PressList } from "@/components/insights/PressList";

export const metadata: Metadata = {
  title: "Knowledge hub",
  description: hub.intro,
};

/** An item's title: a link only once the team gives it a destination. */
function ItemTitle({ item }: { item: HubItem }) {
  return item.href ? (
    <Link href={item.href} className="link">
      {item.title}
    </Link>
  ) : (
    <>{item.title}</>
  );
}

export default function InsightsPage() {
  const featured = items.find((i) => i.title === featuredTitle) ?? items[0];
  const rest = items.filter((i) => i !== featured);

  return (
    <>
      {/* Intro: light mist, the exchange sketch faint in the open right side. */}
      <section
        aria-labelledby="hub-title"
        className="mist-still relative isolate overflow-hidden"
      >
        <Image
          src={sketches.exchange.src}
          alt=""
          width={sketches.exchange.w}
          height={sketches.exchange.h}
          sizes="(min-width: 1024px) 40vw, 0px"
          className="pointer-events-none absolute right-[-4%] bottom-[-6%] -z-10 hidden w-[min(46vw,52rem)] opacity-[0.11] mix-blend-multiply lg:block"
        />
        <div className="wrap pt-[calc(var(--header-h)+clamp(3rem,8vw,7rem))] pb-[clamp(4rem,8vw,7.5rem)]">
          <Kicker className="intro-fade [--d:0.1s]">{hub.kicker}</Kicker>
          <Reveal
            as="h1"
            id="hub-title"
            immediate
            className="display t-page mt-6 max-w-[17ch]"
          >
            {hub.title}
          </Reveal>
          <p className="t-lede intro-fade mt-8 max-w-[44ch] text-mute [--d:0.9s]">
            {hub.intro}
          </p>
        </div>
      </section>

      {/* The story pillar: the ecosystem series. */}
      <section
        aria-labelledby="pillar-title"
        data-header-dark
        className="on-night band"
      >
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Kicker>{pillar.kicker}</Kicker>
              <Reveal
                id="pillar-title"
                className="display t-h2 mt-6 max-w-[14ch]"
              >
                {pillar.title}
              </Reveal>
            </div>
            <p className="t-lede text-night-mute lg:col-span-5">
              {pillar.text}
            </p>
          </div>

          <Uncover className="mt-[clamp(2.5rem,5vw,4.5rem)] aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]">
            <Pic
              img={photos.farmersGrove}
              sizes="(min-width: 1472px) 88rem, 100vw"
              className="object-[50%_45%]"
            />
          </Uncover>

          <div className="mt-[clamp(2.5rem,5vw,4.5rem)] grid gap-10 lg:grid-cols-12">
            <p className="flex flex-wrap items-center gap-3 self-start text-night-mute lg:col-span-4 lg:pt-6">
              {pillar.action}
              {pillar.firstStories ?? <ToConfirm />}
            </p>
            <ul className="border-t border-night-line lg:col-span-8">
              {pillar.strands.map((s) => (
                <li
                  key={s}
                  className="display border-b border-night-line py-5 text-[clamp(1.5rem,2.6vw,2.4rem)] leading-tight"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* The items: one given room, the rest as a reading list. */}
      <section
        aria-label="Case studies, learnings, stories and news"
        className="bg-mist"
      >
        <div className="wrap band">
          <article className="grid items-center gap-[clamp(2rem,4vw,4rem)] lg:grid-cols-12">
            <Uncover className="aspect-[3/2] lg:col-span-7">
              <Pic
                img={photos.sidamaFarmers}
                sizes="(min-width: 1024px) 55vw, 100vw"
              />
            </Uncover>
            <div className="lg:col-span-5">
              <ItemMeta item={featured} />
              <h2 className="display t-h2 mt-6">
                <ItemTitle item={featured} />
              </h2>
              <p className="t-lede mt-6 text-mute">
                {featured.summary ?? <ToConfirm />}
              </p>
            </div>
          </article>

          <ul className="mt-[clamp(3.5rem,7vw,6rem)] border-t border-rule">
            {rest.map((item) => (
              <li
                key={item.title}
                className="grid gap-x-8 gap-y-3 border-b border-rule py-8 lg:grid-cols-12 lg:items-baseline"
              >
                <ItemMeta item={item} className="lg:col-span-3" />
                <h2 className="t-h3 lg:col-span-5">
                  <ItemTitle item={item} />
                </h2>
                <p className="text-mute lg:col-span-4">
                  {item.summary ?? <ToConfirm />}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* In the news. */}
      <section aria-labelledby="press-title">
        <div className="wrap band grid gap-[clamp(2.5rem,5vw,5rem)] lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              <Kicker>{press.kicker}</Kicker>
              <Reveal id="press-title" className="display t-h2 mt-6">
                {press.title}
              </Reveal>
            </div>
          </div>
          <div className="lg:col-span-8">
            <PressList items={press.items} />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
