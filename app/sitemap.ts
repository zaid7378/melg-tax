import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const lastModified = "2026-12-24";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/services/`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/about-us/`, lastModified, changeFrequency: "yearly", priority: 0.7 },
    { url: `${site.url}/testimonials/`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site.url}/contact/`, lastModified, changeFrequency: "yearly", priority: 0.8 },
  ];
}
