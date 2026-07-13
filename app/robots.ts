import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const sitemapUrl =
    process.env.NEXT_PUBLIC_BASE_URL || "https://www.silverrayvilla.com";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${sitemapUrl}/sitemap.xml`,
  };
}
