import type { Locale } from "@/app/i18n-config";

export type ServiceProductId = "landing-pages" | "ai-chatbots" | "business-automation" | "mobile-apps";

const productPathSegments: Record<ServiceProductId, Record<Locale, readonly [string, string]>> = {
  "landing-pages": {
    es: ["servicios", "landing-pages"],
    en: ["services", "landing-pages"],
  },
  "ai-chatbots": {
    es: ["servicios", "chatbots-ia"],
    en: ["services", "ai-chatbots"],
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
