import type { Metadata } from "next";
import Image from "next/image";
import { PageIntro } from "@/components/PageIntro";
import { LeafShadow } from "@/components/LeafShadow";
import { Photo } from "@/components/Photo";
import { Print } from "@/components/Print";
import { Chapter } from "@/components/Chapter";
import { StoryThread } from "@/components/StoryThread";
import { ScrubText } from "@/components/fx/ScrubText";
import { advisors, photos, site, SKETCH_H, SKETCH_W, sketches, supportTeam, team } from "@/content/site";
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

/* The story told as chapters: each paragraph of the brief, opened by its own first sentence. */
const chapters = [
  { word: "Where it starts", print: null },
  { word: "The engine", print: { photo: photos.boards, sketch: sketches.press } },
  { word: "The land", print: { photo: photos.sidama, sketch: sketches.kiln } },
  { word: "The people", print: { photo: photos.farmers, sketch: sketches.cooperative } },
  { word: "What comes next", print: { photo: photos.meeting, sketch: undefined } },
];

const lead = (t: string) => {
  const i = t.search(/(?<=\.)\s/);
  return i < 0 ? [t, ""] : [t.slice(0, i), t.slice(i + 1)];
};

export default function AboutPage() {
  return (
    <>
      <PageIntro title="Restored landscapes that pay for themselves" lede={site.mission} />

      <div className="px-[clamp(0.75rem,1.5vw,1.5rem)]">
        <Photo photo={photos.harvest} priority sizes="100vw" frame aspect="aspect-[4/3] sm:aspect-[21/9]" position="40% 40%" />
      </div>

      <StoryThread>
        <h2 id="story" className="sr-only">
          Our story
        </h2>

        {/* 1. The resource and the gaps: the whole opening paragraph, read as one statement. */}
        <section aria-label="Where it starts" className="band relative isolate overflow-clip">
          <LeafShadow variant="contour" className="-top-10 -right-40 h-[110%]" flip tilt={10} strength={0.05} />
          <div className="wrap">
            <Chapter n={1}>{chapters[0].word}</Chapter>
            <ScrubText className="serif t-statement mt-5 max-w-[38ch]" text={story[0]} />
          </div>
        </section>

        {/* 2–5. One chapter per paragraph, each beside a print from the field. */}
        {story.slice(1).map((para, k) => {
          const i = k + 1;
          const c = chapters[i];
          const [first, rest] = lead(para);
          const flip = i % 2 === 0;
          return (
            <section key={c.word} aria-label={c.word} className="pb-[clamp(3.5rem,7vw,6.5rem)]">
              <div className="wrap grid items-center gap-x-10 gap-y-10 lg:grid-cols-12">
                <div className={`lg:col-span-6 ${flip ? "lg:order-2 lg:col-start-7" : ""}`}>
                  <Chapter n={i + 1}>{c.word}</Chapter>
                  <p className="serif mt-4 text-[clamp(1.45rem,2.2vw,2rem)] leading-[1.22] tracking-[-0.01em]">{first}</p>
                  {rest && <p className="prose-line mt-5 text-mute">{rest}</p>}
                </div>
                {c.print && (
                  <Print
                    photo={c.print.photo}
                    sketch={c.print.sketch}
                    aspect="aspect-[4/3]"
                    className={`lg:col-span-5 ${flip ? "lg:order-1" : "lg:col-start-8"}`}
                  />
                )}
              </div>
            </section>
          );
        })}

        <section aria-labelledby="team">
          <div className="wrap band">
            <div className="grid gap-x-10 gap-y-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-4">
                <Chapter n={6}>The team</Chapter>
                <h2 id="team" className="serif t-h2 mt-4">
                  Our team
                </h2>
              </div>
              <p className="max-w-[60ch] text-mute lg:col-span-8">
                Our strength lies in our ecosystem; uniting our core staff with lead smallholder farmers, MSMEs, and
                key stakeholders across Ethiopia, Kenya, Rwanda, and Ghana. Together, we bring deep expertise in
                technology, project development, and finance to execute projects from design to delivery.
              </p>
            </div>

            <div className="mt-[clamp(2.5rem,5vw,4rem)] grid gap-x-10 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
              {groupBy(team, (t) => t.dept).map(([dept, people]) => (
                <div key={dept}>
                  <h3 className="t-small border-b border-line pb-3 text-mute">{dept}</h3>
                  <ul>
                    {people.map((p) => (
                      <li key={p.name} className="border-b border-line">
                        {p.bio ? (
                          <details className="group">
                            <summary className="flex min-h-14 cursor-pointer list-none items-baseline justify-between gap-4 py-3 [&::-webkit-details-marker]:hidden">
                              <span>
                                <span className="block font-medium">{p.name}</span>
                                <span className="t-small block text-mute">{p.role}</span>
                              </span>
                              <span aria-hidden="true" className="t-small text-leaf group-open:hidden">
                                Bio
                              </span>
                              <span aria-hidden="true" className="t-small hidden text-leaf group-open:inline">
                                Close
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

              <div>
                <h3 className="t-small border-b border-line pb-3 text-mute">Support team</h3>
                <ul className="mt-3 space-y-1.5">
                  {supportTeam.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="advisors" className="relative isolate overflow-clip bg-mist">
          <LeafShadow className="-bottom-24 -left-32 h-[120%]" tilt={-8} strength={0.08} />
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
                  className="grid gap-x-8 gap-y-1 border-t border-ink/15 py-6 last:border-b sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
                >
                  <dt>
                    <span className="t-h3 block">{a.name}</span>
                    <span className="note mt-1 block text-leaf">{a.tag}</span>
                  </dt>
                  <dd className="text-mute sm:pt-1">{a.bio}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section aria-labelledby="exchange">
          <div className="wrap band grid gap-x-10 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Chapter n={8}>The exchange</Chapter>
              <h2 id="exchange" className="serif t-h2 mt-4 max-w-[18ch]">
                North to South knowledge and experience exchange
              </h2>
              <Image
                src={sketches.exchange.src}
                alt={sketches.exchange.alt}
                width={SKETCH_W}
                height={SKETCH_H}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="mt-8 h-auto w-full mix-blend-multiply"
              />
            </div>
            <div className="lg:col-span-6 lg:pt-2">
              {exchange.map((para) => (
                <p key={para.slice(0, 24)} className="prose-line mt-5 text-mute first:mt-0">
                  {para}
                </p>
              ))}
              <ol className="mt-10">
                {exchangeTimeline.map((e) => (
                  <li key={e.what} className="grid grid-cols-[5rem_1fr] gap-x-4 border-t border-line py-3 last:border-b">
                    <span className="note text-leaf">{e.when}</span>
                    <span className="t-small">{e.what}</span>
                  </li>
                ))}
              </ol>
              <p className="t-small mt-6 text-mute">
                Names, years and pictures of the past interns, with a short quote from each, will be added once
                supplied.
              </p>
            </div>
          </div>
        </section>
      </StoryThread>
    </>
  );
}
