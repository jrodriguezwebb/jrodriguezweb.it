"use client";

import { useState } from "react";
import Image from "next/image";
import type { Locale } from "@/app/i18n-config";
import { sectionId } from "@/lib/site-sections";
import { serviceProductArtwork, serviceProductPath, type ServiceProductId } from "@/lib/service-product-pages";
import Icon from "./Icon";
import { getMessages } from "./messages";

type ServiceOfferCopy = {
  title: string;
  description: string;
  pricePrefix?: string;
  priceSuffix?: string;
  priceNote?: string;
};

type ServiceOffer = {
  id: ServiceProductId;
  priceEur: number;
  priceUsd?: number;
  featured?: boolean;
  es: ServiceOfferCopy;
  en: ServiceOfferCopy;
};

const serviceOffers: ServiceOffer[] = [
  {
    id: "landing-pages",
    priceEur: 250,
    priceUsd: 300,
    featured: false,
    es: {
      title: "Landing pages optimizadas para SEO",
      description: "Mejora tu visibilidad en buscadores y haz que tu web sea mucho más que una tarjeta de presentación: una vía para conectar con potenciales clientes.",
    },
    en: {
      title: "SEO-optimised landing pages",
      description: "Improve your search visibility and make your website more than a digital business card: a way to connect with potential customers.",
    },
  },
  {
    id: "ai-chatbots",
    priceEur: 299,
    priceUsd: 325,
    featured: false,
    es: {
      title: "Chatbots con IA",
      description: "Tu asistente 24/7 conoce tu negocio, responde las preguntas de tus clientes y presenta tus productos. Impulsa tus ventas y evita que se escapen oportunidades.",
    },
    en: {
      title: "AI chatbots",
      description: "Your 24/7 assistant knows your business, answers customer questions and showcases your products. Help grow sales and keep opportunities from slipping away.",
    },
  },
  {
    id: "video-content",
    priceEur: 250,
    es: {
      title: "Vídeos y contenido para el blog",
      description: "Tu próximo cliente está haciendo scroll: haz que se detenga. Creamos vídeos para presentar tus productos con fuerza, captar atención y aumentar las opciones de que tu contenido se viralice. Cada pieza despierta curiosidad e incluye una llamada a la acción que lleva a tu audiencia desde las redes hasta tu landing page. Así conviertes alcance en tráfico y visitas en oportunidades reales para hacer crecer tu negocio.",
      pricePrefix: "Plan mensual",
      priceSuffix: "al mes",
      priceNote: "Se factura en EUR",
    },
    en: {
      title: "Video and blog content",
      description: "Your next customer is scrolling—give them a reason to stop. We create videos that showcase your products, grab attention and give your content a better chance to go viral. Every piece sparks curiosity and includes a clear call to action that moves viewers from social feeds to your landing page. Turn reach into traffic and visits into real opportunities to grow your business.",
      pricePrefix: "Monthly plan",
      priceSuffix: "per month",
      priceNote: "Billed in EUR",
    },
    featured: true,
  },
  {
    id: "business-automation",
    priceEur: 249,
    priceUsd: 270,
    featured: false,
    es: {
      title: "Automatizaciones empresariales",
      description: "Conecta tus herramientas y reduce tareas repetitivas como clasificar solicitudes, actualizar datos o enviar avisos.",
      pricePrefix: "Desde",
    },
    en: {
      title: "Business automation",
      description: "Connect your tools and cut down on repetitive work such as sorting requests, updating records or sending alerts.",
      pricePrefix: "From",
    },
  },
  {
    id: "mobile-apps",
    priceEur: 1999,
    priceUsd: 2200,
    featured: false,
    es: {
      title: "Apps a medida",
      description: "Desarrolla una app adaptada a lo que necesitan hacer tus usuarios.",
      pricePrefix: "Desde",
    },
    en: {
      title: "Custom apps",
      description: "Build an app around what your users need to do.",
      pricePrefix: "From",
    },
  },
];

const copy = {
  es: {
    intro: "Desarrollo web, móvil, automatización, IA y creación de contenido para hacer crecer tu negocio.",
    from: "Desde",
    viewOffer: "Ver oferta",
    currencyLocale: "es-ES",
    currencyLabel: "Moneda",
    switchToUsd: "Precios en euros. Cambiar a dólares estadounidenses.",
    switchToEur: "Precios en dólares estadounidenses. Cambiar a euros.",
  },
  en: {
    intro: "Web, mobile, automation, AI and content creation to help your business grow.",
    from: "From",
    viewOffer: "View offer",
    currencyLocale: "en-IE",
    currencyLabel: "Currency",
    switchToUsd: "Prices in euros. Switch to US dollars.",
    switchToEur: "Prices in US dollars. Switch to euros.",
  },
};

export default function ServicesSection({ locale }: { locale: Locale }) {
  const [currency, setCurrency] = useState<"EUR" | "USD">("EUR");
  const m = copy[locale];
  const formatPrice = (price: number, priceCurrency: "EUR" | "USD") => new Intl.NumberFormat(m.currencyLocale, {
    style: "currency",
    currency: priceCurrency,
    currencyDisplay: "narrowSymbol",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
    useGrouping: true,
  }).format(price);
  return (
    <section className="wrap services-section" data-placement="services" id={sectionId(locale, "services")} aria-labelledby="services-title">
      <header className="services-heading">
        <h2 className="section-title" id="services-title">{getMessages(locale).services}</h2>
        <p>{m.intro}</p>
      </header>
      <div className="services-toolbar">
        <div className="services-currency">
          <span className="services-currency-label">{m.currencyLabel}</span>
          <button
            className="currency-switch"
            type="button"
            role="switch"
            data-analytics-event="currency_toggle"
            aria-checked={currency === "USD"}
            aria-label={currency === "EUR" ? m.switchToUsd : m.switchToEur}
            data-currency={currency}
            onClick={() => setCurrency(currency === "EUR" ? "USD" : "EUR")}
          >
            <span className={`currency-option${currency === "EUR" ? " is-active" : ""}`} aria-hidden="true">EUR</span>
            <span className={`currency-option${currency === "USD" ? " is-active" : ""}`} aria-hidden="true">USD</span>
            <span className="currency-switch-indicator" aria-hidden="true" />
          </button>
        </div>
      </div>
      <ul className="services-grid" role="list">
        {serviceOffers.map(({ id, priceEur, priceUsd, featured, [locale]: localized }) => {
          const priceCurrency = currency === "USD" && priceUsd !== undefined ? "USD" : "EUR";
          const price = priceCurrency === "USD" ? priceUsd! : priceEur;
          const formattedPrice = formatPrice(price, priceCurrency);

          return (
            <li data-impression="service" data-service-id={id} className={`service-card${featured ? " service-card--featured" : ""}`} key={id}>
              <div className="service-card-copy">
                <h3>{localized.title}</h3>
                <p>{localized.description}</p>
                <div className="service-card-footer">
                  <p className="service-price">
                    <span>{localized.pricePrefix ?? m.from}</span>
                    <strong>{formattedPrice}</strong>
                    {"priceSuffix" in localized && localized.priceSuffix && <span>{localized.priceSuffix}</span>}
                    {"priceNote" in localized && localized.priceNote && <span className="service-price-note">{localized.priceNote}</span>}
                  </p>
                  <a className="service-link" href={serviceProductPath(locale, id)}
                    data-analytics-event="service_offer_open" data-service-id={id}
                    aria-label={`${m.viewOffer}: ${localized.title}`}>
                    {m.viewOffer}<Icon name="arrow" />
                  </a>
                </div>
              </div>
              <Image className="service-art" src={serviceProductArtwork(id)} alt=""
                width={626} height={626} loading="lazy" unoptimized />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
