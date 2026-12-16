import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/schema";
import { site } from "@/lib/site";

/**
 * Every indexable route, listed explicitly so the sitemap does not depend on
 * the footer navigation. Keep in sync with the routes under src/app.
 * `lastModified` is the date each route's content last changed: update it
 * when a page's copy changes, rather than stamping the build date.
 */
const routes: { path: string; lastModified: string }[] = [
  { path: "/", lastModified: "2026-08-17" },
  { path: "/wearables", lastModified: "2026-08-17" },
  { path: "/smart-devices", lastModified: "2026-08-17" },
  { path: "/people", lastModified: "2026-08-17" },
  { path: "/athletes", lastModified: "2026-08-17" },
  { path: "/pets", lastModified: "2026-08-17" },
  { path: "/careers", lastModified: "2026-12-16" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, lastModified }) => ({
    // Next renders the home canonical without a trailing slash; match it here
    url: path === "/" ? site.url : absoluteUrl(path),
    lastModified,
  }));
}
