// src/app/page.tsx
import type { Metadata } from "next";
import Hero from "@/components/home/hero/Hero";
import BrandIntro from "@/components/home/BrandIntro/BrandIntro";
import StudioReel from "@/components/home/StudioReel/StudioReel";
import Services from "@/components/home/Services/Services";
import Process from "@/components/home/Process/Process";
import Testimonials from "@/components/home/Testimonials/Testimonials";
// import Newsletter from "@/components/home/Newsletter/Newsletter";
// import {
//   LazyAbout,
//   LazyServices,
//   LazyParts,
//   LazyWhyChooseUs,
//   LazyPackages,
//   LazyBookingForm,
// } from "@/components/global/LazySections";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
    <Hero />
    <BrandIntro />
    <StudioReel />
    <Services />
    <Process />
    <Testimonials />
    {/* <Newsletter /> */}
      {/* <Hero />
      <ServiceBar />
      <LazyAbout />
      <LazyServices />
      <LazyParts />
      <LazyWhyChooseUs />
      <LazyPackages />
      <LazyBookingForm /> */}
    </>
  );
}



