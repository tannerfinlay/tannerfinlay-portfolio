import type { MetadataRoute } from "next";

import { SITE_URL } from "../site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/about", "/work"].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date().toISOString().split("T")[0],
  }));
}
