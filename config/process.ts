/* ===================================================
   AUREX — Process Section Content
   =================================================== */

export const PROCESS_CONTENT = {
  eyebrow: "Our Process",

  title: {
    prefix: "Four steps.",
    accent: "Zero",
    suffix: "shortcuts.",
  },

  lede:
    "Every AUREX install follows the same four-step process — refined over a decade. No shortcuts, no rushed panels, no assumptions. Just film, ceramic and detail the way it should be done.",

  image: {
    src: "/ppf/01.png",
    alt: "AUREX installer applying paint protection film",
    caption: "AUREX Studio · Bay 02",
  },

  steps: [
    {
      id: 1,
      title: "Consultation",
      detail:
        "We inspect your paint, discuss coverage options and recommend the right film or coating for your car and driving habits.",
      hotspot: { top: "20%", left: "24%", label: "Step 01 · Consultation" },
      icon: "chat",
    },
    {
      id: 2,
      title: "Design & Prep",
      detail:
        "Panel-by-panel pattern planning. Every surface is decontaminated, clayed and polished before any film touches the paint.",
      hotspot: { top: "46%", left: "54%", label: "Step 02 · Design & Prep" },
      icon: "pen",
    },
    {
      id: 3,
      title: "Hand Installation",
      detail:
        "Film is applied by hand with slip solution, squeegeed and heat-sealed. Every edge is wrapped, every corner finished.",
      hotspot: { top: "68%", left: "32%", label: "Step 03 · Hand Installation" },
      icon: "shield",
    },
    {
      id: 4,
      title: "Inspection & Handover",
      detail:
        "Final inspection under studio lighting. Documented warranty, care guide and a walkthrough of your new finish.",
      hotspot: { top: "86%", left: "58%", label: "Step 04 · Inspection" },
      icon: "check",
    },
  ],

  stats: [
    { label: "Avg. Install", value: "3–5 Days" },
    { label: "Warranty", value: "10 Years" },
    { label: "Cars Protected", value: "500+" },
    { label: "Satisfaction", value: "100%" },
  ],

  actions: {
    primary: {
      label: "Book an appointment",
      href: "/contact",
    },
    secondary: {
      label: "Explore all services",
      href: "/services",
    },
  },
} as const;

export type ProcessStep = (typeof PROCESS_CONTENT.steps)[number];
