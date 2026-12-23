import type {Locale} from "@/app/i18n-config";
import Image from "next/image";
import Icon from "./Icon";
import {getMessages} from "./messages";
import {socialLinks} from "./social-links";
import {PreferenceControls} from "./SitePreferences";
import {aboutPagePath} from "@/lib/site-seo";

export default function SiteFooter({locale}: {locale: Locale}) {
  const m = getMessages(locale);
  const legalLinks = locale === "es"
    ? [["aviso-legal", "Aviso legal"], ["politica-de-privacidad", "Privacidad"], ["politica-de-cookies", "Cookies"]]
    : [["aviso-legal", "Legal notice"], ["politica-de-privacidad", "Privacy"], ["politica-de-cookies", "Cookies"]];

  return (
    <>
      <footer className="wrap site-footer" data-placement="footer">
        <div className="footer-brand">
          <Image src="/rebranding/favicon-brand.webp" alt="" width={40} height={40}/>
          <div><strong>jrodriguezweb.it</strong><br/>{m.footerTagline}</div>
        </div>
        <div className="socials footer-socials">
          {socialLinks.map(({href, icon, label}) => (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer">
              <Icon name={icon}/>
              {label}
              <span className="sr-only"> ({m.newTab})</span>
            </a>
          ))}
        </div>
        <div className="footer-links">
          <a href={`/${locale}/${aboutPagePath(locale)}`}>{m.about}</a>
          <a href={`/${locale}/contact/`}>{m.contact}</a>
          <a href={`/${locale}/blog/`}>{m.blog}</a>
          {legalLinks.map(([path, label]) => <a key={path} href={`/${locale}/${path}/`}>{label}</a>)}
        </div>
        <p className="funding-statement">{m.funding}</p>
        <p className="copyright">© {new Date().getFullYear()} jrodriguezweb.it · {m.rights}</p>
      </footer>
      <PreferenceControls locale={locale}/>
    </>
  );
}
