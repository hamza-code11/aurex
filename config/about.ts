/* ===================================================
   AUREX — About Page Content
   =================================================== */

export const ABOUT_PAGE = {
  meta: {
    title: "About",
    description:
      "AUREX is a boutique automotive studio built around a single obsession — preserving the finish of every vehicle that rolls through our doors.",
  },

  header: {
    eyebrow: "The Studio",
    title: {
      prefix: "Built for cars",
      accent: "obsessed",
      suffix: " over.",
    },
    lede:
      "AUREX is a boutique automotive studio built around a single obsession — preserving the finish of every vehicle that rolls through our doors.",
  },

  story: {
    eyebrow: "Our story",
    title: "A decade of protecting paint, one panel at a time.",

    paragraphs: [
      "We started AUREX because we were tired of seeing PPF installations rushed — edges lifting, seams visible, film cut around badges instead of wrapped behind them. From the very first car, we decided we would only do it one way: by hand, slowly, properly.",

      "Today, that same obsession runs every install. Every panel is measured twice, every edge heat-sealed, every finish inspected under studio light until it's flawless. From factory-fresh supercars to 15-year-old projects, every car gets the same treatment.",

      "We don't chase volume. We don't stack appointments. We take fewer cars so each one gets the time it deserves — and we stand behind every install with documented warranty and a care guide.",
    ],

    quote:
      "We don't rush a single panel. A car leaves this studio only when the finish is the way we'd want it on our own.",

    quoteAuthor: "Founders, AUREX",

    image: "/about/01.webp",
    imageCaption: "AUREX Studio · Bay 02",
  },

  stats: [
    { label: "Years in the craft", value: "10", suffix: "+" },
    { label: "Cars protected", value: "500", suffix: "+" },
    { label: "Warranty coverage", value: "10", suffix: " yr" },
    { label: "Client rating", value: "4.9", suffix: "/5", decimal: true },
  ],

  /* ============ MISSION & VISION ============ */
  missionVision: {
    eyebrow: "What drives us",
    title: "Mission & vision",

    mission: {
      label: "Our Mission",
      text: "To protect the finish of every vehicle with the same care we'd give our own — one panel at a time, by hand, backed by warranty and documented for life.",
      note: "Every install is a long-term commitment, not a transaction.",
    },

    vision: {
      label: "Our Vision",
      text: "To be the studio car owners recommend to friends — known not for volume, but for the kind of finish that still looks factory-fresh years later.",
      note: "Trusted by enthusiasts who notice every detail.",
    },
  },

  /* ============ WHY CHOOSE ============ */
  whyChoose: {
    eyebrow: "Why AUREX",
    title: "Why choose us",

    intro:
      "We do fewer cars, take longer, and obsess over the details most studios skip. Here's what that looks like in practice.",

    image: "/about/02.webp",
    imageCaption: "AUREX Studio · Hand install",

    items: [
      {
        num: "01",
        title: "Hand-installed, always",
        detail:
          "No plotter shortcuts, no pre-cut kits. Every panel is measured, cut and wrapped by hand — around badges, behind edges, into the corners.",
      },
      {
        num: "02",
        title: "Documented warranty",
        detail:
          "Every install comes with a written warranty, care guide and handover walkthrough. Up to 10 years of manufacturer-backed coverage.",
      },
      {
        num: "03",
        title: "Certified installers",
        detail:
          "Factory-trained technicians with a decade of PPF and ceramic experience. We install the same film we'd put on our own cars.",
      },
      {
        num: "04",
        title: "Fewer cars, more time",
        detail:
          "We cap the calendar so each car gets the days it deserves. No rushed panels, no compromises, no shortcuts to save an hour.",
      },
    ],
  },

  studio: {
    eyebrow: "Visit us",
    title: "Come see the bay.",
    lede:
      "The studio is by appointment — book a consultation and we'll walk you through your car's paint, coverage options and timeline.",
    primary: { label: "Book an appointment", href: "/booking" },
    secondary: { label: "View our work", href: "/gallery" },
  },
} as const;

