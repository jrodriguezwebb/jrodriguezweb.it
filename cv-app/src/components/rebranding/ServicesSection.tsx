"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { Locale } from "@/app/i18n-config";
import { sectionId } from "@/lib/site-sections";
import Icon from "./Icon";
import { getMessages } from "./messages";
import ServicePurchase from "./ServicePurchase";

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
  {
    id: "mobile-apps",
    priceEur: 1999,
    priceUsd: 2200,
    es: {
      title: "Apps a medida",
      description: "Desarrolla una app adaptada a lo que necesitan hacer tus usuarios.",
    },
    en: {
      title: "Custom apps",
      description: "Build an app around what your users need to do.",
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
    checkoutSuccess: "Pago completado. Gracias; nos pondremos en contacto contigo para empezar.",
    checkoutCancelled: "El pago no se completó. Puedes volver a intentarlo desde la tarjeta del servicio o consultarnos.",
    checkoutPending: "El pago está en proceso y Stripe todavía no lo ha confirmado. Te avisaremos cuando se complete.",
    checkoutUnknown: "No hemos podido comprobar el estado del pago ahora. Revisa el correo de Stripe antes de volver a intentarlo.",
    checkoutChecking: "Comprobando el estado del pago…",
    invoiceRequest: "¿Necesitas factura? Añade tus datos fiscales y te la enviaremos por correo.",
    invoiceSubmit: "Solicitar factura",
    invoiceSending: "Creando y enviando la factura…",
    invoiceSent: "Factura creada y enviada a tu correo.",
    invoiceTestSent: "Factura creada en Stripe de pruebas; Stripe no envía correos en modo de prueba. Puedes descargar el PDF aquí.",
    invoiceError: "No se pudo crear la factura. Inténtalo de nuevo o escríbenos.",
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
    checkoutSuccess: "Payment complete. Thank you; we’ll be in touch to get started.",
    checkoutCancelled: "The payment wasn’t completed. You can try again from the service card or contact us.",
    checkoutPending: "The payment is processing and Stripe hasn’t confirmed it yet. We’ll let you know when it completes.",
    checkoutUnknown: "We couldn’t verify the payment status right now. Check your Stripe email before trying again.",
    checkoutChecking: "Checking payment status…",
    invoiceRequest: "Need an invoice? Add your billing details and we’ll email it to you.",
    invoiceSubmit: "Request invoice",
    invoiceSending: "Creating and sending the invoice…",
    invoiceSent: "Invoice created and emailed to you.",
    invoiceTestSent: "Invoice created in Stripe test mode; Stripe doesn’t send emails in test mode. You can download the PDF here.",
    invoiceError: "We couldn’t create the invoice. Please try again or contact us.",
  },
};

export default function ServicesSection({ locale }: { locale: Locale }) {
  const [currency, setCurrency] = useState<"EUR" | "USD">("EUR");
  const [checkoutStatus, setCheckoutStatus] = useState<"success" | "cancelled" | "pending" | "checking" | "unknown" | null>(null);
  const [returnedService, setReturnedService] = useState<string | null>(null);
  const [returnedSessionId, setReturnedSessionId] = useState<string | null>(null);
  const m = copy[locale];
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("checkout") !== "return") return;
    const sessionId = params.get("session_id");
    let serviceId: string | null = null;
    try {
      serviceId = window.sessionStorage.getItem("jrw:stripe:pending-service");
    } catch {
      // Payment verification still works when browser storage is unavailable.
    }
    window.history.replaceState(null, "", `${window.location.pathname}${window.location.hash}`);
    if (!sessionId) {
      setCheckoutStatus("cancelled");
      try { window.sessionStorage.removeItem("jrw:stripe:pending-service"); } catch { /* Optional state only. */ }
      return;
    }

    let active = true;
    setCheckoutStatus("checking");
    fetch(`/api/stripe-checkout-status?session_id=${encodeURIComponent(sessionId)}`, {
      headers: { "X-Requested-With": "XMLHttpRequest" },
    })
      .then(async (response) => {
        if (!response.ok) throw new Error("Could not retrieve checkout status");
        return response.json() as Promise<{ status?: string; paymentStatus?: string }>;
      })
      .then((result) => {
        if (!active) return;
        if (result.status === "complete" && result.paymentStatus === "paid") {
          setCheckoutStatus("success");
          if (serviceOffers.some((offer) => offer.id === serviceId) || serviceId === "stripe-test-product") {
            setReturnedService(serviceId);
            setReturnedSessionId(sessionId);
          }
        }
        else if (result.status === "complete") setCheckoutStatus("pending");
        else setCheckoutStatus("cancelled");
      })
      .catch(() => {
        if (active) setCheckoutStatus("unknown");
      })
      .finally(() => {
        try { window.sessionStorage.removeItem("jrw:stripe:pending-service"); } catch { /* Optional state only. */ }
      });
    return () => { active = false; };
  }, []);
  const formatPrice = new Intl.NumberFormat(m.currencyLocale, {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
    useGrouping: true,
  });
  const showStripeTestProduct = process.env.NEXT_PUBLIC_ENABLE_STRIPE_TEST_PRODUCT === "true";

  return (
    <section className="wrap services-section" id={sectionId(locale, "services")} aria-labelledby="services-title">
      <header className="services-heading">
        <h2 className="section-title" id="services-title">{getMessages(locale).services}</h2>
        <p>{m.intro}</p>
        {checkoutStatus && !(checkoutStatus === "success" && returnedService) && <p className="checkout-notice" role="status">
          {checkoutStatus === "success" ? m.checkoutSuccess
            : checkoutStatus === "pending" ? m.checkoutPending
              : checkoutStatus === "unknown" ? m.checkoutUnknown
              : checkoutStatus === "checking" ? m.checkoutChecking
                : m.checkoutCancelled}
        </p>}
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
                  {id === "landing-pages" || id === "ai-chatbots" ? (
                    <ServicePurchase locale={locale} service={id} title={title} currency={currency} amount={price}
                      checkoutSuccess={returnedService === id} checkoutSessionId={returnedSessionId ?? undefined}
                      invoiceCopy={{ prompt: m.invoiceRequest, submit: m.invoiceSubmit, sending: m.invoiceSending, sent: m.invoiceSent, testSent: m.invoiceTestSent, error: m.invoiceError }} />
                  ) : (
                    <a className="service-link" href={`/${locale}/contact/?${m.contactParam}=${encodeURIComponent(title)}`}
                      data-analytics-event="service_quote_click" data-service-id={id}
                      aria-label={`${m.quoteFor} ${title}`}>
                      {m.quote}<Icon name="arrow" />
                    </a>
                  )}
                </div>
              </div>
              <Image className="service-art" src={`/rebranding/services/${id}.webp`} alt=""
                width={626} height={626} loading="lazy" unoptimized />
            </li>
          );
        })}
        {showStripeTestProduct && (
          <li className="service-card stripe-test-card">
            <div className="service-card-copy">
              <h3>{locale === "es" ? "Producto de prueba Stripe" : "Stripe test product"}</h3>
              <p>{locale === "es" ? "Comprueba el proceso de pago en modo de prueba." : "Try the checkout flow in test mode."}</p>
              <div className="service-card-footer">
                <p className="service-price"><strong>1 €</strong></p>
                <ServicePurchase locale={locale} service="stripe-test-product" title={locale === "es" ? "Producto de prueba Stripe" : "Stripe test product"} currency="EUR" amount={1}
                  checkoutSuccess={returnedService === "stripe-test-product"} checkoutSessionId={returnedSessionId ?? undefined}
                  invoiceCopy={{ prompt: m.invoiceRequest, submit: m.invoiceSubmit, sending: m.invoiceSending, sent: m.invoiceSent, testSent: m.invoiceTestSent, error: m.invoiceError }} />
              </div>
            </div>
            <div className="service-art stripe-test-art" aria-hidden="true"><span>TEST</span><strong>€1</strong></div>
          </li>
        )}
      </ul>
    </section>
  );
}
