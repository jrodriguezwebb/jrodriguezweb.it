import type { MetadataRoute } from "next";
import { i18n } from "@/app/i18n-config";
import { blogPosts, blogPostUrl } from "@/data/blog";
import { aboutPagePath, localizedPages, siteUrl } from "@/lib/site-seo";
import { serviceProductSuffixes } from "@/lib/service-product-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/` },
    ...i18n.locales.flatMap((locale) => [...Object.values(localizedPages), aboutPagePath(locale), ...serviceProductSuffixes(locale)].map((suffix) => ({
      url: `${siteUrl}/${locale}/${suffix}`,
    }))),
    ...blogPosts.map((post) => ({ url: `${siteUrl}${blogPostUrl(post)}` })),
  ];
}
