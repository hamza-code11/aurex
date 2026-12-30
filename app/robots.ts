import type { MetadataRoute } from "next";
import { BRAND } from "@/config/brand";

const BASE_URL = BRAND.url || "https://aurex-brown-three.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/admin/"] },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}

