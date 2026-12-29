/* ===================================================
   AUREX — Services Page Content
   =================================================== */

export const SERVICES_PAGE = {
  meta: {
    title: "Services",
    description:
      "Paint Protection Film, ceramic coating, paint correction, interior detailing, window tinting and maintenance washes — engineered by AUREX.",
  },

  header: {
    eyebrow: "What we do",
    title: {
      prefix: "Six services.",
      accent: "One",
      suffix: "obsession.",
    },
    lede:
      "From factory-fresh supercars to daily drivers, every AUREX service is delivered by hand, documented, and backed by warranty. Hover any service to see the details.",
  },

  services: [
    {
      id: "ppf",
      num: "01",
      title: "Paint Protection Film",
      tag: "PPF",
      short:
        "Self-healing polyurethane film — invisible armour against stone chips, scratches and UV.",
      detail:
        "Our Signature PPF is a multi-layer polyurethane film engineered for modern automotive paint. It goes on optically invisible, absorbs impact, and heals itself with heat. Available as full-front, track-pack or full-body installs.",
      price: "From $2,400",
      duration: "3–5 days",
      features: [
        "8.0 mil thickness",
        "10-year warranty",
        "Self-healing topcoat",
        "UV & oxidation shield",
        "Concourse-grade gloss",
        "Hydrophobic surface",
      ],
      image: "/services/01.webp",
      href: "/booking",
    },
    {
      id: "ceramic",
      num: "02",
      title: "Ceramic Coating",
      tag: "Ceramic",
      short:
        "Deep gloss, hydrophobic finish that chemically bonds to paint — easier washes, lasting shine.",
      detail:
        "A 9H ceramic layer that bonds to your clear coat at a molecular level. Water beads, dirt slides off, and the gloss stays for years. Ideal as a top layer over PPF or standalone on factory paint.",
      price: "From $900",
      duration: "1–2 days",
      features: [
        "9H hardness",
        "Hydrophobic",
        "5-year durability",
        "UV resistant",
        "Deep gloss enhancement",
        "Easier washes",
      ],
      image: "/services/02.webp",
      href: "/booking",
    },
    {
      id: "correction",
      num: "03",
      title: "Paint Correction",
      tag: "Correction",
      short:
        "Multi-stage machine polishing that removes swirls, oxidation and light scratches.",
      detail:
        "Before any film or coating goes on, the paint must be perfect. Our correction service uses machine polishers, measured clear-coat removal and lighting inspection to restore depth and clarity — from a single-stage gloss enhancement to a full three-stage concourse finish.",
      price: "From $500",
      duration: "1–2 days",
      features: [
        "1–3 stages",
        "Swirl-free finish",
        "Gloss enhancement",
        "Measured clear-coat safe",
        "Under studio lighting",
        "Before / after photos",
      ],
      image: "/services/03.webp",
      href: "/booking",
    },
    {
      id: "interior",
      num: "04",
      title: "Interior Detailing",
      tag: "Interior",
      short:
        "Leather care, fabric extraction and panel-safe cleaning — every surface, hand-finished.",
      detail:
        "A full interior reset — leather cleaned and conditioned, fabric extracted, plastics and trim dressed, glass polished, and vents/crevices detailed by hand. Odour removal available on request.",
      price: "From $350",
      duration: "1 day",
      features: [
        "Leather care",
        "Fabric extraction",
        "Panel-safe cleaning",
        "Odour removal",
        "Glass polish",
        "Hand-finished trim",
      ],
      image: "/services/04.webp",
      href: "/booking",
    },
    {
      id: "tint",
      num: "05",
      title: "Window Tinting",
      tag: "Tint",
      short:
        "Ceramic and hybrid films for heat rejection, privacy and UV protection.",
      detail:
        "High-performance ceramic film that blocks heat and UV while staying crystal-clear from inside. Choose legal shades for a factory-clean install — no bubbles, no peeling, all edges heat-sealed.",
      price: "From $450",
      duration: "Half day",
      features: [
        "Heat rejection",
        "UV block",
        "Legal shades",
        "Crystal clarity",
        "Factory-clean install",
        "Heat-sealed edges",
      ],
      image: "/services/05.webp",
      href: "/booking",
    },
    {
      id: "maintenance",
      num: "06",
      title: "Maintenance Wash",
      tag: "Care",
      short:
        "Hand wash, decontamination and film-safe sealant — keeps your finish concourse-ready.",
      detail:
        "A careful, hand-wash detail designed for cars with PPF or ceramic. Two-bucket method, pH-neutral shampoo, film-safe sealant and a final inspection — keeps the finish concourse-ready between full details.",
      price: "From $120",
      duration: "2–3 hours",
      features: [
        "Hand wash",
        "Two-bucket method",
        "Film-safe sealant",
        "pH-neutral shampoo",
        "Wheel & tyre care",
        "Final inspection",
      ],
      image: "/services/06.webp",
      href: "/booking",
    },
  ],

  footer: {
    eyebrow: "Not sure which fits your car?",
    title: "Let's talk.",
    lede:
      "Send us a message or call the studio — we'll inspect your paint and recommend the right service before booking.",
    primary: { label: "Book an appointment", href: "/booking" },
    secondary: { label: "Contact the studio", href: "/contact" },
  },
} as const;
