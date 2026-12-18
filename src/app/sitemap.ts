import type { MetadataRoute } from "next";
import { PLAYBOOKS } from "@/data/playbooks";
import { SITE } from "@/lib/site";

// Static by default: no request-time APIs are used. (The "dynamic" route
// segment config is rejected when cacheComponents is enabled.)
const PATHS = [
  "/",
  "/services",
  "/playbooks",
  ...PLAYBOOKS.map((playbook) => `/playbooks/${playbook.slug}`),
  "/about",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({
    url: new URL(path, SITE.siteUrl).href,
    priority: path === "/" ? 1 : 0.7,
  }));
}
