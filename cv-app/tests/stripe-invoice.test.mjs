import test from "node:test";
import assert from "node:assert/strict";
import worker from "../cloudflare/worker.mjs";

const origin = "https://jrodriguezweb.test";
const sessionId = "cs_test_checkout";
const invoiceId = "in_checkout";
const paymentIntentId = "pi_checkout";
const customerId = "cus_checkout";
const invoiceLinks = {
  invoicePdf: "https://invoice.stripe.test/checkout.pdf",
  invoiceUrl: "https://invoice.stripe.test/checkout",
  testMode: true,
};

function requestInvoice() {
  return worker.fetch(new Request(origin + "/api/stripe-invoice-request", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Origin": origin,
      "X-Requested-With": "XMLHttpRequest",
    },
    body: JSON.stringify({
      sessionId,
      details: {
        name: "Test Customer",
        email: "customer@example.test",
        line1: "Example Street 1",
        city: "Madrid",
        postalCode: "28001",
        country: "ES",
      },
    }),
  }), { STRIPE_SECRET_KEY: "sk_test_mock" });
}

function mockStripe(t, { sendFailure, legacyInvoice, searchVisible = false } = {}) {
  let invoice = legacyInvoice;
  let delivered = 0;
  const calls = [];
  const sentByKey = new Map();
  const originalFetch = globalThis.fetch;
  t.after(() => { globalThis.fetch = originalFetch; });
  globalThis.fetch = async (target, options) => {
    const url = new URL(target);
    assert.equal(url.origin, "https://api.stripe.com");
    const path = url.pathname;
    const key = new Headers(options.headers).get("idempotency-key");
    calls.push({ path, key });
    switch (path) {
      case `/v1/checkout/sessions/${sessionId}`:
        return Response.json({
          status: "complete", payment_status: "paid", mode: "payment",
          metadata: { service: "landing-pages", tier: "basic", locale: "es" },
          currency: "eur", amount_total: 25000, payment_intent: paymentIntentId,
          customer: customerId, customer_details: { email: "customer@example.test" }, livemode: false,
        });
      case `/v1/payment_intents/${paymentIntentId}`:
        return Response.json({
          status: "succeeded", amount_received: 25000, currency: "eur", customer: customerId,
          ...(legacyInvoice ? { invoice: invoiceId } : {}),
        });
      case "/v1/invoices/search":
        return Response.json({
          data: searchVisible && invoice ? [{ ...invoice, status: "draft", metadata: { checkout_session_id: sessionId } }] : [],
        });
      case "/v1/invoice_payments":
        assert.equal(url.searchParams.get("payment[type]"), "payment_intent");
        assert.equal(url.searchParams.get("payment[payment_intent]"), paymentIntentId);
        assert.equal(url.searchParams.get("status"), "paid");
        return Response.json({
          data: invoice?.status === "paid" ? [{
            invoice: invoiceId, status: "paid", payment: { type: "payment_intent", payment_intent: paymentIntentId },
          }] : [],
        });
      case `/v1/customers/${customerId}`:
        assert.equal(invoice?.status, undefined);
        return Response.json({ id: customerId });
      case "/v1/invoices":
        assert.equal(invoice, undefined, "must never recreate an existing invoice");
        invoice = {
          id: invoiceId, customer: customerId, status: "draft",
          metadata: { checkout_session_id: options.body.get("metadata[checkout_session_id]") },
        };
        return Response.json(invoice);
      case "/v1/invoiceitems":
        assert.equal(invoice.status, "draft");
        return Response.json({ id: "ii_checkout" });
      case `/v1/invoices/${invoiceId}/finalize`:
        invoice.status = "open";
        return Response.json(invoice);
      case `/v1/invoices/${invoiceId}/attach_payment`:
        assert.equal(invoice.status, "open");
        assert.equal(options.body.get("payment_intent"), paymentIntentId);
        Object.assign(invoice, { status: "paid", invoice_pdf: invoiceLinks.invoicePdf, hosted_invoice_url: invoiceLinks.invoiceUrl });
        return Response.json(invoice);
      case `/v1/invoices/${invoiceId}`:
        if (options.method === "POST") {
          assert.equal(options.body.get("metadata[checkout_invoice_email_sent]"), "true");
          invoice.metadata.checkout_invoice_email_sent = "true";
        }
        return Response.json(invoice);
      case `/v1/invoices/${invoiceId}/send`:
        assert.equal(invoice.status, "paid");
        assert.equal(key, `invoice-send-${sessionId}`);
        if (sentByKey.has(key)) {
          return Response.json(sentByKey.get(key).payload, { status: sentByKey.get(key).status });
        }
        if (sendFailure === "rate-limit") {
          sendFailure = undefined;
          return Response.json({ error: { type: "rate_limit_error" } }, { status: 429 });
        }
        if (sendFailure === "indeterminate") {
          const failure = { payload: { error: { type: "api_error" } }, status: 500 };
          sentByKey.set(key, failure);
          return Response.json(failure.payload, { status: failure.status });
        }
        delivered += 1;
        sentByKey.set(key, { payload: structuredClone(invoice), status: 200 });
        if (sendFailure === "network") throw new TypeError("Connection closed after Stripe accepted the send");
        return Response.json(invoice);
      default:
        throw new Error("Unexpected Stripe call: " + path);
    }
  };
  return { calls, deliveries: () => delivered };
}

test("retries sending the same paid invoice when Stripe Search has not indexed it", async (t) => {
  const stripe = mockStripe(t, { sendFailure: "rate-limit" });
  assert.equal((await requestInvoice()).status, 502);
  const secondRequest = stripe.calls.length;
  const retried = await requestInvoice();
  assert.equal(retried.status, 200);
  assert.deepEqual(await retried.json(), invoiceLinks);
  assert.deepEqual(stripe.calls.slice(secondRequest).filter(({ key }) => key).map(({ path }) => path), [
    `/v1/invoices/${invoiceId}/send`, `/v1/invoices/${invoiceId}`,
  ]);
  const nextRequest = stripe.calls.length;
  assert.deepEqual(await (await requestInvoice()).json(), invoiceLinks);
  assert.ok(stripe.calls.slice(nextRequest).every(({ key }) => key === null));
  assert.equal(stripe.deliveries(), 1);
});

test("reuses the send key after a lost response and refreshes a stale Search hit", async (t) => {
  const stripe = mockStripe(t, { sendFailure: "network", searchVisible: true });
  assert.equal((await requestInvoice()).status, 502);
  const retried = await requestInvoice();
  assert.equal(retried.status, 200);
  assert.deepEqual(await retried.json(), invoiceLinks);
  assert.equal(stripe.deliveries(), 1);
  assert.equal(stripe.calls.filter(({ path }) => path === `/v1/invoices/${invoiceId}/send`).length, 2);
  assert.equal(stripe.calls.filter(({ path }) => path === "/v1/invoices").length, 1);
});

test("shares the send idempotency key across simultaneous retries", async (t) => {
  const stripe = mockStripe(t, { sendFailure: "rate-limit" });
  assert.equal((await requestInvoice()).status, 502);
  const responses = await Promise.all([requestInvoice(), requestInvoice()]);
  assert.deepEqual(responses.map(({ status }) => status), [200, 200]);
  assert.equal(stripe.deliveries(), 1);
  assert.equal(stripe.calls.filter(({ path }) => path === "/v1/invoices").length, 1);
  assert.equal(stripe.calls.filter(({ path }) => path === `/v1/invoices/${invoiceId}/send`).length, 3);
});

test("keeps an indeterminate Stripe error visible without creating or sending with a new key", async (t) => {
  const stripe = mockStripe(t, { sendFailure: "indeterminate" });
  assert.equal((await requestInvoice()).status, 502);
  assert.equal((await requestInvoice()).status, 502);
  assert.equal(stripe.deliveries(), 0);
  assert.equal(stripe.calls.filter(({ path }) => path === "/v1/invoices").length, 1);
  assert.deepEqual(stripe.calls.filter(({ path }) => path === `/v1/invoices/${invoiceId}/send`).map(({ key }) => key), [
    `invoice-send-${sessionId}`, `invoice-send-${sessionId}`,
  ]);
});

test("preserves download-only behavior for already paid invoices managed outside this checkout", async (t) => {
  const stripe = mockStripe(t, {
    legacyInvoice: {
      id: invoiceId, customer: customerId, status: "paid", metadata: {},
      invoice_pdf: invoiceLinks.invoicePdf, hosted_invoice_url: invoiceLinks.invoiceUrl,
    },
  });
  const response = await requestInvoice();
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), invoiceLinks);
  assert.ok(stripe.calls.every(({ key }) => key === null));
});
