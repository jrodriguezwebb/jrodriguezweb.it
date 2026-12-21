import type { Locale } from "@/app/i18n-config";

export type ServiceProductId = "landing-pages" | "ai-chatbots" | "video-content" | "business-automation" | "mobile-apps";

const productPathSegments: Record<ServiceProductId, Record<Locale, readonly [string, string]>> = {
  "landing-pages": {
    es: ["servicios", "landing-pages"],
    en: ["services", "landing-pages"],
  },
  "ai-chatbots": {
    es: ["servicios", "chatbots-ia"],
    en: ["services", "ai-chatbots"],
  },
  "video-content": {
    es: ["servicios", "videos"],
    en: ["services", "video-content"],
  },
  "business-automation": {
    es: ["servicios", "automatizaciones"],
    en: ["services", "business-automation"],
  },
  "mobile-apps": {
    es: ["servicios", "apps-a-medida"],
    en: ["services", "custom-apps"],
  },
};

export function serviceProductPathSuffix(locale: Locale, product: ServiceProductId) {
  return `${productPathSegments[product][locale].join("/")}/`;
}

export function serviceProductPath(locale: Locale, product: ServiceProductId) {
  return `/${locale}/${serviceProductPathSuffix(locale, product)}`;
}

export function serviceProductArtwork(product: ServiceProductId) {
  return `/rebranding/services/${product}.${product === "video-content" ? "svg" : "webp"}`;
}

export function serviceProductFromPath(pathParts: string[]): ServiceProductId | undefined {
  const path = pathParts.filter(Boolean).join("/");
  return (Object.keys(productPathSegments) as ServiceProductId[]).find((product) =>
    (["es", "en"] as const).some((locale) => productPathSegments[product][locale].join("/") === path),
  );
}

export function serviceProductSuffixes(locale: Locale) {
  return (Object.keys(productPathSegments) as ServiceProductId[])
    .map((product) => serviceProductPathSuffix(locale, product));
}
