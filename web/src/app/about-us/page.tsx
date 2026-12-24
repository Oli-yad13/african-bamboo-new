import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { LeafShadow } from "@/components/LeafShadow";
import { Photo } from "@/components/Photo";
import { Chapter } from "@/components/Chapter";
import { StoryThread } from "@/components/StoryThread";
import { ScrubText } from "@/components/fx/ScrubText";
import { Panel } from "@/components/Panel";
import { Ink } from "@/components/pages/Ink";
import { PhotoBand } from "@/components/pages/PhotoBand";
import { DotGrid } from "@/components/pages/Graphics";
import { advisors, impact, photos, site, supportTeam, team } from "@/content/site";
import { groupBy } from "@/content/format";

export const metadata: Metadata = {
  title: "About us",
  description: site.mission,
};

/* Our story, as supplied in the brief (17 Dec 2026). */
const story = [
  "The Afromontane Arc spans four countries: Ethiopia, Rwanda, Tanzania and Kenya. It is one of the world’s most underleveraged natural resources, with significant ecological and livelihood benefits. Ethiopia holds 67% of it, a vast highland bamboo resource that generated almost no economic return for the communities living alongside it. The problem was never the resource. It was the structural gaps: no technology, no landscape management systems and no community infrastructure to operate it at scale.",
  "We developed the IP and manufacturing processes to produce high-performance structural materials from highland bamboo. Our products outperform tropical hardwood on strength, pass European certification standards and use 50% less energy than conventional alternatives. This commercial capability is our economic engine: it creates market pull for the resource and makes the restoration and livelihood work self-financing over time, not permanently grant-dependent.",
  "We actively restore the Eastern Afromontane biodiversity hotspot through agroforestry, integrating native bamboo and indigenous tree species into crop and livestock systems. This rebuilds soil health, improves watershed management and slows degradation in the highland regions. Bamboo management also generates significant forest residue, which we convert into biochar-based biofertilizer rather than burning or discarding it. What starts as a waste management problem becomes a soil health solution, a food security intervention and an additional income stream within the network.",
  "Today, 70 cooperatives across Oromia and Sidama bring together approximately 8,000 smallholder farmers, 50% of them women. 400 MSMEs, led by women and youth, are embedded at every node of the value chain, and over 4,500 jobs have been created to date, with 50% female representation.",
  "The model is ready to scale further within Ethiopia and to move to a regional level across the Afromontane Arc. The work ahead is more hectares under active stewardship, deeper community ownership, and the right long-term partners to move at the speed the resource demands.",
];

const exchange = [
  "From our earliest days, African Bamboo has opened its work in Ethiopia to students and young professionals from universities in the Global North. Through this exchange, they joined our team on the ground and worked alongside Ethiopian colleagues, smallholder farmers and local enterprises, while we gained research capacity and fresh perspectives.",
  "The exchange shaped our technology from the start. When our pilot plant opened in Addis Ababa in 2013, a master’s student from the University of Hamburg studied the basic properties of Ethiopian highland bamboo and how to prepare it as a raw material. That research grew into a doctoral thesis at the University of Hamburg (2020) on industrialized bamboo in East Africa and the production process for our scrimber composite. A researcher from the University of British Columbia worked with us as an associate engineer on manufacturing, and Hochschule Rosenheim prepared market research on outdoor decking and wall cladding for us.",
];

const exchangeTimeline = [
  { when: "2013", what: "Pilot plant opens in Addis Ababa; University of Hamburg research on highland bamboo begins" },
  { when: "2020", what: "Doctoral thesis, University of Hamburg: industrialized bamboo in East Africa and the scrimber process" },
  { when: "Later", what: "University of British Columbia: associate engineering on manufacturing" },
  { when: "Later", what: "Hochschule Rosenheim: market research on outdoor decking and wall cladding" },
];

/* The people, from the story's fourth paragraph. Each grid is drawn from
   its own figure; the inked dots are the women's share where one is given. */
const people = [
  { value: impact.cooperatives, label: "cooperatives across Oromia and Sidama", dots: 70, filled: 70, key: "One dot, one cooperative" },
  { value: `About ${impact.farmers}`, label: "smallholder farmers, 50% of them women", dots: 80, filled: 40, key: "One dot, 100 farmers; inked, women" },
  { value: impact.msmes, label: "MSMEs led by women and youth", dots: 40, filled: 40, key: "One dot, 10 enterprises" },
  { value: `Over ${impact.jobs}`, label: "jobs created, 50% female representation", dots: 45, filled: 23, key: "One dot, 100 jobs; inked, women" },
];

const lead = (t: string) => {
  const i = t.search(/(?<=\.)\s/);
  return i < 0 ? [t, ""] : [t.slice(0, i), t.slice(i + 1)];
};

const [engineLead, engineRest] = lead(story[1]);
const [landLead, landRest] = lead(story[2]);
const [nextLead, nextRest] = lead(story[4]);

export default function AboutPage() {
  return (
    <>
      <PageIntro title="Restored landscapes that pay for themselves" lede={site.mission} />

      <div className="px-[clamp(0.75rem,1.5vw,1.5rem)]">
        <Photo photo={photos.harvest} priority sizes="100vw" frame aspect="aspect-[4/3] sm:aspect-[21/9]" position="40% 40%" />
      </div>

      <h2 id="story" className="sr-only">
        Our story
      </h2>

      <StoryThread>
        {/* 1. The resource and the gaps: the whole opening paragraph, read as one statement. */}
        <section aria-label="Where it starts" className="band relative isolate overflow-clip">
          <LeafShadow variant="contour" className="-top-10 -right-40 h-[110%]" flip tilt={10} strength={0.05} />
          <div className="wrap">
            <Chapter n={1}>Where it starts</Chapter>
            <ScrubText className="serif t-statement mt-5 max-w-[38ch]" text={story[0]} />
          </div>
        </section>

        {/* 2. The engine: the manufacturing that pays for the restoration. */}
        <section aria-label="The engine" className="pb-[clamp(3.5rem,7vw,6rem)]">
          <div className="wrap grid items-center gap-x-10 gap-y-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Chapter n={2}>The engine</Chapter>
              <p className="serif mt-4 text-[clamp(1.6rem,2.4vw,2.2rem)] leading-[1.18] tracking-[-0.02em]">{engineLead}</p>
              <p className="prose-line mt-5 text-mute">{engineRest}</p>
            </div>
            <Ink name="press" sizes="(min-width: 1024px) 56vw, 100vw" className="lg:col-span-7" />
          </div>
        </section>
      </StoryThread>

      {/* 3. The land, seen whole. */}
      <PhotoBand
        photo={photos.sidama}
        position="50% 55%"
        aria-label="The land"
        aside={<p className="prose-line text-paper/85">{landRest}</p>}
      >
        <Chapter n={3} anchor={false}>
          The land
        </Chapter>
        <p className="serif t-statement mt-4 max-w-[24ch]">{landLead}</p>
      </PhotoBand>

      <StoryThread>
        {/* 4. The people: who the network is, counted. */}
        <section aria-label="The people" className="band">
          <div className="wrap">
            <div className="grid items-center gap-x-10 gap-y-8 lg:grid-cols-12">
              <Ink name="cooperative" sizes="(min-width: 1024px) 50vw, 100vw" className="lg:order-2 lg:col-span-6 lg:col-start-7" />
              <div className="lg:order-1 lg:col-span-5">
                <Chapter n={4}>The people</Chapter>
                <p className="serif mt-4 text-[clamp(1.6rem,2.4vw,2.2rem)] leading-[1.18] tracking-[-0.02em]">{story[3]}</p>
              </div>
            </div>
            <dl className="mt-[clamp(2rem,4vw,3rem)] grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {people.map((f) => (
                <div key={f.label} className="card flex flex-col p-5">
                  <dt className="t-small text-mute">{f.label}</dt>
                  <dd className="serif mt-2 text-[clamp(2rem,3vw,2.75rem)] leading-none tracking-[-0.03em] tabular-nums">{f.value}</dd>
                  <dd className="mt-auto pt-6 text-ink">
                    <DotGrid count={f.dots} filled={f.filled} cols={20} className="max-w-none" />
                    <span className="t-small mt-2 block text-mute">{f.key}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 5. What comes next. */}
        <section aria-label="What comes next" className="wash-low mx-[clamp(0.75rem,1.5vw,1.5rem)] overflow-hidden rounded-[clamp(1.25rem,2.5vw,2.25rem)]">
          <div className="wrap grid items-end gap-x-10 gap-y-8 py-[clamp(3rem,6vw,5.5rem)] lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Chapter n={5}>What comes next</Chapter>
              <p className="serif t-statement mt-4 max-w-[26ch]">{nextLead}</p>
              <p className="prose-line mt-5 text-mute">{nextRest}</p>
              <p className="mt-8">
                <Link href="/contact-us" className="pill">
                  Contact us
                </Link>
              </p>
            </div>
            <Photo
              photo={photos.meeting}
              sizes="(min-width: 1024px) 22vw, 60vw"
              aspect="aspect-[4/5]"
              position="50% 30%"
              className="max-w-[20rem] lg:col-span-3 lg:col-start-10 lg:max-w-none"
            />
          </div>
        </section>

        {/* 6. The team. */}
        <section aria-labelledby="team" className="band">
          <div className="wrap">
            <div className="grid gap-x-10 gap-y-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-5">
                <Chapter n={6}>The team</Chapter>
                <h2 id="team" className="serif t-h2 mt-4">
                  Our team
                </h2>
              </div>
              <p className="max-w-[60ch] text-mute lg:col-span-7">
                Our strength lies in our ecosystem; uniting our core staff with lead smallholder farmers, MSMEs, and
                key stakeholders across Ethiopia, Kenya, Rwanda, and Ghana. Together, we bring deep expertise in
                technology, project development, and finance to execute projects from design to delivery.
              </p>
            </div>

            <div className="mt-[clamp(2rem,4vw,3rem)] gap-3 md:columns-2 xl:columns-3 [&>*]:mb-3 [&>*]:break-inside-avoid">
              {groupBy(team, (t) => t.dept).map(([dept, members]) => (
                <div key={dept} className="card px-5 pt-4 pb-2">
                  <h3 className="t-small pb-2 text-mute">{dept}</h3>
                  <ul>
                    {members.map((p) => (
                      <li key={p.name} className="border-t border-rule">
                        {p.bio ? (
                          <details className="group">
                            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 [&::-webkit-details-marker]:hidden">
                              <span>
                                <span className="block font-medium">{p.name}</span>
                                <span className="t-small block text-mute">{p.role}</span>
                              </span>
                              <span
                                aria-hidden="true"
                                className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-rule transition-transform duration-200 group-open:rotate-45"
                              >
                                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-none stroke-current stroke-[1.5]">
                                  <path d="M8 3v10M3 8h10" strokeLinecap="round" />
                                </svg>
                              </span>
                            </summary>
                            <p className="t-small pb-5 text-mute">{p.bio}</p>
                          </details>
                        ) : (
                          <div className="py-3">
                            <span className="block font-medium">{p.name}</span>
                            <span className="t-small block text-mute">{p.role}</span>
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <div className="card bg-cloud px-5 pt-4 pb-4">
                <h3 className="t-small pb-2 text-mute">Support team</h3>
                <ul className="border-t border-rule pt-3">
                  {supportTeam.map((name) => (
                    <li key={name} className="py-1">
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Advisors. */}
        <Panel aria-labelledby="advisors">
          <div className="wrap band grid gap-x-10 gap-y-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Chapter n={7}>Advisors</Chapter>
              <h2 id="advisors" className="serif t-h2 mt-4">
                Our advisors
              </h2>
            </div>
            <dl className="lg:col-span-8">
              {advisors.map((a) => (
                <div
                  key={a.name}
                  className="grid gap-x-8 gap-y-1 border-t border-paper/20 py-6 last:border-b sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
                >
                  <dt>
                    <span className="t-h3 block">{a.name}</span>
                    <span className="note mt-1 block text-sky">{a.tag}</span>
                  </dt>
                  <dd className="text-mute sm:pt-1">{a.bio}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Panel>

        {/* 8. The exchange. */}
        <section aria-labelledby="exchange" className="band">
          <div className="wrap">
            <div className="grid items-center gap-x-10 gap-y-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Chapter n={8}>The exchange</Chapter>
                <h2 id="exchange" className="serif t-h2 mt-4 max-w-[18ch]">
                  North to South knowledge and experience exchange
                </h2>
                {exchange.map((para) => (
                  <p key={para.slice(0, 24)} className="prose-line mt-5 text-mute">
                    {para}
                  </p>
                ))}
              </div>
              <Ink name="exchange" sizes="(min-width: 1024px) 56vw, 100vw" className="lg:col-span-7" />
            </div>

            {/* The years, along one ruled line. */}
            <ol className="relative mt-[clamp(2.5rem,5vw,4rem)] grid gap-x-8 gap-y-6 border-t border-ink/20 pt-6 sm:grid-cols-2 lg:grid-cols-4">
              {exchangeTimeline.map((e) => (
                <li key={e.what} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -top-[1.85rem] left-0 hidden h-2.5 w-2.5 rounded-full border border-ink bg-paper sm:block"
                  />
                  <span className="serif block text-[clamp(1.6rem,2.2vw,2rem)] leading-none tracking-[-0.02em]">{e.when}</span>
                  <span className="t-small mt-3 block text-mute">{e.what}</span>
                </li>
              ))}
            </ol>
            <p className="t-small mt-8 text-mute">
              Names, years and pictures of the past interns, with a short quote from each, will be added once supplied.
            </p>
          </div>
        </section>
      </StoryThread>
    </>
  );
}
