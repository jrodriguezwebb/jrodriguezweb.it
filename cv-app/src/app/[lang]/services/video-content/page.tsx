import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Locale } from "@/app/i18n-config";
import ServiceProductPage from "@/components/rebranding/ServiceProductPage";
import { serviceProductMetadata } from "@/lib/service-product-metadata";

export function generateMetadata({ params }: { params: { lang: Locale } }): Metadata {
  return serviceProductMetadata(params.lang, "video-content");
}

export default function VideoContentProductPage({ params }: { params: { lang: Locale } }) {
  if (params.lang !== "en") notFound();
  return <ServiceProductPage locale="en" product="video-content" />;
}
