"use client";
import {usePathname} from "next/navigation";
import {i18n,type Locale} from "@/app/i18n-config";
export default function LocaleSwitcher(){const pathname=usePathname();const segments=pathname.split("/").filter(Boolean);const current=i18n.locales.includes(segments[0] as Locale)?segments[0] as Locale:i18n.defaultLocale;const rest=i18n.locales.includes(segments[0] as Locale)?segments.slice(1):segments;return <label>{current==="es"?"Idioma":"Language"}<select value={current} onChange={event=>{const suffix=rest.length?`${rest.join("/")}/`:"";window.location.assign(`/${event.target.value}/${suffix}${window.location.hash}`);}}>{i18n.locales.map(locale=><option key={locale} value={locale}>{locale==="es"?"Español":"English"}</option>)}</select></label>;}
