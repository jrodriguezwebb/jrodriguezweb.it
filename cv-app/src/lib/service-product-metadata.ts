import type { Metadata } from "next";
import type { Locale } from "@/app/i18n-config";
import { serviceProductCopy } from "@/data/service-products";
import { pageMetadata } from "@/lib/site-seo";
import { serviceProductArtwork, serviceProductPath, serviceProductPathSuffix, type ServiceProductId } from "@/lib/service-product-pages";

export function serviceProductMetadata(locale: Locale, product: ServiceProductId): Metadata {
  const copy = serviceProductCopy[locale][product];
  return pageMetadata({
    locale,
    title: copy.metaTitle,
    description: copy.metaDescription,
    path: serviceProductPathSuffix(locale, product),
    languages: {
      es: serviceProductPath("es", product),
      en: serviceProductPath("en", product),
    },
    image: serviceProductArtwork(product),
  });
}
