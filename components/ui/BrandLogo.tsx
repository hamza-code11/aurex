"use client";

import Image from "next/image";
import { BRAND } from "@/config/brand";

type Props = {
  height?: number;
  className?: string;
  priority?: boolean;
  theme: "light" | "dark";
};

export default function BrandLogo({
  height = 40,
  className,
  priority = false,
  theme,
}: Props) {
  const src = theme === "dark" ? BRAND.logo.dark : BRAND.logo.light;

  return (
    <Image
      src={src}
      alt={BRAND.logo.alt}
      height={height}
      width={height * 3}
      priority={priority}
      className={className}
      style={{ height, width: "auto", objectFit: "contain" }}
    />
  );
}