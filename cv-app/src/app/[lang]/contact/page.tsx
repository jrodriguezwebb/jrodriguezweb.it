import type {Locale} from "../../i18n-config";
import type {Metadata} from "next";
import {getMessages} from "@/components/rebranding/messages";
import ContactForm from "@/components/rebranding/ContactForm";
import { localizedPages, pageMetadata } from "@/lib/site-seo";

export function generateMetadata({params:{lang}}:{params:{lang:Locale}}):Metadata {
  return pageMetadata({
    locale: lang,
    title: getMessages(lang).contact,
    description: lang === "es"
      ? "Contacta con Jesús Rodríguez para hablar de proyectos de software, colaboraciones y contenido sobre tecnología."
      : "Contact Jesús Rodríguez about software projects, collaborations and technology content.",
    path: localizedPages.contact,
  });
}
export default function ContactPage({params}:{params:{lang:Locale}}){const m=getMessages(params.lang);return <section className="wrap contact-page" aria-labelledby="contact-page-title"><h1 id="contact-page-title">{m.talk}</h1><p>{m.contactCopy}</p><p>{m.contactPageIntro}</p><a className="text-link" href="mailto:jrodriguezweb.it@gmail.com">jrodriguezweb.it@gmail.com</a><ContactForm locale={params.lang}/></section>;}
