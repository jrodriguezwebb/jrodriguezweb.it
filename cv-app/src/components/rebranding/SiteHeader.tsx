"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type { Locale } from "@/app/i18n-config";
import { blogPostAlternate, blogPostUrl } from "@/data/blog";
import { sectionFromHash, sectionHash, type SiteSection } from "@/lib/site-sections";
import { aboutPagePath } from "@/lib/site-seo";
import { serviceProductFromPath, serviceProductPath } from "@/lib/service-product-pages";
import { getMessages } from "./messages";
import Icon from "./Icon";

type LanguageLinksProps = {
  locale: Locale;
  path: string[];
  hash: string;
  className: string;
};

function LanguageLinks({ locale, path, hash, className }: LanguageLinksProps) {
  const [page, slug] = path;
  const section = page ? undefined : sectionFromHash(hash);
  const suffix = path.length ? `${path.join("/")}/` : "";
  const serviceProduct = serviceProductFromPath(path);

  return (
    <div className={className} aria-label={getMessages(locale).language}>
      {(["es", "en"] as const).map((lang) => {
        const translatedHash = section ? sectionHash(lang, section) : hash;
        let href = `/${lang}/${suffix}${translatedHash}`;
        if (page === "about" || page === "sobre-mi") {
          href = `/${lang}/${aboutPagePath(lang)}`;
        }
        if (page === "blog" && slug) {
          const alternate = blogPostAlternate(locale, slug, lang);
          href = alternate ? `${blogPostUrl(alternate)}${hash}` : `/${lang}/blog/`;
        }
        if (serviceProduct) href = serviceProductPath(lang, serviceProduct);

        return (
          <a key={lang} lang={lang} hrefLang={lang} href={href} aria-current={lang === locale ? "page" : undefined}>
            {lang.toUpperCase()}
          </a>
        );
      })}
    </div>
  );
}

export default function SiteHeader({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const pathname = usePathname();
  const path = pathname.split("/").filter(Boolean).slice(1);
  const [page, slug] = path;
  const [open, setOpen] = useState(false);
  const [hash, setHash] = useState("");
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => {
      const currentHash = location.hash;
      const section = page ? undefined : sectionFromHash(currentHash);
      if (section) {
        const localizedHash = sectionHash(locale, section);
        if (localizedHash !== currentHash) {
          // Preserve links shared before the English section IDs were localized.
          history.replaceState(history.state, "", localizedHash);
          document.getElementById(localizedHash.slice(1))?.scrollIntoView();
          setHash(localizedHash);
          return;
        }
      }
      setHash(currentHash);
    };
    update();
    addEventListener("hashchange", update);
    return () => removeEventListener("hashchange", update);
  }, [locale, page, pathname]);

  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        button.current?.focus();
      }
    };
    const media = matchMedia("(min-width:1081px)");
    const resize = () => { if (media.matches) setOpen(false); };
    document.addEventListener("keydown", close);
    media.addEventListener("change", resize);
    return () => {
      document.removeEventListener("keydown", close);
      media.removeEventListener("change", resize);
    };
  }, [open]);

  const activeSection = page ? undefined : sectionFromHash(hash) ?? "home";
  const serviceProduct = serviceProductFromPath(path);
  const active = page === "about" || page === "sobre-mi" ? "about" : page === "contact" ? "contact" : page === "blog" ? "blog" : serviceProduct ? "services" : activeSection;
  const items: [SiteSection | "blog", string][] = [
    ["home", m.home], ["content", m.content], ["services", m.services],
    ["about", "CV"], ["blog", m.blog], ["contact", m.contact],
  ];
  const languageLinks = { locale, path, hash };

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="brand" href={`/${locale}/${sectionHash(locale, "home")}`} aria-label={`jrodriguezweb.it, ${m.home}`}>
          <Image src="/rebranding/favicon-brand.webp" alt="" width={65} height={65} />
          <span className="brand-name">jrodriguezweb<span>.it</span></span>
        </a>
        <button className="menu-toggle" ref={button} aria-controls="main-nav" aria-expanded={open}
          aria-label={open ? m.closeMenu : m.openMenu} onClick={() => setOpen(!open)}>
          <Icon name={open ? "close" : "menu"} />
        </button>
        <nav className={`main-nav${open ? " is-open" : ""}`} id="main-nav" aria-label={m.navigation}>
          {items.map(([id, label]) => (
            <a key={id} href={id === "blog" ? `/${locale}/blog/` : id === "about" ? `/${locale}/${aboutPagePath(locale)}` : `/${locale}/${sectionHash(locale, id)}`}
              aria-label={id === "contact" ? label : undefined}
              title={id === "contact" ? label : undefined}
              aria-current={active === id ? id === "blog" || id === "about" ? "page" : "location" : undefined}
              onClick={() => setOpen(false)}>
              {id === "contact" ? <Icon name="phone" viewBox="0 0 24 24" /> : label}
            </a>
          ))}
          <LanguageLinks {...languageLinks} className="mobile-languages" />
        </nav>
        <LanguageLinks {...languageLinks} className="desktop-languages" />
        <div className="socials header-socials">
          <a href="https://www.linkedin.com/in/jrodriguezweb/" target="_blank" rel="noopener noreferrer" aria-label={`LinkedIn (${m.newTab})`}>
            <Icon name="linkedin" />
          </a>
          <a href="https://github.com/jrodriguezwebb" target="_blank" rel="noopener noreferrer" aria-label={`GitHub (${m.newTab})`}>
            <Icon name="github" />
          </a>
        </div>
      </div>
    </header>
  );
}
