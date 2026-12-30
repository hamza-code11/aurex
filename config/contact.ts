/* ===================================================
   AUREX — Contact Page Content
   =================================================== */

export const CONTACT_PAGE = {
  meta: {
    title: "Contact",
    description:
      "Reach the AUREX studio — call, email, message us on WhatsApp, or send a note. We usually reply within an hour during studio hours.",
  },

  header: {
    eyebrow: "Get in touch",
    title: {
      prefix: "Reach the",
      accent: "studio",
      suffix: ".",
    },
    lede:
      "Call, email or message us directly. Whether you want a quote, a consultation or just a chat about your car — we usually reply within an hour during studio hours.",
  },

  /* Left column — contact info */
  info: {
    eyebrow: "Direct lines",
    title: "Prefer to talk?",

    items: [
      {
        key: "phone",
        label: "Call or WhatsApp",
        note: "Fastest way to reach us during studio hours.",
      },
      {
        key: "email",
        label: "Email",
        note: "Send photos, quotes or detailed questions.",
      },
      {
        key: "shop",
        label: "Address",
        note: "By appointment — book before visiting.",
        directions: true,
      },
    ],

    hoursLabel: "Studio hours",
    socialsLabel: "Follow AUREX",
  },

  /* Right column — form card */
  form: {
    label: "Send a message",
    ticketNo: "MSG · 001",

    fields: {
      name: "Full name",
      email: "Email address",
      subject: "Subject",
      message: "Message",
    },

    placeholders: {
      name: "Omar Al-Farsi",
      email: "you@email.com",
      subject: "PPF quote for Porsche 911",
      message:
        "Tell us about your car, what service you're considering, and any questions…",
    },

    subjects: [
      "General enquiry",
      "PPF quote",
      "Ceramic coating quote",
      "Paint correction",
      "Interior detailing",
      "Window tinting",
      "Warranty / aftercare",
      "Other",
    ],

    submit: {
      label: "Send message",
      note: "We reply within 3 working hours during studio hours. No spam, ever.",
    },
  },

  /* Mini FAQ */
    /* Mini FAQ */
  faq: {
    eyebrow: "Quick answers",
    title: "Before you ask",

    items: [
      {
        q: "How long does a full PPF install take?",
        a: "A full-front install typically takes 2–3 days, a full-body install 3–5 days. Ceramic coating adds 1–2 days. We confirm the exact timeline after inspecting your car's paint and panel count.",
      },
      {
        q: "Do you require a deposit to book?",
        a: "No deposit is required to submit a booking request. We confirm pricing and terms before the day of your appointment — nothing to pay until we've agreed on the scope.",
      },
      {
        q: "Can I visit the studio?",
        a: "Yes — by appointment. Book a consultation and we'll walk you through your car's paint, coverage options, and hand you a quote on the spot.",
      },
      {
        q: "Which PPF brands do you install?",
        a: "We install premium self-healing films from certified manufacturers — each backed by up to 10 years of warranty. The exact film depends on your car and how you drive it; we'll recommend the right one during consultation.",
      },
      {
        q: "Is PPF safe on a brand-new car?",
        a: "Yes — ideally, PPF goes on a factory-fresh paint before any chips or swirls appear. We'll do a light prep (decontamination + single-stage polish) before applying film, so the finish underneath is perfect.",
      },
      {
        q: "How do I care for PPF or ceramic after install?",
        a: "Simple: hand-wash every 2–3 weeks with pH-neutral shampoo, avoid automatic brushes, and use film-safe sealant. Every install comes with a written care guide — and we're happy to answer questions anytime.",
      },
    ],
  },
} as const;
