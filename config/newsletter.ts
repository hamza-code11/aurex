/* ===================================================
   AUREX — Newsletter Section Content
   =================================================== */

export const NEWSLETTER_CONTENT = {
  eyebrow: "The AUREX Dispatch",

  title: {
    prefix: "Stay ahead of the",
    accent: "curve",
    suffix: ".",
  },

  lede:
    "A short, occasional email for car people — new installs, film releases, care tips and studio-only offers. No spam, ever.",

  benefits: [
    {
      num: "01",
      title: "New installs first",
      detail: "See our latest PPF, ceramic and correction work before it hits the gallery.",
    },
    {
      num: "02",
      title: "Care guides",
      detail: "Short, practical notes on keeping film, ceramic and paint looking new.",
    },
    {
      num: "03",
      title: "Studio-only offers",
      detail: "Occasional early access to seasonal packages and limited slots.",
    },
  ],

  /* Right side — the "dispatch card" */
  card: {
    label: "Newsletter",
    volume: "Vol. 01",
    issue: "Issue 2025",

    heading: "Get on the list.",
    sub: "One email a month. Unsubscribe anytime.",

    /* Form */
    inputPlaceholder: "your@email.com",
    buttonLabel: "Subscribe",

    /* Below the form */
    microcopy:
      "By subscribing you agree to our privacy policy. We never share your email.",

    /* Success state */
    successTitle: "You're on the list.",
    successMessage: "Check your inbox to confirm your subscription.",
  },

  /* Footer strip inside card */
  footer: {
    left: "No spam. No daily emails.",
    right: "Since 2015",
  },
} as const;

export type NewsletterBenefit = (typeof NEWSLETTER_CONTENT.benefits)[number];
