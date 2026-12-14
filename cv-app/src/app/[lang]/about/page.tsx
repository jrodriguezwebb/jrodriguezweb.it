import type { Metadata } from "next";
import type { Locale } from "@/app/i18n-config";
import { About } from "@/components/rebranding/HomeSections";
import Curriculum from "@/components/rebranding/Curriculum";
import { getMessages } from "@/components/rebranding/messages";
import { aboutPagePath, pageMetadata } from "@/lib/site-seo";

export function generateStaticParams() {
  return [{ lang: "en" }];
}

export function generateMetadata({ params: { lang } }: { params: { lang: Locale } }): Metadata {
  const m = getMessages(lang);
  return pageMetadata({
    locale: lang,
    title: lang === "es" ? "Sobre mí - CV · Jesús Rodríguez" : "About me - CV · Jesús Rodríguez",
    description: `${m.aboutTitle} ${m.aboutSurname} ${m.aboutFirst} ${m.aboutSecond}`,
    path: aboutPagePath(lang),
    languages: { es: "/es/sobre-mi/", en: "/en/about/" },
  });
}

export default function AboutPage({ params: { lang } }: { params: { lang: Locale } }) {
  return <div className="standalone-about"><About locale={lang}/><Curriculum locale={lang} headingLevel={2}/></div>;
}
