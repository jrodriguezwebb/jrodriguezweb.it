import type { Locale } from "@/app/i18n-config";
import blogEntriesData from "./blog-posts.json";

type BlogStatus = "draft" | "published";

type BlogEntry = {
  id: string;
  locale: Locale;
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  source: string;
  status: BlogStatus;
  published?: string;
  image?: string;
};

type BlogPost = Omit<BlogEntry, "published" | "image" | "status"> & {
  status: "published";
  published: string;
  image: string;
};

const blogEntries = blogEntriesData as BlogEntry[];

// Drafts stay in this source-only JSON. Only published posts become static routes,
// appear in the listing, or enter the sitemap.
export const blogPosts: readonly BlogPost[] = (() => {
  const publishedPosts: BlogPost[] = [];

  for (const entry of blogEntries) {
    if (entry.status !== "draft" && entry.status !== "published") {
      throw new Error(
        "Blog post " + entry.id + " (" + entry.locale + "/" + entry.slug + ") must be a draft or published.",
      );
    }
    if (entry.status === "draft") continue;
    if (!entry.published) {
      throw new Error(
        "Published blog post " + entry.id + " (" + entry.locale + "/" + entry.slug + ") needs a publication date.",
      );
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(entry.published)) {
      throw new Error(
        "Published blog post " + entry.id + " (" + entry.locale + "/" + entry.slug + ") needs an ISO publication date.",
      );
    }
    if (!entry.image) {
      throw new Error(
        "Published blog post " + entry.id + " (" + entry.locale + "/" + entry.slug + ") needs a social image.",
      );
    }

    publishedPosts.push({
      ...entry,
      status: "published",
      published: entry.published,
      image: entry.image,
    });
  }

  return publishedPosts;
})();

export function blogPostUrl(post: BlogPost) {
  return `/${post.locale}/blog/${post.slug}/`;
}

export function blogPostAlternate(currentLocale: Locale, slug: string, targetLocale: Locale) {
  const post = blogPosts.find((entry) => entry.locale === currentLocale && entry.slug === slug);
  return post && blogPosts.find((entry) => entry.id === post.id && entry.locale === targetLocale);
}
