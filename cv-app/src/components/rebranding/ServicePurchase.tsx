"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import Script from "next/script";
import type { Locale } from "@/app/i18n-config";
import Icon from "./Icon";
import Modal from "./Modal";

type Service = "landing-pages" | "ai-chatbots" | "stripe-test-product";
type InvoiceCopy = { prompt: string; submit: string; sending: string; sent: string; testSent: string; error: string };
type CheckoutFormConfirmEvent = { source: string; [key: string]: unknown };
type CheckoutForm = {
  mount: (target: HTMLElement) => void;
  destroy: () => void;
  on: (event: "confirm", handler: (event: CheckoutFormConfirmEvent) => void | Promise<void>) => CheckoutForm;
};
type CheckoutActions = {
  confirm: (options: { formConfirmEvent: CheckoutFormConfirmEvent }) => Promise<{ type: "success" } | { type: "error" }>;
};
type CheckoutLoadActionsResult =
  | { type: "success"; actions: CheckoutActions }
  | { type: "error"; error: { message: string } };
type CheckoutFormSdk = {
  createForm: (options: { layout: "expanded" }) => CheckoutForm;
  loadActions: () => Promise<CheckoutLoadActionsResult>;
};
type StripeInstance = {
  initCheckoutFormSdk: (options: {
    clientSecret: string;
    appearance: {
      theme: "stripe";
      variables: {
        colorBackground: string;
        colorText: string;
        colorTextSecondary: string;
        labelColorText: string;
      };
    };
  }) => CheckoutFormSdk;
};

declare global {
  interface Window {
    Stripe?: (publishableKey: string) => StripeInstance;
  }
}

const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY?.trim();

const copy = {
  es: {
    details: "Ver qué incluye",
    landingTitle: "Landing page",
    landingItems: [
      "Diseño atractivo y adaptado a tu marca.",
      "Estructura y contenido optimizados para SEO.",
      "Pasarela de pagos y formulario de contacto funcionales.",
      "Integración con Google Analytics.",
    ],
    chatbotTitle: "Chatbot con IA",
    chatbotItems: [
      "Integración en tu web actual.",
      "Procesamiento de hasta 5 documentos empresariales para su base de conocimiento.",
      "Derivación de consultas a tu email o a un enlace de pago.",
    ],
    testTitle: "Producto de prueba Stripe",
    testItems: ["Pago de 1 € en modo de prueba para comprobar el flujo de Stripe. No se realizará un cargo real."],
    custom: "Si tu idea requiere más de lo incluido, consúltanos y te prepararemos un presupuesto a medida.",
    pay: "Pagar ahora",
    singlePayment: (price: string) => `Pago único de ${price}`,
    quote: "Consultar presupuesto a medida",
    close: "Cerrar detalles del servicio",
    loading: "Preparando pago…",
    publishableMissing: "Falta configurar la clave pública de Stripe para mostrar el formulario de pago.",
    checkoutReady: "Formulario de pago seguro de Stripe",
    checkoutSuccess: "Pago completado. Gracias; nos pondremos en contacto contigo para empezar.",
    billingName: "Nombre o razón social", billingEmail: "Correo para la factura", billingAddress: "Dirección fiscal",
    billingCity: "Ciudad", billingPostal: "Código postal", billingRegion: "Provincia / región", billingCountry: "País (código de 2 letras, ej. ES)",
    billingTaxId: "NIF / VAT ID (opcional)", invoiceNeed: "¿Necesitas factura?", invoicePrivacy: "Usaremos estos datos únicamente para emitir y enviarte la factura.",
    error: "Hubo un problema con el pago. Inténtalo de nuevo o consúltanos para ayudarte.",
  },
  en: {
    details: "See what’s included",
    landingTitle: "Landing page",
    landingItems: [
      "Attractive design tailored to your brand.",
      "SEO-optimised structure and content.",
      "Working payment gateway and contact form.",
      "Google Analytics integration.",
    ],
    chatbotTitle: "AI chatbot",
    chatbotItems: [
      "Integration into your existing website.",
      "Processing of up to 5 business documents for its knowledge base.",
      "Route enquiries to your email or a payment link.",
    ],
    testTitle: "Stripe test product",
    testItems: ["€1 payment in Stripe test mode to check the checkout flow. No real charge will be made."],
    custom: "If your idea needs more than what’s included, get in touch for a tailored quote.",
    pay: "Pay now",
    singlePayment: (price: string) => `One-time payment of ${price}`,
    quote: "Ask for a tailored quote",
    close: "Close service details",
    loading: "Preparing checkout…",
    publishableMissing: "The Stripe publishable key is missing, so checkout cannot be shown.",
    checkoutReady: "Secure Stripe payment form",
    checkoutSuccess: "Payment complete. Thank you; we’ll be in touch to get started.",
    billingName: "Name or company name", billingEmail: "Invoice email", billingAddress: "Billing address",
    billingCity: "City", billingPostal: "Postal code", billingRegion: "State / region", billingCountry: "Country (2-letter code, e.g. ES)",
    billingTaxId: "Tax ID / VAT ID (optional)", invoiceNeed: "Need an invoice?", invoicePrivacy: "We’ll use these details only to issue and email your invoice.",
    error: "There was a problem with the payment. Please try again or contact us for help.",
  },
} as const;

export default function ServicePurchase({
  locale,
  service,
  title,
  currency,
  amount,
  checkoutSuccess = false,
  checkoutSessionId,
  invoiceCopy,
}: {
  locale: Locale;
  service: Service;
  title: string;
  currency: "EUR" | "USD";
  amount: number;
  checkoutSuccess?: boolean;
  checkoutSessionId?: string;
  invoiceCopy?: InvoiceCopy;
}) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error" | "success">("idle");
  const [stripeLoaded, setStripeLoaded] = useState(false);
  const [invoiceOpen, setInvoiceOpen] = useState(false);
  const [invoiceStatus, setInvoiceStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [invoiceUrl, setInvoiceUrl] = useState<string | null>(null);
  const [invoiceTestMode, setInvoiceTestMode] = useState(false);
  const checkoutContainer = useRef<HTMLDivElement>(null);
  const checkoutInstance = useRef<CheckoutForm | null>(null);
  const checkoutAttempt = useRef(0);
  const id = useId();
  const m = copy[locale];
  const isTestProduct = service === "stripe-test-product";
  const isLanding = service === "landing-pages";
  const heading = isTestProduct ? m.testTitle : isLanding ? m.landingTitle : m.chatbotTitle;
  const items = isTestProduct ? m.testItems : isLanding ? m.landingItems : m.chatbotItems;
  const contactParam = locale === "es" ? "asunto" : "subject";
  const formattedAmount = new Intl.NumberFormat(locale === "es" ? "es-ES" : "en-IE", {
    style: "currency",
    currency: isTestProduct ? "EUR" : currency,
    maximumFractionDigits: 0,
  }).format(amount);

  useEffect(() => {
    if (!checkoutSuccess) return;
    setOpen(true);
    setStatus("success");
  }, [checkoutSuccess]);

  useEffect(() => {
    if (open) return;
    checkoutAttempt.current += 1;
    checkoutInstance.current?.destroy();
    checkoutInstance.current = null;
    checkoutContainer.current?.replaceChildren();
    setStatus("idle");
  }, [open]);

  async function startCheckout() {
    if (status === "loading" || status === "ready" || !publishableKey || !stripeLoaded || !checkoutContainer.current) return;
    const attempt = ++checkoutAttempt.current;
    checkoutInstance.current?.destroy();
    checkoutInstance.current = null;
    checkoutContainer.current.replaceChildren();
    setStatus("loading");
    try { window.sessionStorage.setItem("jrw:stripe:pending-service", service); } catch { /* Optional return-to-modal state. */ }
    try {
      const response = await fetch("/api/stripe-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ service, currency, locale }),
      });
      const result = await response.json() as { clientSecret?: string };
      if (!response.ok || !result.clientSecret || !window.Stripe) {
        throw new Error("Invalid checkout response");
      }
      if (attempt !== checkoutAttempt.current || !open) return;
      const stripe = window.Stripe(publishableKey);
      const checkout = stripe.initCheckoutFormSdk({
        clientSecret: result.clientSecret,
        appearance: {
          theme: "stripe",
          variables: {
            colorBackground: "#071329",
            colorText: "#f5f7fb",
            colorTextSecondary: "#f5f7fb",
            labelColorText: "#f5f7fb",
          },
        },
      });
      const form = checkout.createForm({ layout: "expanded" });
      if (attempt !== checkoutAttempt.current || !open) {
        form.destroy();
        return;
      }
      checkoutInstance.current = form;
      form.mount(checkoutContainer.current);
      const actionsResult = await checkout.loadActions();
      if (actionsResult.type !== "success") throw new Error(actionsResult.error.message);
      if (attempt !== checkoutAttempt.current || !open) {
        form.destroy();
        if (checkoutInstance.current === form) checkoutInstance.current = null;
        return;
      }
      form.on("confirm", async (event) => {
        try {
          const confirmation = await actionsResult.actions.confirm({ formConfirmEvent: event });
          if (confirmation.type === "error" && attempt === checkoutAttempt.current) setStatus("error");
        } catch {
          if (attempt === checkoutAttempt.current) setStatus("error");
        }
      });
      setStatus("ready");
    } catch {
      if (attempt === checkoutAttempt.current) setStatus("error");
    }
  }

  async function submitInvoiceRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!checkoutSessionId || invoiceStatus === "sending" || invoiceStatus === "sent") return;
    const formData = new FormData(event.currentTarget);
    const details = Object.fromEntries(formData.entries());
    setInvoiceStatus("sending");
    try {
      const response = await fetch("/api/stripe-invoice-request", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Requested-With": "XMLHttpRequest" },
        body: JSON.stringify({ sessionId: checkoutSessionId, details }),
      });
      const result = await response.json() as { invoicePdf?: string; testMode?: boolean };
      if (!response.ok) throw new Error("Invoice request failed");
      setInvoiceUrl(result.invoicePdf ?? null);
      setInvoiceTestMode(result.testMode === true);
      setInvoiceStatus("sent");
    } catch {
      setInvoiceStatus("error");
    }
  }

  return (
    <>
      <button
        className="service-link service-dialog-trigger"
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={`service-dialog-${id}`}
        aria-label={`${m.details}: ${title}`}
        data-analytics-event="service_details_open"
        data-service-id={service}
        onClick={() => setOpen(true)}
      >
        <span className="service-trigger-label" aria-hidden="true">{m.details}<Icon name="arrow" /></span>
      </button>
      <Modal id={`service-dialog-${id}`} open={open} onClose={() => setOpen(false)}
        labelledBy={`service-dialog-title-${id}`} className="topic-dialog service-dialog">
        {open && publishableKey && <Script src="https://js.stripe.com/endive/stripe.js" strategy="afterInteractive" onReady={() => setStripeLoaded(true)} />}
        <button type="button" className="dialog-close" onClick={() => setOpen(false)} aria-label={m.close}>
          <Icon name="close" />
        </button>
        <div className="service-dialog-scroll">
          <p className="dialog-status">{heading}</p>
          <h2 id={`service-dialog-title-${id}`}>{title}</h2>
          <p className="service-dialog-price">{m.singlePayment(formattedAmount)}</p>
          {status === "success" && <p className="checkout-notice" role="status">{m.checkoutSuccess}</p>}
          {status === "success" && invoiceCopy && checkoutSessionId && (
            <section className="invoice-request">
              {!invoiceOpen && invoiceStatus === "idle" && <button className="service-link" type="button" onClick={() => setInvoiceOpen(true)}>{invoiceCopy.prompt}</button>}
              {invoiceOpen && invoiceStatus !== "sent" && <form className="new-contact-form" onSubmit={submitInvoiceRequest}>
                <h3>{m.invoiceNeed}</h3>
                <p>{invoiceCopy.prompt}</p>
                <p className="dialog-note">{m.invoicePrivacy}</p>
                <label>{m.billingName}<input name="name" autoComplete="name" maxLength={150} required /></label>
                <label>{m.billingEmail}<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
                <label>{m.billingAddress}<input name="line1" autoComplete="address-line1" maxLength={200} required /></label>
                <div className="contact-fields">
                  <label>{m.billingCity}<input name="city" autoComplete="address-level2" maxLength={100} required /></label>
                  <label>{m.billingPostal}<input name="postalCode" autoComplete="postal-code" maxLength={20} required /></label>
                </div>
                <label>{m.billingRegion}<input name="region" autoComplete="address-level1" maxLength={100} /></label>
                <label>{m.billingCountry}<input name="country" autoComplete="country-name" maxLength={80} required /></label>
                <label>{m.billingTaxId}<input name="taxId" maxLength={30} /></label>
                <button className="button button-primary" type="submit" disabled={invoiceStatus === "sending"}>
                  {invoiceStatus === "sending" ? invoiceCopy.sending : invoiceCopy.submit}
                </button>
              </form>}
              {invoiceStatus === "sent" && <p className="checkout-notice" role="status">{invoiceTestMode ? invoiceCopy.testSent : invoiceCopy.sent}{invoiceUrl && <> <a href={invoiceUrl} target="_blank" rel="noreferrer">PDF</a></>}</p>}
              {invoiceStatus === "error" && <p className="checkout-error" role="alert">{invoiceCopy.error}</p>}
            </section>
          )}
          <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
          {!isTestProduct && <p className="dialog-note">{m.custom}</p>}
          <div className="service-dialog-actions">
            {status !== "ready" && status !== "success" && <button className="button button-primary" type="button" onClick={startCheckout}
              disabled={status === "loading" || !publishableKey || !stripeLoaded}>
              {status === "loading" ? m.loading : m.pay} <Icon name="arrow" />
            </button>}
            {!isTestProduct && (
              <a className="service-link" href={`/${locale}/contact/?${contactParam}=${encodeURIComponent(title)}`}>
                {m.quote}
              </a>
            )}
          </div>
          {!publishableKey && <p role="status" className="checkout-error">{m.publishableMissing}</p>}
          {status === "ready" && <p className="checkout-ready-label">{m.checkoutReady}</p>}
          {status !== "success" && <div ref={checkoutContainer} className="stripe-checkout-container" />}
          {status === "error" && <p role="alert" className="checkout-error">{m.error}</p>}
        </div>
      </Modal>
    </>
  );
}
