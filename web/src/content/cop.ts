/**
 * COP32 page, verbatim from African Bamboo's mockup ("07-cop32.html").
 * `null` marks what the team left open ([AMOUNT], [Amounts to confirm]):
 * it renders as "to confirm", never as a value.
 */

export const cop = {
  meta: {
    title: "COP32",
    description:
      "Help us build the Bamboo Cloud Pavilion: a pavilion made from Ethiopian highland bamboo, bringing African climate solutions together under one canopy at COP32.",
  },

  hero: {
    kicker: "COP32 · Addis Ababa · November 2027",
    title: "Help us build the Bamboo Cloud Pavilion.",
    intro:
      "A pavilion made from Ethiopian highland bamboo, bringing African climate solutions together under one canopy at COP32.",
  },

  pavilion: {
    kicker: "The pavilion",
    title: "From a farmer's hillside to the world's climate stage.",
    text: "Every beam starts as bamboo grown by smallholder farmers on restored highland slopes. At COP32, the pavilion becomes a meeting place where the people doing the work share what it takes to restore land and build green value chains.",
    facts: [
      { value: "8 to 19 Nov", label: "COP32, 2027" },
      { value: "Addis Ababa", label: "Ethiopia hosts" },
      { value: "100%", label: "native highland bamboo" },
    ],
  },

  sponsor: {
    kicker: "Why sponsor",
    title: "Put your name on African climate action.",
    reasons: [
      {
        tag: "Visibility",
        title: "Be seen at COP32",
        text: "Your brand on the pavilion and its program, in front of leaders, investors and media.",
      },
      {
        tag: "Impact",
        title: "Back real impact",
        text: "Your support reaches the smallholder farmers and enterprises behind every beam.",
      },
      {
        tag: "Legacy",
        title: "A lasting legacy",
        text: "After COP32 the pavilion moves to a permanent site, with sponsors recognized there too.",
      },
    ],
  },

  pledge: {
    kicker: "Sponsor the pavilion",
    title: "Make a pledge.",
    text: "Pledges fund the pavilion: design development and engineering, engineered bamboo and fabrication, logistics and installation, the program, and documentation and legacy.",
    /** "[Amounts to confirm]" in the mockup. */
    amountsNote: "Amounts to confirm",
    levelsLegend: "Choose a pledge level",
    /** Amounts are "[AMOUNT]" in the mockup: still to confirm. */
    levels: [
      { label: "Supporter", amount: null as string | null },
      { label: "Partner", amount: null as string | null },
      { label: "Champion", amount: null as string | null },
    ],
    /** The mockup preselects Partner. */
    defaultLevel: 1,
    fields: {
      name: "Full name",
      organization: "Organization",
      email: "Email",
    },
    yourPledge: "Your pledge:",
    submit: "Send my pledge",
  },
};
