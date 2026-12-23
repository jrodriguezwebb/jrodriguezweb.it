import { handleNimoChatRequest } from "./nimo-chat.mjs";
import { createStripeCheckout, getStripeCheckoutStatus, createStripeInvoice } from "./stripe.mjs";
import { getYouTubeContent } from "./youtube.mjs";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "www.jrodriguezweb.it" || (url.hostname === "jrodriguezweb.it" && url.protocol === "http:")) {
      url.protocol = "https:";
      url.hostname = "jrodriguezweb.it";
      url.port = "";
      return Response.redirect(url.toString(), 301);
    }
    if (url.pathname === "/api/youtube-videos") {
      if (request.method !== "GET") {
        return new Response("Method not allowed", {
          status: 405,
          headers: { Allow: "GET", "Cache-Control": "no-store" },
        });
      }
      return getYouTubeContent(request);
    }
    if (url.pathname === "/api/stripe-checkout") return createStripeCheckout(request, env);
    if (url.pathname === "/api/stripe-checkout-status") return getStripeCheckoutStatus(request, env);
    if (url.pathname === "/api/stripe-invoice-request") return createStripeInvoice(request, env);
    if (url.pathname === "/api/chat") return handleNimoChatRequest(request, env);

    return env.ASSETS.fetch(request);
  },
};
