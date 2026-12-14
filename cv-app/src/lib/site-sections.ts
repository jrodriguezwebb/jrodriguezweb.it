import type { Locale } from "@/app/i18n-config";

const sectionIds = {
  home: { es: "inicio", en: "home" },
  content: { es: "contenido", en: "content" },
  services: { es: "servicios", en: "services" },
  about: { es: "sobre-mi", en: "about-me" },
  cv: { es: "cv", en: "cv" },
  contact: { es: "contacto", en: "contact" },
} as const;

export type SiteSection = keyof typeof sectionIds;

const sections = Object.keys(sectionIds) as SiteSection[];

export function sectionId(locale: Locale, section: SiteSection) {
  return sectionIds[section][locale];
}

export function sectionHash(locale: Locale, section: SiteSection) {
  return `#${sectionId(locale, section)}`;
}

export function sectionFromHash(hash: string) {
  return sections.find((section) => hash === sectionHash("es", section) || hash === sectionHash("en", section));
}
