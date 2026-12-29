/* ===================================================
   AUREX — Testimonials Section Content
   =================================================== */

export const TESTIMONIALS_CONTENT = {
  eyebrow: "Client Ledger",

  title: {
    prefix: "Words from",
    accent: "the bay",
    suffix: ".",
  },

  lede:
    "Every car that leaves this studio earns a verdict. Here's what our clients wrote — unedited, verified, and on record.",

  entries: [
    {
      id: "01",
      year: "2025",
      quote:
        "I've had PPF installed on three cars before this. AUREX is the first studio that made me feel like the car actually mattered — every edge wrapped, every panel measured, zero rush. Six months in, the paint still looks factory-fresh.",
      name: "Omar Al-Farsi",
      initials: "OA",
      car: "Porsche 911 Turbo S",
      service: "Full front PPF + Ceramic",
      rating: 5,
      verified: true,
      date: "March 2025",
    },
    {
      id: "02",
      year: "2025",
      quote:
        "Booked a full-body film install. Communication was constant — daily photo updates, no surprises on the invoice. The finish is genuinely invisible.",
      name: "Daniel Reyes",
      initials: "DR",
      car: "BMW M4 Competition",
      service: "Full body PPF",
      rating: 5,
      verified: true,
      date: "Feb 2025",
    },
    {
      id: "03",
      year: "2025",
      quote:
        "The ceramic coating made washing my car a five-minute job. Water just rolls off. Two years later and the gloss is still insane.",
      name: "Sara Khan",
      initials: "SK",
      car: "Audi RS6 Avant",
      service: "Ceramic coating",
      rating: 5,
      verified: true,
      date: "Jan 2025",
    },
    {
      id: "04",
      year: "2024",
      quote:
        "Paint correction on a 15-year-old car. They removed swirls I thought were permanent. It looks better than the day I bought it.",
      name: "Michael Chen",
      initials: "MC",
      car: "Honda S2000",
      service: "2-stage correction",
      rating: 5,
      verified: true,
      date: "Dec 2024",
    },
  ],

  stats: [
    { label: "Average rating", value: "4.9", suffix: "/5", decimal: true },
    { label: "Verified reviews", value: "180", suffix: "+", decimal: false },
    { label: "Would recommend", value: "98", suffix: "%", decimal: false },
  ],
} as const;

export type TestimonialEntry = (typeof TESTIMONIALS_CONTENT.entries)[number];
