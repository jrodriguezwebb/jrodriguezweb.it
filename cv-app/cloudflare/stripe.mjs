import { jsonResponse, readJsonBody, RequestBodyTooLargeError } from "./http.mjs";
import { checkoutOffers, getCheckoutOffer } from "./service-offers.mjs";

const checkoutReturnPages = {
  "landing-pages": {
    es: "servicios/landing-pages/",
    en: "services/landing-pages/",
  },
  "ai-chatbots": {
    es: "servicios/chatbots-ia/",
    en: "services/ai-chatbots/",
  },
  "video-content": {
    es: "servicios/videos/",
    en: "services/video-content/",
  },
};

export async function createStripeCheckout(request, env) {
  if (request.method !== "POST") {
    return new Response("Method not allowed", {
      status: 405,
      headers: { Allow: "POST", "Cache-Control": "no-store" },
    });
  }
  if (request.headers.get("origin") !== new URL(request.url).origin) {
    return jsonResponse({ error: "invalid_origin" }, 403);
  }
  if (!env.STRIPE_SECRET_KEY) return jsonResponse({ error: "checkout_unavailable" }, 503);

  let body;
  try {
    body = await readJsonBody(request, 2048);
  } catch (error) {
    return jsonResponse({ error: "invalid_request" }, error instanceof RequestBodyTooLargeError ? 413 : 400);
  }

  const service = typeof body?.service === "string" ? body.service : "";
  const currency = typeof body?.currency === "string" ? body.currency : "";
  const locale = typeof body?.locale === "string" ? body.locale : "";
  const tier = typeof body?.tier === "string" ? body.tier : undefined;
  const offer = getCheckoutOffer(service, currency, tier);
  if (!offer || !["es", "en"].includes(locale)) {
    return jsonResponse({ error: "invalid_offer" }, 400);
  }
  const origin = new URL(request.url).origin;
  const form = new URLSearchParams({
    mode: offer.recurringInterval ? "subscription" : "payment",
    ui_mode: "form",
    return_url: `${origin}/${locale}/${checkoutReturnPages[service][locale]}?checkout=return&session_id={CHECKOUT_SESSION_ID}`,
    ...(offer.recurringInterval ? {} : { customer_creation: "always" }),
    locale,
    billing_address_collection: "auto",
    "phone_number_collection[enabled]": "false",
    "automatic_tax[enabled]": "false",
    submit_type: "auto",
    integration_identifier: "custom_embedded_web_0001",
    "line_items[0][quantity]": "1",
    "line_items[0][price_data][currency]": currency.toLowerCase(),
    "line_items[0][price_data][unit_amount]": String(offer.amount),
    "line_items[0][price_data][product_data][name]": typeof offer.name === "string" ? offer.name : offer.name[locale],
    "line_items[0][price_data][product_data][description]": offer.description[locale],
    ...(offer.recurringInterval ? { "line_items[0][price_data][recurring][interval]": offer.recurringInterval } : {}),
    "metadata[service]": service,
    "metadata[locale]": locale,
    ...(service === "landing-pages" ? { "metadata[tier]": tier ?? "basic" } : {}),
  });

  try {
    const response = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`,
        "Stripe-Version": "2026-11-18.endive",
        "Content-Type": "application/x-www-form-urlencoded",
        "Idempotency-Key": crypto.randomUUID(),
      },
      body: form,
    });
    const session = await response.json();
    if (!response.ok || typeof session.client_secret !== "string") {
      console.error(JSON.stringify({ event: "stripe_checkout_failed", status: response.status, type: session?.error?.type }));
      return jsonResponse({ error: "checkout_unavailable" }, 502);
    }
    return jsonResponse({ clientSecret: session.client_secret });
  } catch {
    return jsonResponse({ error: "checkout_unavailable" }, 502);
  }
}

export async function getStripeCheckoutStatus(request, env) {
  if (request.method !== "GET") {
    return new Response("Method not allowed", {
      status: 405,
      headers: { Allow: "GET", "Cache-Control": "no-store" },
    });
  }
  const requestUrl = new URL(request.url);
  const origin = request.headers.get("origin");
  if (
    (origin !== null && origin !== requestUrl.origin) ||
    request.headers.get("sec-fetch-site") === "cross-site" ||
    request.headers.get("x-requested-with") !== "XMLHttpRequest"
  ) {
    return jsonResponse({ error: "invalid_origin" }, 403);
  }
  if (!env.STRIPE_SECRET_KEY) return jsonResponse({ error: "checkout_unavailable" }, 503);

  const sessionId = requestUrl.searchParams.get("session_id") ?? "";
  if (!/^cs_(?:test|live)_[A-Za-z0-9]+$/.test(sessionId)) {
    return jsonResponse({ error: "invalid_session" }, 400);
  }

  try {
    const response = await fetch(`https://api.stripe.com/v1/checkout/sessions/${sessionId}`, {
      headers: { Authorization: `Bearer ${env.STRIPE_SECRET_KEY}` },
    });
    const session = await response.json();
    const service = session?.metadata?.service;
    if (!response.ok || !Object.hasOwn(checkoutOffers, service)) {
      return jsonResponse({ error: "session_unavailable" }, response.status === 404 ? 404 : 502);
    }
    const status = ["complete", "open", "expired"].includes(session.status) ? session.status : "open";
    const paymentStatus = ["paid", "unpaid", "no_payment_required"].includes(session.payment_status)
      ? session.payment_status
      : "unpaid";
    return jsonResponse({ status, paymentStatus });
  } catch {
    return jsonResponse({ error: "session_unavailable" }, 502);
  }
}

export async function createStripeInvoice(request, env) {
  if (request.method !== "POST") return new Response("Method not allowed", { status: 405, headers: { Allow: "POST", "Cache-Control": "no-store" } });
  const origin = request.headers.get("origin");
  if (origin !== new URL(request.url).origin || request.headers.get("sec-fetch-site") === "cross-site" || request.headers.get("x-requested-with") !== "XMLHttpRequest") {
    return jsonResponse({ error: "invalid_origin" }, 403);
  }
  if (!env.STRIPE_SECRET_KEY) return jsonResponse({ error: "invoice_unavailable" }, 503);
  if (/^(?:sk|rk)_live_/.test(env.STRIPE_SECRET_KEY) && env.STRIPE_INVOICING_LIVE_ENABLED !== "true") {
    return jsonResponse({ error: "live_invoicing_disabled" }, 503);
  }

  let body;
  try {
    body = await readJsonBody(request, 8192);
  } catch (error) {
    return jsonResponse({ error: "invalid_request" }, error instanceof RequestBodyTooLargeError ? 413 : 400);
  }
  const sessionId = typeof body?.sessionId === "string" ? body.sessionId : "";
  const d = body?.details;
  if (!/^cs_(?:test|live)_[A-Za-z0-9]+$/.test(sessionId) || !d || typeof d !== "object") return jsonResponse({ error: "invalid_request" }, 400);
  const text = (value, max) => typeof value === "string" ? value.trim().slice(0, max) : "";
  const name = text(d.name, 150), email = text(d.email, 254).toLowerCase();
  const line1 = text(d.line1, 200), city = text(d.city, 100), postalCode = text(d.postalCode, 20);
  const region = text(d.region, 100), countryInput = text(d.country, 80), taxId = text(d.taxId, 30);
  const countryAliases = { spain: "ES", españa: "ES", france: "FR", francia: "FR", germany: "DE", alemania: "DE", italy: "IT", italia: "IT", portugal: "PT", netherlands: "NL", "países bajos": "NL", ireland: "IE", irlanda: "IE", "united states": "US", "estados unidos": "US", usa: "US", "united kingdom": "GB", "reino unido": "GB" };
  const alias = countryInput.toLowerCase();
  const selectedCountryCode = countryInput.match(/\(([A-Za-z]{2})\)$/)?.[1];
  const country = selectedCountryCode ? selectedCountryCode.toUpperCase() : /^[A-Za-z]{2}$/.test(countryInput) ? countryInput.toUpperCase() : Object.hasOwn(countryAliases, alias) ? countryAliases[alias] : "";
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !line1 || !city || !/^\d+$/.test(postalCode) || !country) return jsonResponse({ error: "invalid_billing_details" }, 400);

  const stripe = async (path, params, key) => {
    const response = await fetch(`https://api.stripe.com/v1/${path}`, {
      method: params ? "POST" : "GET",
      headers: { Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`, "Stripe-Version": "2026-11-18.endive", ...(params ? { "Content-Type": "application/x-www-form-urlencoded", "Idempotency-Key": key } : {}) },
      ...(params ? { body: params } : {}),
    });
    const result = await response.json();
    if (!response.ok) {
      const safe = (value) => typeof value === "string" ? value.replace(/[^A-Za-z0-9_.-]/g, "").slice(0, 40) : "unknown";
      const operation = path.split("?")[0].split("/").map((part) => /^(?:cs|pi|in|cus|ii|ch)_[A-Za-z0-9]+$/.test(part) ? "id" : part).join("_");
      const message = typeof result?.error?.message === "string" ? result.error.message : "";
      const hint = /unknown parameter/i.test(message) ? "unknown_parameter"
        : /missing required/i.test(message) ? "missing_parameter"
          : /no such|does not exist/i.test(message) ? "resource_missing"
            : /customer/i.test(message) ? "customer_issue"
              : /payment.?intent/i.test(message) ? "payment_intent_issue"
                : /invoice/i.test(message) ? "invoice_issue"
                  : /currency/i.test(message) ? "currency_issue"
                    : /idempotency/i.test(message) ? "idempotency_issue"
                      : "unclassified";
      const requestId = safe(response.headers.get("request-id"));
      throw new Error(`stripe_${operation}_${response.status}_${safe(result?.error?.type)}_${safe(result?.error?.code)}_${safe(result?.error?.param)}_${hint}_${requestId}`);
    }
    return result;
  };
  const keyFor = (action) => `invoice-${action}-${sessionId}`;
  const invoiceResponse = (invoice, session) => jsonResponse({
    invoicePdf: invoice.invoice_pdf,
    invoiceUrl: invoice.hosted_invoice_url,
    testMode: !session.livemode,
  });

  try {
    const session = await stripe(`checkout/sessions/${sessionId}`);
    const service = session?.metadata?.service;
    const offer = getCheckoutOffer(service, String(session?.currency || "").toUpperCase(), session?.metadata?.tier);
    if (session?.status !== "complete" || session?.payment_status !== "paid" || session?.mode !== "payment" || !offer || !session.payment_intent || !session.amount_total || !session.customer_details?.email) {
      return jsonResponse({ error: "paid_session_required" }, 403);
    }
    const offerName = typeof offer.name === "string"
      ? offer.name
      : offer.name[session?.metadata?.locale === "es" ? "es" : "en"];
    const paymentIntentId = typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent.id;
    const paymentIntent = await stripe(`payment_intents/${paymentIntentId}`);
    if (paymentIntent.status !== "succeeded" || paymentIntent.amount_received !== session.amount_total || paymentIntent.currency !== session.currency) return jsonResponse({ error: "payment_not_verified" }, 403);
    const referenceId = (value) => typeof value === "string" ? value : value && typeof value.id === "string" ? value.id : null;
    const paymentIntentCustomerId = referenceId(paymentIntent.customer);
    let invoiceId = referenceId(paymentIntent.invoice);
    if (!invoiceId) {
      const searchQuery = new URLSearchParams({ query: `metadata['checkout_session_id']:'${sessionId}'`, limit: "2" });
      const priorInvoices = await stripe(`invoices/search?${searchQuery.toString()}`);
      if (!Array.isArray(priorInvoices.data) || priorInvoices.data.length > 1 || priorInvoices.has_more) {
        return jsonResponse({ error: "invoice_match_ambiguous" }, 409);
      }
      if (priorInvoices.data.length) {
        invoiceId = referenceId(priorInvoices.data[0]);
        if (!invoiceId) return jsonResponse({ error: "invoice_match_ambiguous" }, 409);
      }
    }
    if (!invoiceId) {
      // The Search index can lag behind a payment that is already attached.
      const paymentQuery = new URLSearchParams({
        "payment[type]": "payment_intent",
        "payment[payment_intent]": paymentIntentId,
        status: "paid",
        limit: "2",
      });
      const invoicePayments = await stripe(`invoice_payments?${paymentQuery.toString()}`);
      if (!Array.isArray(invoicePayments.data) || invoicePayments.data.length > 1 || invoicePayments.has_more) {
        return jsonResponse({ error: "invoice_match_ambiguous" }, 409);
      }
      if (invoicePayments.data.length) {
        const [invoicePayment] = invoicePayments.data;
        invoiceId = referenceId(invoicePayment.invoice);
        if (!invoiceId || invoicePayment.status !== "paid" || referenceId(invoicePayment.payment?.payment_intent) !== paymentIntentId) {
          return jsonResponse({ error: "invoice_match_ambiguous" }, 409);
        }
      }
    }
    let invoice = invoiceId ? await stripe(`invoices/${invoiceId}`) : null;
    if (invoiceId && invoice?.id !== invoiceId) return jsonResponse({ error: "invoice_match_ambiguous" }, 409);
    const existingCustomerId = referenceId(invoice?.customer) ?? referenceId(session.customer) ?? paymentIntentCustomerId;
    if (!paymentIntentCustomerId || (existingCustomerId && existingCustomerId !== paymentIntentCustomerId)) {
      console.error(JSON.stringify({ event: "stripe_invoice_customer_mismatch", paymentIntentHasCustomer: Boolean(paymentIntentCustomerId) }));
      return jsonResponse({ error: "invoice_customer_mismatch" }, 409);
    }
    if (invoice && invoice.metadata?.checkout_session_id !== sessionId) {
      if (invoice.status === "paid") return invoiceResponse(invoice, session);
      return jsonResponse({ error: "invoice_match_ambiguous" }, 409);
    }
    const customerDetails = new URLSearchParams({
        name, email, "address[line1]": line1, "address[city]": city, "address[postal_code]": postalCode,
        "address[country]": country, ...(region ? { "address[state]": region } : {}),
        "metadata[checkout_session_id]": sessionId,
      });
    if (existingCustomerId && (!invoice || invoice.status === "draft")) {
      await stripe(`customers/${existingCustomerId}`, customerDetails, keyFor("customer"));
    }
    const customer = { id: existingCustomerId ?? paymentIntentCustomerId };
    invoice = invoice ?? await stripe("invoices", new URLSearchParams({
      customer: customer.id, collection_method: "send_invoice", days_until_due: "1", auto_advance: "false",
      currency: session.currency, description: offerName, "metadata[checkout_session_id]": sessionId, "metadata[service]": service,
      ...(taxId ? { "custom_fields[0][name]": "Tax ID / VAT", "custom_fields[0][value]": taxId } : {}),
    }), keyFor("create"));
    if (invoice.status !== "paid") {
      await stripe("invoiceitems", new URLSearchParams({
        customer: customer.id, invoice: invoice.id, amount: String(session.amount_total), currency: session.currency,
        description: offerName,
      }), keyFor("item"));
      if (invoice.status === "draft") await stripe(`invoices/${invoice.id}/finalize`, new URLSearchParams(), keyFor("finalize"));
      invoice = await stripe(`invoices/${invoice.id}/attach_payment`, new URLSearchParams({ payment_intent: paymentIntentId }), keyFor("attach"));
      if (invoice.status !== "paid") return jsonResponse({ error: "invoice_payment_mismatch" }, 502);
    }
    if (invoice.metadata?.checkout_invoice_email_sent === "true") return invoiceResponse(invoice, session);

    // Keep the original key so a retry can replay a successful send after a lost response.
    const sentInvoice = await stripe(`invoices/${invoice.id}/send`, new URLSearchParams(), keyFor("send"));
    try {
      await stripe(`invoices/${invoice.id}`, new URLSearchParams({
        "metadata[checkout_invoice_email_sent]": "true",
      }), keyFor("mark-sent"));
    } catch (error) {
      console.warn(JSON.stringify({ event: "stripe_invoice_email_status_update_failed", reason: error instanceof Error ? error.message : "unknown" }));
    }
    return invoiceResponse(sentInvoice, session);
  } catch (error) {
    console.error(JSON.stringify({ event: "stripe_invoice_request_failed", reason: error instanceof Error ? error.message : "unknown" }));
    return jsonResponse({ error: "invoice_unavailable" }, 502);
  }
}
