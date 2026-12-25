import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/restaurant";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/menu", "/gallery", "/contact", "/privacy"].map((p) => ({ url: `${siteUrl}${p}` }));
}
