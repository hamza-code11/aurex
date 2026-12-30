// src/app/sitemap.ts
import type { MetadataRoute } from "next";
import { BRAND } from "@/config/brand";

const BASE_URL = BRAND.url || "https://aurex-brown-three.vercel.app";

const PATHS = [
  "",
  "/services",
  "/gallery",
  "/about",
  "/contact",
  "/booking",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return PATHS.map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}