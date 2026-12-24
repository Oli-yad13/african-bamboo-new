/**
 * Contact us page, verbatim from African Bamboo's mockup ("08-contact-us.html").
 * Bracketed placeholders the team left open ([RESPONSE TIME]) render as
 * "to confirm", never as a value.
 */

export const contact = {
  meta: {
    title: "Contact us",
    description:
      "Tell us who you are and what you are looking for. The right person on our team will get back to you.",
  },

  kicker: "Contact us",
  title: "Let's build a nature-based economy together.",
  intro:
    "Tell us who you are and what you are looking for. The right person on our team will get back to you.",

  /** What happens after a message: a real sequence. `[RESPONSE TIME]` is
   *  still open and renders as "to confirm" (see components/contact/Placeholders). */
  stepsLabel: "What happens next",
  steps: [
    "We route your message to the right team.",
    "Someone replies within [RESPONSE TIME].",
    "We set up a call to explore the fit.",
  ],

  roleLegend: "I am a...",
  /** Each role and the extra field it reveals, as in the mockup's form logic. */
  roles: [
    { label: "Carbon buyer", extra: "Volume and vintage of credits you are looking for" },
    { label: "Development partner", extra: "Program, region or theme of interest" },
    { label: "Financier", extra: "Type and size of investment you are considering" },
  ],

  fields: {
    name: "Full name",
    organization: "Organization",
    email: "Work email",
    message: "How can we work together?",
  },
  submit: "Send message",
};
