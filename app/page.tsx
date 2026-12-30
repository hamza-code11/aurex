
import type { Metadata } from "next";

import Hero from "@/components/home/hero/Hero";
import BrandIntro from "@/components/home/BrandIntro/BrandIntro";

import {
  LazyStudioReel,
  LazyServices,
  LazyProcess,
  LazyTestimonials,
} from "@/components/global/LazySections";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      {/* Initial viewport */}
      <Hero />
      <BrandIntro />

      {/* Dynamically loaded homepage sections */}
      <LazyStudioReel />
      <LazyServices />
      <LazyProcess />
      <LazyTestimonials />
    </>
  );
}
