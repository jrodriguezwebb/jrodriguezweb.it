"use client";

import { useState } from "react";
import Image from "next/image";
import type { Locale } from "@/app/i18n-config";
import { sectionId } from "@/lib/site-sections";
import Icon from "./Icon";
import { getMessages } from "./messages";

const serviceOffers = [
  {
    id: "landing-pages",
    priceEur: 250,
    priceUsd: 300,
    es: {
      title: "Landing pages optimizadas para SEO",
      description: "Presenta tu oferta en una página pensada para buscadores, con un recorrido claro hasta el contacto o la compra.",
    },
    en: {
      title: "SEO-optimised landing pages",
      description: "Present your offer on a search-friendly page that guides visitors towards getting in touch or making a purchase.",
    },
  },
  {
    id: "mobile-apps",
    priceEur: 1999,
    priceUsd: 2200,
    es: {
      title: "Apps móviles a medida",
      description: "Lleva tu producto al móvil con una app adaptada a lo que necesitan hacer tus usuarios.",
    },
    en: {
      title: "Custom mobile apps",
      description: "Bring your product to mobile with an app built around what your users need to do.",
    },
  },
  {
    id: "ai-chatbots",
    priceEur: 299,
    priceUsd: 325,
    es: {
      title: "Chatbots con IA",
      description: "Responde a preguntas frecuentes con un asistente que usa la información de tu negocio.",
    },
    en: {
      title: "AI chatbots",
      description: "Answer common questions with an assistant that uses information about your business.",
    },
  },
  {
    id: "business-automation",
    priceEur: 249,
    priceUsd: 270,
    es: {
      title: "Automatizaciones empresariales",
      description: "Conecta tus herramientas y reduce tareas repetitivas como clasificar solicitudes, actualizar datos o enviar avisos.",
    },
    en: {
      title: "Business automation",
      description: "Connect your tools and cut down on repetitive work such as sorting requests, updating records or sending alerts.",
    },
  },
] as const;

const copy = {
  es: {
    intro: "Desarrollo web, móvil e IA para lanzar un producto, atender a tus clientes o reducir el trabajo manual.",
    from: "Desde",
    quote: "Pedir presupuesto",
    quoteFor: "Pedir presupuesto para",
    contactParam: "asunto",
    currencyLocale: "es-ES",
    currencyLabel: "Moneda",
    switchToUsd: "Precios en euros. Cambiar a dólares estadounidenses.",
    switchToEur: "Precios en dólares estadounidenses. Cambiar a euros.",
  },
  en: {
    intro: "Web, mobile and AI development to launch a product, support your customers or cut down on manual work.",
    from: "From",
    quote: "Get a quote",
    quoteFor: "Get a quote for",
    contactParam: "subject",
    currencyLocale: "en-IE",
    currencyLabel: "Currency",
    switchToUsd: "Prices in euros. Switch to US dollars.",
    switchToEur: "Prices in US dollars. Switch to euros.",
  },
};

export default function ServicesSection({ locale }: { locale: Locale }) {
  const [currency, setCurrency] = useState<"EUR" | "USD">("EUR");
  const m = copy[locale];
  const formatPrice = new Intl.NumberFormat(m.currencyLocale, {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
    useGrouping: true,
  });

  return (
    <section className="wrap services-section" id={sectionId(locale, "services")} aria-labelledby="services-title">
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
        {serviceOffers.map(({ id, priceEur, priceUsd, [locale]: { title, description } }) => {
          const price = currency === "EUR" ? priceEur : priceUsd;

          return (
            <li className="service-card" key={id}>
              <div className="service-card-copy">
                <h3>{title}</h3>
                <p>{description}</p>
                <div className="service-card-footer">
                  <p className="service-price"><span>{m.from}</span>{" "}<strong>{formatPrice.format(price)}</strong></p>
                  <a className="service-link" href={`/${locale}/contact/?${m.contactParam}=${encodeURIComponent(title)}`}
                    data-analytics-event="service_quote_click" data-service-id={id}
                    aria-label={`${m.quoteFor} ${title}`}>
                    {m.quote}<Icon name="arrow" />
                  </a>
                </div>
              </div>
              <Image className="service-art" src={`/rebranding/services/${id}.webp`} alt=""
                width={626} height={626} loading="lazy" unoptimized />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
