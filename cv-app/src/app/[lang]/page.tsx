import type { Locale } from "../i18n-config";
import { getYouTubeContent } from "@/lib/youtube";
import { Hero, BrandBanner, Contact } from "@/components/rebranding/HomeSections";
import ProjectPortfolio from "@/components/rebranding/ProjectPortfolio";
import ServicesSection from "@/components/rebranding/ServicesSection";
import VideoGallery from "@/components/rebranding/VideoGallery";

export default function HomePage({ params: { lang } }: { params: { lang: Locale } }) {
  return (
    <>
      <Hero locale={lang} />
      <VideoGallery locale={lang} content={getYouTubeContent()} />
      <ServicesSection locale={lang} />
      <ProjectPortfolio locale={lang} />
      <BrandBanner />
      <Contact locale={lang} />
    </>
  );
}
