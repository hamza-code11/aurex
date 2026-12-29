// import Image from "next/image";
// import Link from "next/link";
// import styles from "./Hero.module.css";

// const HERO_IMAGE = "/hero/01.jpeg";

// const SERVICES = [
//   {
//     name: "Paint Protection Film",
//     detail: "Self-healing film that guards paint from stone chips, scratches and UV.",
//     tag: "PPF",
//   },
//   {
//     name: "Ceramic Coating",
//     detail: "Deep gloss, hydrophobic finish and easier washes for years.",
//     tag: "Ceramic",
//   },
//   {
//     name: "Precision Detailing",
//     detail: "Paint correction and interior restoration, hand-finished.",
//     tag: "Detail",
//   },
// ];

// export default function Hero() {
//   return (
//     <section className={styles.hero} aria-labelledby="hero-title">
//       {/* ===== Background image ===== */}
//       <Image
//         src={HERO_IMAGE}
//         alt="Installer applying paint protection film to a luxury car"
//         fill
//         priority
//         sizes="100vw"
//         className={styles.image}
//       />

//       {/* ===== Grain overlay ===== */}
//       <div className={styles.grain} aria-hidden="true" />

//       {/* ===== Content ===== */}
//       <div className={styles.content}>
//         {/* Kicker */}
//         <div className={styles.kicker}>
//           <span className={styles.kickerNum}>01</span>
//           <span className={styles.kickerLine} />
//           <span>Advanced Automotive Protection</span>
//         </div>

//         {/* Title — stacked editorial */}
//         <h1 id="hero-title" className={styles.title}>
//           <span className={styles.titleRow}>
//             <span className={styles.titleAccent}>Protection</span>
//           </span>
//           <span className={styles.titleRow}>Without</span>
//           <span className={`${styles.titleRow} ${styles.titleItalic}`}>
//             Compromise.
//           </span>
//         </h1>

//         {/* Sub */}
//         <p className={styles.text}>
//           Precision-installed paint protection and premium detailing
//           solutions, engineered to preserve your vehicle's finish and
//           elevate its appearance.
//         </p>

//         {/* Actions */}
//         <div className={styles.actions}>
//           <Link href="/contact" className={styles.primary}>
//             <span>Get a PPF quote</span>
//             <svg
//               width="14"
//               height="14"
//               viewBox="0 0 24 24"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="2.4"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//             >
//               <path d="M5 12h14M13 6l6 6-6 6" />
//             </svg>
//           </Link>
//           <Link href="/services" className={styles.secondary}>
//             View services
//           </Link>
//         </div>

//         {/* Trust line */}
//         <div className={styles.trust}>
//           <span className={styles.trustDot} />
//           <span>10-year warranty</span>
//           <span className={styles.trustDivider} />
//           <span>500+ cars protected</span>
//         </div>
//       </div>

//       {/* ===== Services strip ===== */}
//       <ul className={styles.services}>
//         {SERVICES.map((service) => (
//           <li key={service.name}>
//             <div className={styles.serviceHead}>
//               <span className={styles.serviceTag}>{service.tag}</span>
//             </div>
//             <strong>{service.name}</strong>
//             <span className={styles.serviceDetail}>{service.detail}</span>
//           </li>
//         ))}
//       </ul>
//     </section>
//   );
// }


























"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Hero.module.css";

const HERO_IMAGE = "/hero/01.jpeg";

const PANELS = [
  {
    src: "/hero/02.png",
    alt: "Paint protection film installation close-up",
    label: "Paint Protection Film",
    title: "Fitted to every curve",
    text: "Clear film applied by hand to shield your paint from stone chips and scratches.",
    cta: "Get a PPF quote",
    href: "/contact",
  },
  {
    src: "/hero/03.jpeg",
    alt: "Ceramic coating gloss finish",
    label: "Ceramic Coating",
    title: "Gloss that washes clean",
    text: "A water-repelling layer that deepens colour and makes every wash easier.",
    cta: "Explore services",
    href: "/services",
  },
];

const SERVICES = [
  { name: "Paint Protection Film", detail: "Guards paint from stone chips, scratches and UV." },
  { name: "Ceramic Coating", detail: "Deep gloss, water-repelling finish and easier washes." },
  { name: "Precision Detailing", detail: "Paint correction and interior restoration by hand." },
];

export default function Hero() {
  const wrapperRef = useRef<HTMLDivElement>(null);

  // One scroll gesture = one full screen
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const root = document.documentElement;
    const previous = root.style.cssText;
    // Stop the global smooth scroll from fighting the animation
    root.style.scrollBehavior = "auto";
    root.style.scrollPaddingTop = "0px";

    const getTops = () =>
      Array.from(wrapper.children, (el) =>
        Math.round(el.getBoundingClientRect().top + window.scrollY)
      );

    let frame = 0;
    let animating = false;
    let consumed = false;
    let lastWheel = 0;

    const slideTo = (target: number) => {
      const start = window.scrollY;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const duration = reduce ? 1 : 900;
      let startTime: number | null = null;
      animating = true;

      const step = (time: number) => {
        startTime ??= time;
        const t = Math.min((time - startTime) / duration, 1);
        const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        window.scrollTo(0, start + (target - start) * eased);
        if (t < 1) frame = requestAnimationFrame(step);
        else animating = false;
      };

      frame = requestAnimationFrame(step);
    };

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.deltaY === 0) return;

      // Trackpads keep sending events after the swipe, so ignore that tail
      const now = performance.now();
      const sameGesture = now - lastWheel < 180;
      lastWheel = now;
      if (animating || (sameGesture && consumed)) {
        event.preventDefault();
        return;
      }
      consumed = false;

      const tops = getTops();
      const last = tops[tops.length - 1];
      const y = window.scrollY;
      const down = event.deltaY > 0;

      // Below the sections (footer), scroll normally
      if (y > last + window.innerHeight * 0.9) return;

      const target = down
        ? tops.find((top) => top > y + 2)
        : [...tops].reverse().find((top) => top < y - 2);
      if (target === undefined) return;

      event.preventDefault();
      consumed = true;
      slideTo(target);
    };

    // Touch screens: native snapping, released below the last section
    const touch = window.matchMedia("(pointer: coarse)").matches;
    const updateSnap = () => {
      const tops = getTops();
      root.style.scrollSnapType =
        window.scrollY > tops[tops.length - 1] + 2 ? "none" : "y mandatory";
    };

    if (touch) {
      updateSnap();
      window.addEventListener("scroll", updateSnap, { passive: true });
    } else {
      window.addEventListener("wheel", onWheel, { passive: false });
    }

    // Reveal each section's content when it comes into view
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.toggleAttribute("data-visible", entry.isIntersecting);
        });
      },
      { threshold: 0.4 }
    );

    wrapperRef.current
      ?.querySelectorAll("[data-panel]")
      .forEach((panel) => observer.observe(panel));

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", updateSnap);
      root.style.cssText = previous;
    };
  }, []);

  return (
    <div ref={wrapperRef}>
      <section className={styles.hero} aria-labelledby="hero-title">
        <Image
          src={HERO_IMAGE}
          alt="Installer applying paint protection film to a luxury car"
          fill
          priority
          sizes="100vw"
          className={styles.image}
        />

        <div className={styles.content}>
          <p className={styles.kicker}>Advanced Automotive Protection</p>
          <h1 id="hero-title" className={styles.title}>
            <span className={styles.accent}>Protection</span>
            Without <em>Compromise.</em>
          </h1>
          <p className={styles.text}>
            Precision-installed paint protection film and premium detailing that
            preserve your vehicle&apos;s finish.
          </p>
          <div className={styles.actions}>
            <Link href="/contact" className={styles.primary}>Get a PPF quote</Link>
            <Link href="/services" className={styles.secondary}>View services</Link>
          </div>
        </div>

        <ul className={styles.services}>
          {SERVICES.map((service) => (
            <li key={service.name}>
              <strong>{service.name}</strong>
              <span>{service.detail}</span>
            </li>
          ))}
        </ul>
      </section>

      {PANELS.map((panel) => (
        <section key={panel.src} className={styles.panel} data-panel>
          <Image src={panel.src} alt={panel.alt} fill sizes="100vw" className={styles.panelImage} />

          <div className={styles.panelContent}>
            <p className={styles.kicker}>{panel.label}</p>
            <h2 className={styles.panelTitle}>{panel.title}</h2>
            <p className={styles.text}>{panel.text}</p>
            <div className={styles.actions}>
              <Link href={panel.href} className={styles.primary}>{panel.cta}</Link>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}

