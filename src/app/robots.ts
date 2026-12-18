import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

// Static by default: no request-time APIs are used. (The "dynamic" route
// segment config is rejected when cacheComponents is enabled.)
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", SITE.siteUrl).href,
  };
}
