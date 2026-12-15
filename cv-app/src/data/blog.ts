import type { Locale } from "@/app/i18n-config";

type BlogPost = {
  id: number;
  locale: Locale;
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  source: string;
  published: string;
};

// Listing a Markdown source here includes it in the next static export.
export const blogPosts: readonly BlogPost[] = [
  {
    id: 0,
    locale: "es",
    slug: "inteligencia-artificial-aprender-ensenar-compartir",
    title: "Inteligencia artificial (IA): aprender, enseñar y compartir",
    description: "Soy Jesús Rodríguez. Comparto lo que aprendo sobre inteligencia artificial (IA), desarrollo web, cloud y automatización para que aprendamos juntos.",
    excerpt: "Soy Jesús Rodríguez, desarrollador de software con más de catorce años de experiencia. Además de programar, me apasionan enseñar y automatizar. En jrodriguezweb comparto lo que aprendo sobre inteligencia artificial y tecnología, con ejemplos sencillos y preguntas que nos ayuden a aprender juntos.",
    source: "video-0-presentacion-del-canal-blog.md",
    published: "2026-12-13",
  },
  {
    id: 0,
    locale: "en",
    slug: "artificial-intelligence-learning-teaching-sharing",
    title: "Artificial intelligence (AI): learning, teaching and sharing",
    description: "I’m Jesús Rodríguez. I share what I’m learning about artificial intelligence (AI), web development, cloud and automation so we can learn together.",
    excerpt: "I’m Jesús Rodríguez, a software developer with more than fourteen years of experience and a passion for teaching and automation. On jrodriguezweb I share what I’m learning about artificial intelligence and technology, with simple examples and questions we can explore together.",
    source: "video-0-presentacion-del-canal-blog-en.md",
    published: "2026-12-13",
  },
];

export function blogPostUrl(post: BlogPost) {
  return `/${post.locale}/blog/${post.slug}/`;
}

export function blogPostAlternate(currentLocale: Locale, slug: string, targetLocale: Locale) {
  const post = blogPosts.find((entry) => entry.locale === currentLocale && entry.slug === slug);
  return post && blogPosts.find((entry) => entry.id === post.id && entry.locale === targetLocale);
}
