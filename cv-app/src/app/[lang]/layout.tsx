import "../site-shell.scss";
import "../site.scss";
import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {i18n,type Locale} from "../i18n-config";
import SitePreferences from "@/components/rebranding/SitePreferences";
import ScrollReveal from "@/components/rebranding/ScrollReveal";
import SiteHeader from "@/components/rebranding/SiteHeader";
import SiteFooter from "@/components/rebranding/SiteFooter";
import NimoChatWidget from "@/components/rebranding/NimoChatWidget";
import {getMessages} from "@/components/rebranding/messages";
import {pageMetadata, siteUrl} from "@/lib/site-seo";
export const dynamicParams=false;
export function generateStaticParams(){return i18n.locales.map(lang=>({lang}));}
export function generateMetadata({params}:{params:{lang:Locale}}):Metadata {
  const locale = i18n.locales.includes(params.lang) ? params.lang : i18n.defaultLocale;
  const m = getMessages(locale);
  return {
    ...pageMetadata({ locale, title: m.title, description: m.description, path: "" }),
    metadataBase: new URL(siteUrl),
    title: { default: m.title, template: "%s · jrodriguezweb.it" },
    icons: { icon: "/rebranding/favicon-icon.png" },
  };
}
export default function LocaleLayout({children,params}:{children:React.ReactNode;params:{lang:Locale}}){if(!i18n.locales.includes(params.lang))notFound();const locale=params.lang,m=getMessages(locale);return <html lang={locale}><body><SitePreferences locale={locale}><a className="skip" href="#main">{m.skip}</a><SiteHeader locale={locale}/><main id="main"><ScrollReveal>{children}</ScrollReveal></main><SiteFooter locale={locale}/><NimoChatWidget locale={locale}/></SitePreferences></body></html>;}
