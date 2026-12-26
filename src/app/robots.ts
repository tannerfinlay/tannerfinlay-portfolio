import type { MetadataRoute } from "next";

import { SITE_URL } from "../site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
