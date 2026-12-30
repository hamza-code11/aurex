
import dynamic from "next/dynamic";

// Below-the-fold homepage sections.
// SSR remains enabled by default.

export const LazyStudioReel = dynamic(
  () => import("@/components/home/StudioReel/StudioReel")
);

export const LazyServices = dynamic(
  () => import("@/components/home/Services/Services")
);

export const LazyProcess = dynamic(
  () => import("@/components/home/Process/Process")
);

export const LazyTestimonials = dynamic(
  () => import("@/components/home/Testimonials/Testimonials")
);
