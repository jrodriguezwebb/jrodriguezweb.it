import type { Metadata } from "next";
import type { Locale } from "@/app/i18n-config";
import VideoGallery from "@/components/rebranding/VideoGallery";
import { getMessages } from "@/components/rebranding/messages";
import { getYouTubeContent } from "@/lib/youtube";
import { pageMetadata } from "@/lib/site-seo";

type Props = { params: { lang: Locale } };

export function generateMetadata({ params: { lang } }: Props): Metadata {
  const messages = getMessages(lang);
  return pageMetadata({
    locale: lang,
    title: lang === "es" ? "Últimas publicaciones · Jesús Rodríguez" : "Latest posts · Jesús Rodríguez",
    description: messages.contentIntro,
    path: lang === "es" ? "contenido/" : "content/",
    languages: { es: "/es/contenido/", en: "/en/content/" },
  });
}

export default function ContentArchivePage({ params: { lang } }: Props) {
  return <main className="content-archive"><VideoGallery locale={lang} content={getYouTubeContent()} archive /></main>;
}
