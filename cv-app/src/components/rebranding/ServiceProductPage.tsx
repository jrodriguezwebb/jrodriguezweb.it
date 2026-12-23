"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { Locale } from "@/app/i18n-config";
import {
  chatbotSubscriptionPlans,
  landingPageTierCopy,
  landingPageTierPrices,
  serviceProductCopy,
  serviceProductPrices,
  serviceProductUi,
  type LandingPageTier,
} from "@/data/service-products";
import { serviceProductArtwork, type ServiceProductId } from "@/lib/service-product-pages";
import { sectionHash } from "@/lib/site-sections";
import ContactModalButton from "./ContactModalButton";
import ServicePurchase from "./ServicePurchase";
import Icon from "./Icon";

type CheckoutStatus = "success" | "cancelled" | "pending" | "checking" | "unknown";

export default function ServiceProductPage({ locale, product }: { locale: Locale; product: ServiceProductId }) {
  const [currency, setCurrency] = useState<"EUR" | "USD">("EUR");
  const [landingTier, setLandingTier] = useState<LandingPageTier>("basic");
  const [checkoutStatus, setCheckoutStatus] = useState<CheckoutStatus | null>(null);
  const [checkoutSessionId, setCheckoutSessionId] = useState<string | undefined>();
  const content = serviceProductCopy[locale][product];
  const ui = serviceProductUi[locale];
  const isQuoteProduct = product === "business-automation" || product === "mobile-apps";
  const isMonthlyProduct = product === "video-content";
  const isContactProduct = isQuoteProduct || isMonthlyProduct;
  const landingTierContent = product === "landing-pages" ? landingPageTierCopy[locale][landingTier] : undefined;
  const priceCurrency = isMonthlyProduct ? "EUR" : currency;
  const amount = product === "landing-pages"
    ? landingPageTierPrices[landingTier][priceCurrency]
    : serviceProductPrices[product][priceCurrency] ?? serviceProductPrices[product].EUR;
  const priceFormatter = new Intl.NumberFormat(locale === "es" ? "es-ES" : "en-IE", {
    style: "currency",
    currency: priceCurrency,
    maximumFractionDigits: 0,
  });
  const formattedAmount = priceFormatter.format(amount);
  const formatEurPrice = (value: number) => new Intl.NumberFormat(locale === "es" ? "es-ES" : "en-IE", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);
  const includedItems = landingTierContent?.included ?? content.included;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (product === "landing-pages") {
      setLandingTier(params.get("tier") === "expanded" ? "expanded" : "basic");
    }
    if (params.get("checkout") !== "return") return;

    const sessionId = params.get("session_id");
    window.history.replaceState(null, "", window.location.pathname);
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
          setCheckoutSessionId(sessionId);
        } else if (result.status === "complete") {
          setCheckoutStatus("pending");
        } else {
          setCheckoutStatus("cancelled");
        }
      })
      .catch(() => {
        if (active) setCheckoutStatus("unknown");
      })
      .finally(() => {
        try { window.sessionStorage.removeItem("jrw:stripe:pending-service"); } catch { /* Optional state only. */ }
      });
    return () => { active = false; };
  }, [product]);

  const serviceTitle = content.offerTitle;
  const purchaseTitle = landingTierContent?.selectedLabel ?? serviceTitle;

  return (
    <article data-placement="product" data-service-id={product} data-package-id={product === "landing-pages" ? landingTier : undefined} className={`service-product service-product-${product}`}>
      <div className="wrap">
        <a className="product-back" href={`/${locale}/${sectionHash(locale, "services")}`} aria-label={ui.backLabel}>
          <Icon name="arrow" />{ui.back}
        </a>

        {checkoutStatus && <p className="checkout-notice product-checkout-notice" role="status">
          {checkoutStatus === "success" ? ui.checkoutSuccess
            : checkoutStatus === "pending" ? ui.checkoutPending
              : checkoutStatus === "unknown" ? ui.checkoutUnknown
                : checkoutStatus === "checking" ? ui.checkoutChecking
                  : ui.checkoutCancelled}
        </p>}

        <section className="product-hero" aria-labelledby="product-title">
          <div className="product-hero-copy">
            <p className="product-kind">{serviceTitle}</p>
            <h1 id="product-title">{content.headline}</h1>
            <p className="product-intro">{content.intro}</p>
            <a className="product-hero-link" href="#product-included">
              {isQuoteProduct ? ui.scopeLabel : ui.includedLabel}<Icon name="arrow" />
            </a>
          </div>

          <aside className="product-buy" id="product-purchase" aria-label={`${isQuoteProduct ? ui.startingPriceLabel : isMonthlyProduct ? ui.monthlyPriceLabel : ui.priceLabel}: ${purchaseTitle}`}>
            <div className="product-art-frame">
              <Image src={serviceProductArtwork(product)} alt="" width={626} height={626} priority unoptimized />
            </div>
            <div className="product-buy-copy">
              {product === "landing-pages" && landingTierContent && <div className="product-package-picker">
                <p className="product-package-label" id="product-package-label">{ui.packageLabel}</p>
                <div className="product-package-options" role="group" aria-labelledby="product-package-label">
                  {(["basic", "expanded"] as const).map((tier) => {
                    const tierContent = landingPageTierCopy[locale][tier];
                    const tierPrice = priceFormatter.format(landingPageTierPrices[tier][currency]);
                    return <button
                      key={tier}
                      className="product-package-option"
                      type="button"
                      aria-pressed={landingTier === tier}
                      aria-label={`${tierContent.name}: ${tierPrice}`}
                      data-analytics-event="service_package_select"
                      data-service-id={product}
                      data-package-id={tier}
                      onClick={() => setLandingTier(tier)}
                    >
                      <span>{tierContent.name}</span>
                      <strong>{tierPrice}</strong>
                    </button>;
                  })}
                </div>
              </div>}
              <div className="product-price-heading">
                <p>{landingTierContent?.selectedLabel ?? (isQuoteProduct ? ui.startingPriceLabel : product === "ai-chatbots" ? ui.installationLabel : isMonthlyProduct ? ui.monthlyPriceLabel : ui.priceLabel)}</p>
                <strong>{formattedAmount}</strong>
                <span>{isQuoteProduct ? ui.quotePricingNote : isMonthlyProduct ? ui.perMonth : ui.oneTime}</span>
              </div>
              {landingTierContent && <p className="product-tier-summary">{landingTierContent.summary}</p>}
              {product === "ai-chatbots" && <p className="product-subscription-required">
                {ui.annualSubscriptionRequired}<br /><a href="#chatbot-plans">{ui.annualPlansTitle}</a>
              </p>}
              {!isMonthlyProduct && <div className="services-currency product-currency">
                <span className="services-currency-label">{ui.currency}</span>
                <button
                  className="currency-switch"
                  type="button"
                  role="switch"
                  data-analytics-event="currency_toggle"
                  aria-checked={currency === "USD"}
                  aria-label={currency === "EUR" ? ui.switchToUsd : ui.switchToEur}
                  data-currency={currency}
                  onClick={() => setCurrency(currency === "EUR" ? "USD" : "EUR")}
                >
                  <span className={`currency-option${currency === "EUR" ? " is-active" : ""}`} aria-hidden="true">EUR</span>
                  <span className={`currency-option${currency === "USD" ? " is-active" : ""}`} aria-hidden="true">USD</span>
                  <span className="currency-switch-indicator" aria-hidden="true" />
                </button>
              </div>}
              <div className="product-actions">
                {product === "landing-pages" || product === "ai-chatbots" || product === "video-content" ? (
                  <>
                    <ServicePurchase
                      locale={locale}
                      service={product}
                      title={purchaseTitle}
                      currency={currency}
                      amount={amount}
                      tier={product === "landing-pages" ? landingTier : undefined}
                      buttonLabel={product === "landing-pages" ? ui.buyLandingTier(landingTier) : product === "ai-chatbots" ? ui.buy(product) : undefined}
                      autoCheckoutOnOpen
                      checkoutSuccess={checkoutStatus === "success"}
                      checkoutSessionId={checkoutSessionId}
                      invoiceCopy={product === "video-content" ? undefined : {
                        prompt: ui.invoiceRequest,
                        submit: ui.invoiceSubmit,
                        sending: ui.invoiceSending,
                        sent: ui.invoiceSent,
                        link: ui.invoiceDownloadLink,
                        error: ui.invoiceError,
                      }}
                    />
                    <ContactModalButton locale={locale} className="product-quote" label={product === "video-content" ? ui.requestInformation : ui.quote}
                      subject={serviceTitle} icon={null} />
                  </>
                ) : (
                  <ContactModalButton locale={locale} className="button button-primary product-request-quote"
                    label={isMonthlyProduct ? ui.requestInformation : ui.requestQuote} subject={serviceTitle} icon="arrow" />
                )}
              </div>
              {!isMonthlyProduct && <p className="product-after-payment">{isQuoteProduct ? ui.quoteFollowUp : ui.afterPayment}</p>}
            </div>
          </aside>
        </section>

        <section className="product-included" id="product-included" aria-labelledby="product-included-title">
          <div className="product-included-intro">
            <h2 id="product-included-title">{content.includedTitle}</h2>
            <p>{content.includedIntro}</p>
            <div className="product-scope-note">
              <h3>{content.scopeTitle}</h3>
              <p>{content.scopeBody}</p>
            </div>
          </div>
          <ul className="product-included-list">
            {includedItems.map((item) => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}
          </ul>
        </section>

        {product === "ai-chatbots" && <section className="chatbot-plans" id="chatbot-plans" aria-labelledby="chatbot-plans-title">
          <header className="chatbot-plans-heading">
            <h2 id="chatbot-plans-title">{ui.annualPlansTitle}</h2>
            <p>{ui.annualPlansIntro}</p>
          </header>
          <div className="chatbot-plan-grid">
            {chatbotSubscriptionPlans.map((plan) => (
              <article className="chatbot-plan-card" key={plan.name}>
                <h3>{plan.name}</h3>
                <p className="chatbot-plan-price"><strong>{formatEurPrice(plan.annualPrice)}</strong><span>{ui.perYear}</span></p>
                <ul>
                  <li>{ui.messagesPerMonth(plan.monthlyMessages)}</li>
                  <li>{ui.maxDocuments(plan.documents)}</li>
                </ul>
                <ContactModalButton locale={locale} className="chatbot-plan-link"
                  label={ui.askAboutPlan} subject={`${serviceTitle} — ${plan.name}`} icon="arrow" />
              </article>
            ))}
          </div>
        </section>}

        <section className="product-faq" aria-labelledby="product-faq-title">
          <h2 id="product-faq-title">{content.faqTitle}</h2>
          <div className="product-faq-list">
            {content.faq.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
          {isContactProduct ? (
            <ContactModalButton locale={locale} className="product-final-cta product-final-cta-button"
              label={isMonthlyProduct ? ui.requestInformation : ui.requestQuote} subject={serviceTitle} icon="arrow" />
          ) : (
            <a className="product-final-cta" href="#product-purchase">
              {product === "landing-pages" ? ui.buyLandingTier(landingTier) : ui.buy(product)}
              <Icon name="arrow" />
            </a>
          )}
        </section>
      </div>
    </article>
  );
}
