import type { Metadata } from "next";
import type { Locale } from "@/app/i18n-config";

export const siteUrl = "https://jrodriguezweb.it";

export function authorUrl(locale: Locale) {
  return `${siteUrl}/${locale}/${aboutPagePath(locale)}`;
}

export const localizedPages = {
  home: "",
  blog: "blog/",
  contact: "contact/",
  legalNotice: "aviso-legal/",
  privacyPolicy: "politica-de-privacidad/",
  cookiePolicy: "politica-de-cookies/",
};

export function aboutPagePath(locale: Locale) {
  return locale === "es" ? "sobre-mi/" : "about/";
}

export function localizedAlternates(locale: Locale, suffix = ""): Metadata["alternates"] {
  return {
    canonical: `/${locale}/${suffix}`,
    languages: {
      es: `/es/${suffix}`,
      en: `/en/${suffix}`,
      ...(suffix === "" && { "x-default": "/" }),
    },
  };
}

const graphLocale = { es: "es_ES", en: "en_GB" } as const;

export function pageMetadata({
  locale, title, description, path, article, languages, image,
}: {
  locale: Locale;
  title: string;
  description: string;
  path: string;
  article?: { published: string; languages: Partial<Record<Locale, string>> };
  languages?: Partial<Record<Locale, string>>;
  image?: string;
}): Metadata {
  const url = `/${locale}/${path}`;
  const otherLocale = locale === "es" ? "en" : "es";
  const socialImage = image ?? "/rebranding/banner-linkedin.png";
  return {
    title,
    description,
    authors: [{ name: "Jesús Rodríguez", url: authorUrl(locale) }],
    alternates: article
      ? { canonical: url, languages: article.languages }
      : languages
        ? { canonical: url, languages }
        : localizedAlternates(locale, path),
    openGraph: {
      title,
      description,
      url,
      siteName: "jrodriguezweb.it",
      locale: graphLocale[locale],
      images: [socialImage],
      ...(article
        ? { type: "article", publishedTime: article.published, authors: [authorUrl(locale)] }
        : { type: "website" }),
      alternateLocale: !article || article.languages[otherLocale] ? [graphLocale[otherLocale]] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage],
    },
  };
}
