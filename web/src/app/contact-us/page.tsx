import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { LeafShadow } from "@/components/LeafShadow";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Carbon buyers, development partners, financiers and collaborators: tell African Bamboo what you are looking for.",
};

const steps = [
  <>We route your message to the right team.</>,
  <>
    Someone replies within <span className="pending">response time to confirm</span>.
  </>,
  <>We set up a call to explore the fit.</>,
];

export default function ContactPage() {
  return (
    <section className="wash relative isolate overflow-clip">
      <LeafShadow variant="contour" className="-bottom-[30%] -left-[22%] h-[115%]" tilt={-6} strength={0.035} seed={0} />
      <div className="wrap pt-[clamp(3.5rem,8vw,7rem)] pb-[clamp(3.5rem,8vw,7rem)]">
        <div className="grid gap-x-10 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h1 className="serif t-page max-w-[13ch]">Let’s build a nature-based economy together</h1>
            <p className="t-lede mt-7 max-w-[38ch] text-mute">
              Tell us who you are and what you are looking for. The right person on our team will get back to you.
            </p>

            <h2 className="t-h3 mt-[clamp(2.5rem,5vw,4rem)]">What happens next</h2>
            <ol className="mt-4 max-w-[30rem] border-t border-rule">
              {steps.map((step, i) => (
                <li key={i} className="grid grid-cols-[2.25rem_1fr] items-baseline border-b border-rule py-4">
                  <span className="note text-[1.25rem]">{i + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <p className="t-small mt-8 text-mute">
              {site.places}.<br />
              {site.email ? (
                <a href={`mailto:${site.email}`} className="link text-ink">
                  {site.email}
                </a>
              ) : (
                <span className="pending mt-2 inline-block">contact email to confirm</span>
              )}
            </p>
          </div>

          <div className="card p-[clamp(1.25rem,3vw,2.75rem)] shadow-[0_30px_60px_-40px_rgb(10_26_62/0.35)] lg:col-span-7 lg:col-start-6 xl:col-span-6 xl:col-start-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
