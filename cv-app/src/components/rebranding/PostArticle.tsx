import Markdown from "react-markdown";
import type { Locale } from "@/app/i18n-config";
import { authorUrl } from "@/lib/site-seo";
import { getYouTubeContent } from "@/lib/youtube";
import { getMessages } from "./messages";
import PostShare from "./PostShare";
import { socialLinks } from "./social-links";

export default function PostArticle({ locale, title, description, published, image, canonicalUrl, markdown }: {
  locale: Locale;
  title: string;
  description: string;
  published: string;
  image: string;
  canonicalUrl: string;
  markdown: string;
}) {
  const m = getMessages(locale);
  const body = markdown.replace(/^\uFEFF?#\s[^\r\n]+\r?\n/, "");
  const author = "Jesús Rodríguez";
  const publishedLabel = new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" })
    .format(new Date(published));
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    image: new URL(image, "https://jrodriguezweb.it").href,
    inLanguage: locale,
    url: canonicalUrl,
    datePublished: published,
    author: { "@type": "Person", name: author, url: authorUrl(locale) },
  };

  const youtubeUrl = getYouTubeContent().channelUrl;
  const copyDestinations = [
    ...socialLinks.filter(({ icon }) => icon !== "facebook" && icon !== "linkedin"),
    ...(youtubeUrl ? [{ label: "YouTube", icon: "play" as const, href: youtubeUrl }] : []),
  ];

  return (
    <article className="wrap blog-article">
      <a className="text-link" href={`/${locale}/blog/`}>{m.backToBlog}</a>
      <header>
        <h1>{title}</h1>
        <p>{author} · <time dateTime={published}>{publishedLabel}</time></p>
      </header>
      <div className="blog-body">
        <Markdown
          skipHtml
          components={{
            a: ({ href, title: linkTitle, children }) => {
              const external = href?.startsWith("https://") || href?.startsWith("http://");
              return (
                <a
                  href={href}
                  title={linkTitle}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                >
                  {children}
                </a>
              );
            },
          }}
        >
          {body}
        </Markdown>
      </div>
      <PostShare locale={locale} canonicalUrl={canonicalUrl} title={title} copyDestinations={copyDestinations} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
      }} />
    </article>
  );
}
