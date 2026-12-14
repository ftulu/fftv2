import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/hobbies", "/cv"].map((p) => ({ url: `${profile.siteUrl}${p}` }));
}
