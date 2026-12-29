/* ===================================================
   AUREX — Gallery Page Content
   =================================================== */

export const GALLERY_PAGE = {
  meta: {
    title: "Gallery",
    description:
      "Selected work from the AUREX studio — Paint Protection Film, ceramic coatings, paint correction and detail.",
  },

  header: {
    eyebrow: "The Archive",
    title: {
      prefix: "Selected",
      accent: "work",
      suffix: ".",
    },
    lede:
      "Every car that leaves the studio is documented. A look at recent installs — from factory-fresh supercars to 15-year-old projects brought back to life.",
  },

  /* Filter categories */
  filters: [
    { id: "all", label: "All", count: 12 },
    { id: "ppf", label: "PPF", count: 4 },
    { id: "ceramic", label: "Ceramic", count: 3 },
    { id: "correction", label: "Correction", count: 3 },
    { id: "interior", label: "Interior", count: 2 },
  ],

  /* Gallery items — mix of portrait/landscape, different sizes */
  items: [
    {
      id: "01",
      src: "/ppf/01.png",
      alt: "Porsche 911 Turbo S with full front PPF",
      title: "Full front PPF",
      car: "Porsche 911 Turbo S",
      service: "Paint Protection Film",
      category: "ppf",
      /* size: "large" | "wide" | "tall" | "normal" */
      size: "large",
    },
    {
      id: "02",
      src: "/hero/03.jpeg",
      alt: "Ceramic coating on BMW M4",
      title: "Ceramic gloss",
      car: "BMW M4 Competition",
      service: "Ceramic Coating",
      category: "ceramic",
      size: "tall",
    },
    {
      id: "03",
      src: "/hero/04.jpeg",
      alt: "Paint correction on Audi RS6",
      title: "Two-stage correction",
      car: "Audi RS6 Avant",
      service: "Paint Correction",
      category: "correction",
      size: "normal",
    },
    {
      id: "04",
      src: "/services/04.webp",
      alt: "Interior detailing on Porsche",
      title: "Interior reset",
      car: "Porsche Cayenne",
      service: "Interior Detailing",
      category: "interior",
      size: "normal",
    },
    {
      id: "05",
      src: "/services/05.webp",
      alt: "Window tinting on Tesla Model S",
      title: "Ceramic tint",
      car: "Tesla Model S",
      service: "Window Tinting",
      category: "ppf",
      size: "wide",
    },
    {
      id: "06",
      src: "/services/01.webp",
      alt: "PPF install on Mercedes AMG GT",
      title: "Track-pack PPF",
      car: "Mercedes AMG GT",
      service: "Paint Protection Film",
      category: "ppf",
      size: "normal",
    },
    {
      id: "07",
      src: "/ppf/01.png",
      alt: "Ceramic on Aston Martin",
      title: "Full ceramic",
      car: "Aston Martin DB11",
      service: "Ceramic Coating",
      category: "ceramic",
      size: "tall",
    },
    {
      id: "08",
      src: "/hero/03.jpeg",
      alt: "Correction on Nissan GT-R",
      title: "Three-stage correction",
      car: "Nissan GT-R",
      service: "Paint Correction",
      category: "correction",
      size: "normal",
    },
    {
      id: "09",
      src: "/hero/04.jpeg",
      alt: "PPF on Ferrari 488",
      title: "Full body PPF",
      car: "Ferrari 488 Pista",
      service: "Paint Protection Film",
      category: "ppf",
      size: "large",
    },
    {
      id: "10",
      src: "/services/02.webp",
      alt: "Interior on Range Rover",
      title: "Leather & trim",
      car: "Range Rover Sport",
      service: "Interior Detailing",
      category: "interior",
      size: "wide",
    },
    {
      id: "11",
      src: "/services/Ceramic.webp",
      alt: "Ceramic on Porsche 718",
      title: "Ceramic + PPF combo",
      car: "Porsche 718 Cayman",
      service: "Ceramic Coating",
      category: "ceramic",
      size: "normal",
    },
    {
      id: "12",
      src: "/services/Correction.webp",
      alt: "Correction on classic Porsche",
      title: "Classic revival",
      car: "Porsche 964",
      service: "Paint Correction",
      category: "correction",
      size: "normal",
    },
  ],

  footer: {
    eyebrow: "Want your car here?",
    title: "Let's protect it.",
    lede:
      "Book a consultation and see what a studio-grade finish looks like on your car.",
    primary: { label: "Book an appointment", href: "/booking" },
    secondary: { label: "Explore services", href: "/services" },
  },
} as const;

export type GalleryItem = (typeof GALLERY_PAGE.items)[number];
