"use client";

import { useCallback, useEffect, useId, useRef, useState, type ChangeEvent, type FocusEvent, type FormEvent, type KeyboardEvent } from "react";
import Script from "next/script";
import type { Locale } from "@/app/i18n-config";
import type { LandingPageTier } from "@/data/service-products";
import Icon from "./Icon";
import Modal from "./Modal";
import isoCountryCodes from "../../data/iso-countries.json";

type Service = "landing-pages" | "ai-chatbots" | "video-content";
type InvoiceCopy = { prompt: string; submit: string; sending: string; sent: string; link: string; error: string };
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
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const copy = {
  es: {
    details: "Ver qué incluye",
    landingTitle: "Landing page",
    landingBasicItems: [
      "Una landing page de 4 secciones, en 1 idioma.",
      "Diseño atractivo y adaptado a tu marca.",
      "Estructura y contenido trabajados con criterios de SEO.",
      "Formulario de contacto funcional.",
      "Integración con Google Analytics.",
      "No incluye pasarela de pago.",
    ],
    landingExpandedItems: [
      "Incluye todo lo descrito en el nivel básico.",
      "Permite hasta 2 idiomas.",
      "Incluye la integración de 1 pasarela de pago.",
    ],
    chatbotTitle: "Nimo Chat",
    videoTitle: "Vídeos y contenido para el blog",
    chatbotItems: [
      "Integración en tu web actual.",
      "Procesamiento de hasta 5 documentos empresariales para su base de conocimiento.",
      "Derivación de consultas a tu email o a un enlace de pago.",
    ],
    custom: "Si tu idea requiere más de lo incluido, consúltanos y te prepararemos un presupuesto a medida.",
    chatbotAnnualNote: (price: string) => `Este pago de ${price} cubre la instalación. Para usar Nimo Chat después de la instalación, se requiere una suscripción anual.`,
    videoMonthlySubscription: (price: string) => `Suscripción recurrente de ${price} al mes.`,
    videoSubscriptionNote: "Al continuar, iniciarás un plan mensual de contenido. Stripe mostrará el importe y la frecuencia antes de confirmar.",
    videoSubscribeButton: (price: string) => `Suscribirme · ${price}/mes`,
    videoCheckoutSuccess: (price: string) => `Suscripción activada por ${price} al mes. Gracias; nos pondremos en contacto contigo para empezar.`,
    chatbotPlansLink: "Ver los planes anuales",
    pay: "Pagar ahora",
    payInstallation: "Pagar instalación",
    singlePayment: (price: string) => `Pago único de ${price}`,
    quote: "Consultar presupuesto a medida",
    close: "Cerrar detalles del servicio",
    loading: "Preparando pago…",
    publishableMissing: "Falta configurar la clave pública de Stripe para mostrar el formulario de pago.",
    checkoutReady: "Formulario de pago seguro de Stripe",
    checkoutSuccess: "Pago completado. Gracias; nos pondremos en contacto contigo para empezar.",
    billingName: "Nombre o razón social", billingEmail: "Correo para la factura", billingAddress: "Dirección fiscal",
    billingCity: "Ciudad", billingPostal: "Código postal", billingRegion: "Provincia / región", billingCountry: "País",
    billingTaxId: "NIF / VAT ID (opcional)", invoiceNeed: "¿Necesitas factura?", invoicePrivacy: "Usaremos estos datos únicamente para emitir y enviarte la factura.",
    invalidField: "Completa este campo correctamente.", invalidEmail: "Introduce un correo electrónico válido.", invalidPostal: "Usa solo números en el código postal.",
    countrySearch: "Buscar país por nombre o código…", countryInvalid: "Elige un país de la lista.", countryNoResults: "No se encontraron países.",
    error: "Hubo un problema con el pago. Inténtalo de nuevo o consúltanos para ayudarte.",
  },
  en: {
    details: "See what’s included",
    landingTitle: "Landing page",
    landingBasicItems: [
      "One landing page with 4 sections, in 1 language.",
      "Attractive design tailored to your brand.",
      "SEO-focused structure and content.",
      "Working contact form.",
      "Google Analytics integration.",
      "Payment gateway not included.",
    ],
    landingExpandedItems: [
      "Includes everything described in the Basic plan.",
      "Supports up to 2 languages.",
      "Includes integration of 1 payment gateway.",
    ],
    chatbotTitle: "Nimo Chat",
    videoTitle: "Monthly video and blog content",
    chatbotItems: [
      "Integration into your existing website.",
      "Processing of up to 5 business documents for its knowledge base.",
      "Route enquiries to your email or a payment link.",
    ],
    custom: "If your idea needs more than what’s included, get in touch for a tailored quote.",
    chatbotAnnualNote: (price: string) => `This ${price} payment covers installation. An annual subscription is required to use Nimo Chat after setup.`,
    videoMonthlySubscription: (price: string) => `Monthly subscription of ${price}.`,
    videoSubscriptionNote: "By continuing, you’ll start a monthly content plan. Stripe will show the amount and billing frequency before you confirm.",
    videoSubscribeButton: (price: string) => `Subscribe · ${price}/month`,
    videoCheckoutSuccess: (price: string) => `Subscription active at ${price}/month. Thank you; we’ll be in touch to get started.`,
    chatbotPlansLink: "See annual plans",
    pay: "Pay now",
    payInstallation: "Pay installation fee",
    singlePayment: (price: string) => `One-time payment of ${price}`,
    quote: "Ask for a tailored quote",
    close: "Close service details",
    loading: "Preparing checkout…",
    publishableMissing: "The Stripe publishable key is missing, so checkout cannot be shown.",
    checkoutReady: "Secure Stripe payment form",
    checkoutSuccess: "Payment complete. Thank you; we’ll be in touch to get started.",
    billingName: "Name or company name", billingEmail: "Invoice email", billingAddress: "Billing address",
    billingCity: "City", billingPostal: "Postal code", billingRegion: "State / region", billingCountry: "Country",
    billingTaxId: "Tax ID / VAT ID (optional)", invoiceNeed: "Need an invoice?", invoicePrivacy: "We’ll use these details only to issue and email your invoice.",
    invalidField: "Complete this field correctly.", invalidEmail: "Enter a valid email address.", invalidPostal: "Use numbers only for the postal code.",
    countrySearch: "Search by country name or code…", countryInvalid: "Choose a country from the list.", countryNoResults: "No countries found.",
    error: "There was a problem with the payment. Please try again or contact us for help.",
  },
} as const;

export default function ServicePurchase({
  locale,
  service,
  title,
  currency,
  amount,
  tier,
  buttonLabel,
  autoCheckoutOnOpen = false,
  checkoutSuccess = false,
  checkoutSessionId,
  invoiceCopy,
}: {
  locale: Locale;
  service: Service;
  title: string;
  currency: "EUR" | "USD";
  amount: number;
  tier?: LandingPageTier;
  buttonLabel?: string;
  autoCheckoutOnOpen?: boolean;
  checkoutSuccess?: boolean;
  checkoutSessionId?: string;
  invoiceCopy?: InvoiceCopy;
}) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error" | "success">("idle");
  const [stripeLoaded, setStripeLoaded] = useState(false);
  const [invoiceOpen, setInvoiceOpen] = useState(false);
  const [invoiceStatus, setInvoiceStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [invoiceDownloadUrl, setInvoiceDownloadUrl] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [touchedFields, setTouchedFields] = useState<Record<string, boolean>>({});
  const [invalidFields, setInvalidFields] = useState<Record<string, boolean>>({});
  const [countryCode, setCountryCode] = useState("");
  const [countrySearch, setCountrySearch] = useState("");
  const [countryOpen, setCountryOpen] = useState(false);
  const [countryTouched, setCountryTouched] = useState(false);
  const [activeCountryIndex, setActiveCountryIndex] = useState(0);
  const checkoutContainer = useRef<HTMLDivElement>(null);
  const checkoutInstance = useRef<CheckoutForm | null>(null);
  const checkoutAttempt = useRef(0);
  const countryInput = useRef<HTMLInputElement>(null);
  const id = useId();
  const m = copy[locale];
  const isLanding = service === "landing-pages";
  const isVideo = service === "video-content";
  const heading = isLanding ? m.landingTitle : isVideo ? m.videoTitle : m.chatbotTitle;
  const items = isLanding
    ? tier === "expanded" ? m.landingExpandedItems : m.landingBasicItems
    : isVideo ? [] : m.chatbotItems;
  const contactParam = locale === "es" ? "asunto" : "subject";
  const formattedAmount = new Intl.NumberFormat(locale === "es" ? "es-ES" : "en-IE", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
  const countryNames = new Intl.DisplayNames([locale], { type: "region" });
  const countries = isoCountryCodes
    .map(({ code }) => ({ code, name: countryNames.of(code) ?? code }))
    .sort((a, b) => a.name.localeCompare(b.name, locale));
  const countryListId = `invoice-countries-${id}`;
  const selectedCountry = countries.find(({ code }) => code === countryCode);
  const visibleCountries = countries.filter(({ code, name }) =>
    `${name} ${code}`.toLocaleLowerCase(locale).includes(countrySearch.trim().toLocaleLowerCase(locale)),
  );

  function isInvalid(name: string) {
    return touchedFields[name] === true && invalidFields[name] === true;
  }

  function showFieldError(name: string) {
    return isInvalid(name) ? (name === "email" ? m.invalidEmail : name === "postalCode" ? m.invalidPostal : m.invalidField) : null;
  }

  function validateField(name: string, valid: boolean) {
    setTouchedFields((fields) => ({ ...fields, [name]: true }));
    setInvalidFields((fields) => ({ ...fields, [name]: !valid }));
  }

  function handleFieldBlur(event: FocusEvent<HTMLInputElement>) {
    const { name, value, validity } = event.currentTarget;
    validateField(name, validity.valid && (name !== "email" || emailPattern.test(value)));
  }

  function handleFieldChange(event: ChangeEvent<HTMLInputElement>) {
    const { name, value, validity } = event.currentTarget;
    if (name === "email") setEmail(value);
    if (touchedFields[name]) {
      setInvalidFields((fields) => ({ ...fields, [name]: !(validity.valid && (name !== "email" || emailPattern.test(value))) }));
    }
  }

  function selectCountry(country: (typeof countries)[number]) {
    setCountryCode(country.code);
    setCountrySearch("");
    setCountryOpen(false);
    setCountryTouched(true);
  }

  function handleCountryKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      setCountryOpen(false);
      setCountrySearch("");
      return;
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!countryOpen) setCountryOpen(true);
      setActiveCountryIndex((index) => {
        if (!visibleCountries.length) return 0;
        const direction = event.key === "ArrowDown" ? 1 : -1;
        return (index + direction + visibleCountries.length) % visibleCountries.length;
      });
    }
    if (event.key === "Enter" && countryOpen && visibleCountries.length) {
      event.preventDefault();
      selectCountry(visibleCountries[Math.min(activeCountryIndex, visibleCountries.length - 1)]);
    }
  }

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

  const startCheckout = useCallback(async () => {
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
        body: JSON.stringify({ service, currency, locale, ...(isLanding ? { tier: tier ?? "basic" } : {}) }),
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
  }, [status, publishableKey, stripeLoaded, open, service, currency, locale, tier, isLanding]);

  useEffect(() => {
    if (!autoCheckoutOnOpen || !open || !stripeLoaded || status !== "idle" || checkoutSuccess) return;
    void startCheckout();
  }, [autoCheckoutOnOpen, checkoutSuccess, open, startCheckout, stripeLoaded, status]);

  async function submitInvoiceRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!checkoutSessionId || invoiceStatus === "sending" || invoiceStatus === "sent") return;
    if (!countryCode) {
      setCountryTouched(true);
      countryInput.current?.focus();
      setCountryOpen(true);
      return;
    }
    const formData = new FormData(event.currentTarget);
    const details = Object.fromEntries(formData.entries());
    setInvoiceStatus("sending");
    try {
      const response = await fetch("/api/stripe-invoice-request", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Requested-With": "XMLHttpRequest" },
        body: JSON.stringify({ sessionId: checkoutSessionId, details }),
      });
      const result = await response.json() as { invoicePdf?: string; invoiceUrl?: string };
      if (!response.ok) throw new Error("Invoice request failed");
      const downloadUrl = result.invoicePdf ?? result.invoiceUrl;
      if (!downloadUrl) throw new Error("Invoice download link missing");
      setInvoiceDownloadUrl(downloadUrl);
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
        aria-label={`${buttonLabel ?? m.details}: ${title}`}
        data-analytics-event={autoCheckoutOnOpen ? "service_checkout_start" : "service_details_open"}
        data-service-id={service}
        onClick={() => setOpen(true)}
      >
        <span className="service-trigger-label" aria-hidden="true">{buttonLabel ?? (isVideo ? m.videoSubscribeButton(formattedAmount) : m.details)}<Icon name="arrow" /></span>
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
          <p className="service-dialog-price">{isVideo ? m.videoMonthlySubscription(formattedAmount) : m.singlePayment(formattedAmount)}</p>
          {items.length > 0 && <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>}
          {status === "success" && <p className="checkout-notice" role="status">{isVideo ? m.videoCheckoutSuccess(formattedAmount) : m.checkoutSuccess}</p>}
          {status === "success" && invoiceCopy && checkoutSessionId && (
            <section className="invoice-request">
              {!invoiceOpen && invoiceStatus === "idle" && <button className="service-link" type="button" onClick={() => setInvoiceOpen(true)}>{invoiceCopy.prompt}</button>}
              {invoiceOpen && invoiceStatus !== "sent" && <form className="new-contact-form" onSubmit={submitInvoiceRequest}>
                <h3>{m.invoiceNeed}</h3>
                <p>{invoiceCopy.prompt}</p>
                <p className="dialog-note">{m.invoicePrivacy}</p>
                <label>{m.billingName}<input name="name" autoComplete="name" maxLength={150} required aria-invalid={isInvalid("name") || undefined} aria-describedby={isInvalid("name") ? `invoice-error-name-${id}` : undefined} onBlur={handleFieldBlur} onChange={handleFieldChange} />{showFieldError("name") && <span className="field-error" id={`invoice-error-name-${id}`}>{showFieldError("name")}</span>}</label>
                <label>{m.billingEmail}<input name="email" type="email" autoComplete="email" maxLength={254} pattern="[^\s@]+@[^\s@]+\.[^\s@]{2,}" value={email} required aria-invalid={isInvalid("email") || undefined} aria-describedby={isInvalid("email") ? `invoice-error-email-${id}` : undefined} onBlur={handleFieldBlur} onChange={handleFieldChange} />{showFieldError("email") && <span className="field-error" id={`invoice-error-email-${id}`}>{showFieldError("email")}</span>}</label>
                <label>{m.billingAddress}<input name="line1" autoComplete="address-line1" maxLength={200} required aria-invalid={isInvalid("line1") || undefined} aria-describedby={isInvalid("line1") ? `invoice-error-line1-${id}` : undefined} onBlur={handleFieldBlur} onChange={handleFieldChange} />{showFieldError("line1") && <span className="field-error" id={`invoice-error-line1-${id}`}>{showFieldError("line1")}</span>}</label>
                <div className="contact-fields">
                  <label>{m.billingCity}<input name="city" autoComplete="address-level2" maxLength={100} required aria-invalid={isInvalid("city") || undefined} aria-describedby={isInvalid("city") ? `invoice-error-city-${id}` : undefined} onBlur={handleFieldBlur} onChange={handleFieldChange} />{showFieldError("city") && <span className="field-error" id={`invoice-error-city-${id}`}>{showFieldError("city")}</span>}</label>
                  <label>{m.billingPostal}<input name="postalCode" value={postalCode} autoComplete="postal-code" inputMode="numeric" pattern="[0-9]+" maxLength={20} required aria-invalid={isInvalid("postalCode") || undefined} aria-describedby={isInvalid("postalCode") ? `invoice-error-postal-${id}` : undefined} onBlur={handleFieldBlur} onChange={(event) => {
                    const numericValue = event.currentTarget.value.replace(/[^0-9]/g, "");
                    setPostalCode(numericValue);
                    if (touchedFields.postalCode) setInvalidFields((fields) => ({ ...fields, postalCode: numericValue.length === 0 }));
                  }} />{showFieldError("postalCode") && <span className="field-error" id={`invoice-error-postal-${id}`}>{showFieldError("postalCode")}</span>}</label>
                </div>
                <label>{m.billingRegion}<input name="region" autoComplete="address-level1" maxLength={100} /></label>
                <label className="country-field">{m.billingCountry}
                  <div className="country-combobox">
                    <input ref={countryInput} className="country-search-input" type="text" autoComplete="off" role="combobox" aria-autocomplete="list" aria-expanded={countryOpen} aria-controls={countryOpen ? countryListId : undefined} aria-activedescendant={countryOpen && visibleCountries.length ? `${countryListId}-option-${activeCountryIndex}` : undefined} aria-invalid={countryTouched && !countryCode || undefined} aria-describedby={countryTouched && !countryCode ? `invoice-error-country-${id}` : undefined} value={countryOpen ? countrySearch : selectedCountry ? `${selectedCountry.name} (${selectedCountry.code})` : countrySearch} placeholder={m.countrySearch} onFocus={() => { setCountrySearch(""); setCountryOpen(true); setActiveCountryIndex(0); }} onBlur={() => { setCountryOpen(false); setCountryTouched(true); }} onChange={(event) => { setCountrySearch(event.currentTarget.value); setCountryCode(""); setCountryOpen(true); setActiveCountryIndex(0); }} onKeyDown={handleCountryKeyDown} />
                    {countryOpen && <div className="country-options" id={countryListId} role="listbox">{visibleCountries.length ? visibleCountries.map((country, index) => <button key={country.code} id={`${countryListId}-option-${index}`} type="button" role="option" aria-selected={country.code === countryCode} className={index === activeCountryIndex ? "country-option is-active" : "country-option"} onPointerDown={(event) => event.preventDefault()} onClick={() => selectCountry(country)}><span>{country.name}</span><span className="country-option-code">{country.code}</span></button>) : <p className="country-search-empty" role="status">{m.countryNoResults}</p>}</div>}
                    <input type="hidden" name="country" value={countryCode} />
                  </div>
                  {countryTouched && !countryCode && <span className="field-error" id={`invoice-error-country-${id}`}>{m.countryInvalid}</span>}
                </label>
                <label>{m.billingTaxId}<input name="taxId" maxLength={30} /></label>
                <button className="button button-primary" type="submit" disabled={invoiceStatus === "sending"}>
                  {invoiceStatus === "sending" ? invoiceCopy.sending : invoiceCopy.submit}
                </button>
              </form>}
              {invoiceStatus === "sent" && invoiceDownloadUrl && <p className="checkout-notice" role="status">{invoiceCopy.sent}{" "}<a className="invoice-download-link" href={invoiceDownloadUrl} target="_blank" rel="noreferrer">{invoiceCopy.link}</a></p>}
              {invoiceStatus === "error" && <p className="checkout-error" role="alert">{invoiceCopy.error}</p>}
            </section>
          )}
          {status !== "success" && <p className="dialog-note">{service === "ai-chatbots" ? m.chatbotAnnualNote(formattedAmount) : isVideo ? m.videoSubscriptionNote : m.custom}</p>}
          {status !== "success" && service === "ai-chatbots" && <a className="service-link chatbot-plans-dialog-link"
            href="#chatbot-plans" onClick={() => setOpen(false)}>{m.chatbotPlansLink}</a>}
          <div className="service-dialog-actions">
            {status !== "ready" && status !== "success" && <button className="button button-primary" type="button" onClick={startCheckout}
              disabled={status === "loading" || !publishableKey || !stripeLoaded}>
              {status === "loading" ? m.loading : isLanding ? m.pay : isVideo ? m.videoSubscribeButton(formattedAmount) : m.payInstallation} <Icon name="arrow" />
            </button>}
            {status !== "success" && (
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
