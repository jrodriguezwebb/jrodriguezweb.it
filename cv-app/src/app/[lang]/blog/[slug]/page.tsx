import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Locale } from "@/app/i18n-config";
import PostArticle from "@/components/rebranding/PostArticle";
import { blogPosts, blogPostUrl } from "@/data/blog";
import { pageMetadata, siteUrl } from "@/lib/site-seo";

type Props = { params: { lang: Locale; slug: string } };

export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { lang: Locale } }) {
  return blogPosts.filter((post) => post.locale === params.lang).map(({ slug }) => ({ slug }));
}

function getPost({ lang, slug }: Props["params"]) {
  return blogPosts.find((post) => post.locale === lang && post.slug === slug) ?? notFound();
}

export function generateMetadata({ params }: Props): Metadata {
  const post = getPost(params);
  const languages = Object.fromEntries(
    blogPosts.filter((entry) => entry.id === post.id).map((entry) => [entry.locale, blogPostUrl(entry)]),
  );
  return pageMetadata({
    ...post,
    path: `blog/${post.slug}/`,
    image: post.image,
    article: { published: post.published, languages },
  });
}

export default async function BlogArticle({ params }: Props) {
  const post = getPost(params);
  const markdown = await readFile(resolve(process.cwd(), "../0-blog", post.source), "utf8");

  return (
    <PostArticle
      locale={post.locale}
      title={post.title}
      description={post.description}
      published={post.published}
      image={post.image}
      canonicalUrl={`${siteUrl}${blogPostUrl(post)}`}
      markdown={markdown}
    />
  );
}

