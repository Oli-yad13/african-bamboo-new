import type { Metadata } from "next";
import Image from "next/image";
import { Kicker, ToConfirm } from "@/components/ui";
import { Reveal } from "@/components/fx/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { Placeholders } from "@/components/contact/Placeholders";
import { contact } from "@/content/contact";
import { photos } from "@/content/media";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: contact.meta.title,
  description: contact.meta.description,
};

/**
 * One composition: the farmer in the cap stands tall beside the whole
 * conversation (headline, what happens next, the form), and stays in view
 * while the form is filled in. No boxed form beside a picture panel.
 */
export default function ContactPage() {
  const farmer = photos.farmerCap;
  return (
    <>
      <section aria-labelledby="contact-title" className="mist-still">
        <div className="wrap grid gap-y-[clamp(2.5rem,6vw,4rem)] pt-[calc(var(--header-h)+clamp(3rem,8vw,7rem))] pb-[var(--band)] lg:grid-cols-12 lg:gap-x-8">
          <header className="lg:col-span-7 lg:row-start-1">
            <Kicker>{contact.kicker}</Kicker>
            <Reveal as="h1" id="contact-title" immediate className="display t-page mt-6 max-w-[14ch]">
              {contact.title}
            </Reveal>
            <p className="t-lede intro-fade prose-line mt-8 max-w-[40ch] text-mute" style={{ "--d": "0.7s" } as React.CSSProperties}>
              {contact.intro}
            </p>
          </header>

          {/* The page's photograph: tall, and in view all the way down the form. */}
          <figure className="lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
              <div className="photo relative aspect-[4/5] max-h-[78svh] w-full sm:aspect-[3/4] lg:max-h-[calc(100svh-var(--header-h)-3rem)]">
                <div className="intro-settle absolute inset-0">
                  <Image
                    src={farmer.src}
                    alt={farmer.alt}
                    fill
                    preload
                    fetchPriority="high"
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: farmer.pos }}
                  />
                </div>
              </div>
              <figcaption className="t-small mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-mute">
                <span>{site.places.join(" · ")}</span>
                {site.addresses ? <span>{site.addresses}</span> : <ToConfirm>full addresses to confirm</ToConfirm>}
                <span aria-hidden="true">·</span>
                {site.email ? (
                  <a className="link text-sky-deep" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                ) : (
                  <ToConfirm>email to confirm</ToConfirm>
                )}
              </figcaption>
            </div>
          </figure>

          <div className="lg:col-span-7 lg:row-start-2">
            {/* What happens after a message: a real sequence, so the culm nodes. */}
            <ol aria-label={contact.stepsLabel} className="grid sm:grid-cols-3">
              {contact.steps.map((s, i) => (
                <li key={s} className="flex flex-col gap-4 border-t border-night/25 pt-5 pb-6 sm:pr-6">
                  <span className="flex items-center gap-3 text-sky-deep">
                    <span className="node" aria-hidden="true" />
                    <span className="font-mono text-sm">{String(i + 1).padStart(2, "0")}</span>
                  </span>
                  <span className="max-w-[24ch] text-[1.0625rem] leading-snug">
                    <Placeholders text={s} />
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-[clamp(3rem,6vw,5rem)]">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
