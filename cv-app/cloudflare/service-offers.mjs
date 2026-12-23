export const checkoutOffers = {
  "landing-pages": {
    basic: {
      EUR: {
        amount: 25_000,
        name: { es: "Landing page básica", en: "Basic landing page" },
        description: {
          es: "Landing page de 4 secciones en 1 idioma, sin pasarela de pago.",
          en: "A 4-section landing page in 1 language, without a payment gateway.",
        },
      },
      USD: {
        amount: 30_000,
        name: { es: "Landing page básica", en: "Basic landing page" },
        description: {
          es: "Landing page de 4 secciones en 1 idioma, sin pasarela de pago.",
          en: "A 4-section landing page in 1 language, without a payment gateway.",
        },
      },
    },
    expanded: {
      EUR: {
        amount: 45_000,
        name: { es: "Landing page ampliada", en: "Expanded landing page" },
        description: {
          es: "Incluye todo lo básico, hasta 2 idiomas y la integración de 1 pasarela de pago.",
          en: "Includes everything in Basic, up to 2 languages and integration of 1 payment gateway.",
        },
      },
      USD: {
        amount: 54_000,
        name: { es: "Landing page ampliada", en: "Expanded landing page" },
        description: {
          es: "Incluye todo lo básico, hasta 2 idiomas y la integración de 1 pasarela de pago.",
          en: "Includes everything in Basic, up to 2 languages and integration of 1 payment gateway.",
        },
      },
    },
  },
  "ai-chatbots": {
    EUR: { amount: 29_900, name: "AI chatbot", description: { es: "Pago único por el alcance incluido en la oferta inicial.", en: "One-time payment for the scope included in the starter offer." } },
    USD: { amount: 32_500, name: "AI chatbot", description: { es: "Pago único por el alcance incluido en la oferta inicial.", en: "One-time payment for the scope included in the starter offer." } },
  },
  "video-content": {
    EUR: {
      amount: 25_000,
      recurringInterval: "month",
      name: { es: "Vídeos y contenido para el blog", en: "Video and blog content" },
      description: {
        es: "Suscripción mensual para la creación de vídeos y contenido para el blog.",
        en: "Monthly subscription for video and blog content creation.",
      },
    },
  },
};

export function getCheckoutOffer(service, currency, tier) {
  if (!Object.hasOwn(checkoutOffers, service) || !["EUR", "USD"].includes(currency)) return null;
  if (service === "landing-pages") {
    const plans = checkoutOffers[service];
    const selectedTier = tier ?? "basic";
    if (!Object.hasOwn(plans, selectedTier)) return null;
    return Object.hasOwn(plans[selectedTier], currency) ? plans[selectedTier][currency] : null;
  }
  const offers = checkoutOffers[service];
  return Object.hasOwn(offers, currency) ? offers[currency] : null;
}
