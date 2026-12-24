import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { LeafShadow } from "@/components/LeafShadow";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Carbon buyers, development partners, financiers and collaborators: tell African Bamboo what you are looking for.",
};

export default function ContactPage() {
  return (
    <section className="relative isolate overflow-clip">
      <LeafShadow className="-bottom-20 -left-36 h-[110%]" tilt={-8} strength={0.06} />
      <div className="wrap pt-[clamp(3.5rem,8vw,7rem)] pb-[clamp(4.5rem,10vw,9rem)]">
      <div className="grid gap-x-10 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h1 className="serif t-page max-w-[14ch]">Let’s build a nature-based economy together</h1>
          <p className="t-lede mt-6 max-w-[38ch] text-mute">
            Tell us who you are and what you are looking for. The right person on our team will get back to you.
          </p>

          <h2 className="t-small mt-12 border-b border-line pb-3 text-mute">What happens next</h2>
          <ol className="mt-4 space-y-3">
            <li className="grid grid-cols-[1.5rem_1fr]">
              <span className="note text-leaf">1</span>
              <span>We route your message to the right team.</span>
            </li>
            <li className="grid grid-cols-[1.5rem_1fr]">
              <span className="note text-leaf">2</span>
              <span>
                Someone replies within <span className="pending">response time to confirm</span>.
              </span>
            </li>
            <li className="grid grid-cols-[1.5rem_1fr]">
              <span className="note text-leaf">3</span>
              <span>We set up a call to explore the fit.</span>
            </li>
          </ol>

          <p className="t-small mt-10 text-mute">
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

        <div className="lg:col-span-6 lg:col-start-7 lg:pt-3">
          <ContactForm />
        </div>
      </div>
      </div>
    </section>
  );
}
