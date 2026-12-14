import type { Metadata } from "next";
import type { Locale } from "@/app/i18n-config";
import { getMessages } from "@/components/rebranding/messages";
import { blogPosts, blogPostUrl } from "@/data/blog";
import { localizedPages, pageMetadata } from "@/lib/site-seo";

type Props = { params: { lang: Locale } };

export function generateMetadata({ params: { lang } }: Props): Metadata {
  const m = getMessages(lang);
  return pageMetadata({ locale: lang, title: m.blog, description: m.blogIntro, path: localizedPages.blog });
}

export default function BlogPage({ params: { lang } }: Props) {
  const m = getMessages(lang);

  return (
    <section className="wrap blog-page">
      <h1>{m.blog}</h1>
      <p>{m.blogIntro}</p>
      <div className="blog-list">
        {blogPosts.filter((post) => post.locale === lang).map((post) => (
          <article key={blogPostUrl(post)}>
            <h2>
              <a href={blogPostUrl(post)}>{post.title}</a>
            </h2>
            <p>{post.excerpt}</p>
            <a className="text-link" href={blogPostUrl(post)}>{m.readPost}</a>
          </article>
        ))}
      </div>
    </section>
  );
}
