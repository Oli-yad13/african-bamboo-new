import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { photos } from "@/content/media";
import { advisors, evolution, experts, journey, leadership, mission, vision, widerTeam } from "@/content/about";
import { CtaBand } from "@/components/CtaBand";
import { Kicker, Pic, ToConfirm } from "@/components/ui";
import { Reveal } from "@/components/fx/Reveal";
import { Uncover } from "@/components/fx/Uncover";
import { JourneyStrip } from "@/components/about/JourneyStrip";
import { ExpertCard } from "@/components/about/ExpertCard";
import { Monogram } from "@/components/about/Monogram";

export const metadata: Metadata = {
  title: "About us",
  description: mission.title,
};

/** The kicker, as the section's heading where the copy gives no other. */
function LabelHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="kicker">
      <span className="node" aria-hidden="true" />
      {children}
    </h2>
  );
}

export default function AboutPage() {
  const [khalid, rania, mohamedamin] = leadership.people;

  return (
    <>
      {/* Mission: the thesis, set large over the highland bamboo. */}
      <section
        id="mission"
        data-header-dark
        aria-labelledby="mission-title"
        className="on-night relative isolate flex min-h-[100svh] items-end overflow-hidden"
      >
        <div className="intro-settle absolute inset-0 -z-20">
          <Image
            src={photos.groveSlope.src}
            alt={photos.groveSlope.alt}
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-[50%_40%]"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(10_26_62/0.55)_0%,rgb(10_26_62/0.45)_30%,rgb(6_17_43/0.88)_72%,rgb(6_17_43/0.96)_100%)]"
        />
        <div className="wrap w-full pt-[calc(var(--header-h)+clamp(3rem,8vw,7rem))] pb-[clamp(3rem,7vw,6.5rem)]">
          <Kicker className="intro-fade [--d:0.1s]">{mission.kicker}</Kicker>
          <Reveal
            as="h1"
            id="mission-title"
            immediate
            className="display mt-6 max-w-[24ch] text-[clamp(2.2rem,4.4vw,4.6rem)] leading-[1.06] tracking-[-0.038em]"
          >
            {mission.title}
          </Reveal>
          <div className="mt-[clamp(2.5rem,5vw,4.5rem)] grid gap-6 border-t border-white/20 pt-6 lg:grid-cols-12">
            <p className="t-lede intro-fade text-night-mute [--d:1.4s] lg:col-span-6 lg:col-start-7">{mission.text}</p>
          </div>
        </div>
      </section>

      {/* Vision: the founders and their words. */}
      <section id="vision" aria-labelledby="vision-title" className="wrap band">
        <div className="grid items-center gap-[clamp(2.5rem,5vw,5rem)] lg:grid-cols-12">
          <Uncover className="aspect-[4/3] lg:col-span-7">
            <Pic img={vision.photo} sizes="(min-width: 1024px) 55vw, 100vw" />
          </Uncover>
          <figure className="lg:col-span-5">
            <LabelHeading id="vision-title">{vision.kicker}</LabelHeading>
            <blockquote className="mt-8">
              <p className="display t-statement">
                <span aria-hidden="true" className="-ml-[0.42em] text-sky-deep">
                  “
                </span>
                {vision.quote}
                <span aria-hidden="true" className="text-sky-deep">
                  ”
                </span>
              </p>
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-3 text-mute">
              <span aria-hidden="true" className="h-px w-8 bg-rule" />
              {vision.attribution}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Evolution: long reading, with the title and the factory held beside it. */}
      <section id="evolution" aria-labelledby="evolution-title" className="bg-mist">
        <div className="wrap band grid gap-[clamp(2.5rem,5vw,5rem)] lg:grid-cols-12">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:col-span-5 lg:self-start">
            <LabelHeading id="evolution-title">{evolution.kicker}</LabelHeading>
            <Uncover className="mt-8 aspect-[4/3] lg:aspect-[5/6]">
              <Pic img={photos.factory} sizes="(min-width: 1024px) 38vw, 100vw" className="object-[78%_50%]" />
            </Uncover>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-14">
            <p className="display t-statement text-night">{evolution.opening}</p>
            <Reveal as="p" className="display t-h2 mt-[clamp(2.5rem,5vw,4.5rem)] text-sky-deep">
              {evolution.turn}
            </Reveal>
            <div className="mt-[clamp(2.5rem,5vw,4.5rem)] space-y-6 text-[1.125rem] leading-[1.7]">
              {evolution.body.map((p) => (
                <p key={p} className="prose-line">
                  {p}
                </p>
              ))}
            </div>
            <p className="t-lede prose-line mt-10 border-l-2 border-sky pl-6 font-medium">{evolution.close}</p>
          </div>
        </div>
      </section>

      {/* The team that shaped African Bamboo: the journey strip. */}
      <section id="team" aria-labelledby="team-title" data-header-dark className="on-night band overflow-hidden">
        <div className="wrap">
          <Kicker>{journey.kicker}</Kicker>
          <Reveal id="team-title" className="display t-h2 mt-6 max-w-[16ch]">
            {journey.title}
          </Reveal>
        </div>
        <div className="mt-[clamp(2.5rem,5vw,4.5rem)]">
          <JourneyStrip people={journey.people} label="People who have been part of the journey" />
        </div>
      </section>

      {/* Leadership. */}
      <section aria-labelledby="leadership-title" className="wrap band">
        <div className="grid gap-[clamp(2.5rem,5vw,5rem)] lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Reveal as="h2" id="leadership-title" className="display t-h2 lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              {leadership.title}
            </Reveal>
          </div>
          <div className="lg:col-span-9">
            <div className="grid gap-x-[clamp(1.5rem,3vw,3rem)] gap-y-14 sm:grid-cols-2">
              {[khalid, rania].map((p) => (
                <article key={p.name}>
                  <Uncover className="aspect-[5/6]">
                    {p.photo ? <Pic img={p.photo} sizes="(min-width: 1024px) 34vw, (min-width: 640px) 46vw, 100vw" /> : null}
                  </Uncover>
                  <h3 className="t-h3 mt-6">{p.name}</h3>
                  <p className="mt-1 font-medium text-sky-deep">{p.role}</p>
                  <p className="mt-4 max-w-[54ch] text-mute">{p.bio}</p>
                </article>
              ))}
            </div>
            <article className="mt-14 grid gap-6 border-t border-rule pt-10 sm:grid-cols-[auto_1fr] sm:gap-10">
              <div className="flex flex-col items-start gap-3">
                <Monogram name={mohamedamin.name} className="photo size-[clamp(7.5rem,13vw,11rem)] text-[clamp(2.4rem,4vw,3.6rem)]" />
                <ToConfirm />
              </div>
              <div>
                <h3 className="t-h3">{mohamedamin.name}</h3>
                <p className="mt-1 font-medium text-sky-deep">{mohamedamin.role}</p>
                <p className="mt-4 max-w-[62ch] text-mute">{mohamedamin.bio}</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Key experts in four groups, then the wider team. */}
      <section aria-labelledby="experts-title" className="bg-mist">
        <div className="wrap band">
          <Reveal id="experts-title" className="display t-h2">
            {experts.title}
          </Reveal>
          <div className="mt-[clamp(2.5rem,5vw,4.5rem)] divide-y divide-rule border-y border-rule">
            {experts.groups.map((g) => (
              <div key={g.title} className="grid gap-6 py-10 lg:grid-cols-12 lg:gap-10">
                <h3 className="t-h3 lg:col-span-4">{g.title}</h3>
                <ul className="grid items-start gap-3 sm:grid-cols-2 lg:col-span-8">
                  {g.people.map((p) => (
                    <li key={p.name}>
                      <ExpertCard person={p} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="grid gap-6 py-10 lg:grid-cols-12 lg:gap-10">
              <h3 className="t-h3 lg:col-span-4">{widerTeam.title}</h3>
              <ul className="grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:col-span-8">
                {widerTeam.people.map((p) => (
                  <li key={p.name}>
                    <span className="font-medium">{p.name}</span>
                    <span className="block text-mute">{p.role}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Board of advisors. */}
      <section aria-labelledby="advisors-title" className="wrap band">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Kicker>{advisors.kicker}</Kicker>
            <Reveal id="advisors-title" className="display t-h2 mt-6">
              {advisors.title}
            </Reveal>
          </div>
          <p className="t-lede text-mute lg:col-span-5 lg:col-start-8 lg:self-end">{advisors.text}</p>
        </div>
        <ul className="mt-[clamp(2.5rem,5vw,4.5rem)] grid gap-x-[clamp(2rem,5vw,5rem)] sm:grid-cols-2">
          {advisors.people.map((a) => (
            <li key={a.name} className="grid grid-cols-[auto_1fr] gap-x-6 border-t border-rule py-8">
              <span aria-hidden="true" className="display w-[2.2em] text-[clamp(2.2rem,3.4vw,3.2rem)] leading-none text-sky-deep">
                {a.initials}
              </span>
              <div>
                <h3 className="t-h3">{a.name}</h3>
                <p className="mt-3 max-w-[52ch] text-mute">{a.bio}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand />
    </>
  );
}
