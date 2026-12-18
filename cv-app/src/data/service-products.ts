import type { Locale } from "@/app/i18n-config";
import type { ServiceProductId } from "@/lib/service-product-pages";

export const serviceProductPrices: Record<ServiceProductId, Record<"EUR" | "USD", number>> = {
  "landing-pages": { EUR: 250, USD: 300 },
  "ai-chatbots": { EUR: 299, USD: 325 },
  "business-automation": { EUR: 249, USD: 270 },
  "mobile-apps": { EUR: 1999, USD: 2200 },
};

export type LandingPageTier = "basic" | "expanded";

export const landingPageTierPrices: Record<LandingPageTier, Record<"EUR" | "USD", number>> = {
  basic: { EUR: 250, USD: 300 },
  expanded: { EUR: 450, USD: 540 },
};

export const landingPageTierCopy: Record<Locale, Record<LandingPageTier, {
  name: string;
  selectedLabel: string;
  summary: string;
  included: string[];
}>> = {
  es: {
    basic: {
      name: "Básico",
      selectedLabel: "Landing page básica",
      summary: "4 secciones · 1 idioma · sin pasarela de pago",
      included: [
        "Una landing page de 4 secciones, en 1 idioma.",
        "Diseño atractivo y adaptado a tu marca.",
        "Estructura y contenido trabajados con criterios de SEO.",
        "Formulario de contacto funcional.",
        "Integración con Google Analytics.",
        "No incluye pasarela de pago.",
      ],
    },
    expanded: {
      name: "Ampliado",
      selectedLabel: "Landing page ampliada",
      summary: "Todo lo básico · Hasta 2 idiomas · 1 pasarela de pago",
      included: [
        "Incluye todo lo descrito en el nivel básico.",
        "Permite hasta 2 idiomas.",
        "Incluye la integración de 1 pasarela de pago.",
      ],
    },
  },
  en: {
    basic: {
      name: "Basic",
      selectedLabel: "Basic landing page",
      summary: "4 sections · 1 language · no payment gateway",
      included: [
        "One landing page with 4 sections, in 1 language.",
        "Attractive design tailored to your brand.",
        "SEO-focused structure and content.",
        "Working contact form.",
        "Google Analytics integration.",
        "Payment gateway not included.",
      ],
    },
    expanded: {
      name: "Expanded",
      selectedLabel: "Expanded landing page",
      summary: "Everything in Basic · Up to 2 languages · 1 payment gateway",
      included: [
        "Includes everything described in the Basic plan.",
        "Supports up to 2 languages.",
        "Includes integration of 1 payment gateway.",
      ],
    },
  },
};

type ProductFaq = { question: string; answer: string };
type ProductCopy = {
  offerTitle: string;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  intro: string;
  includedTitle: string;
  includedIntro: string;
  included: string[];
  scopeTitle: string;
  scopeBody: string;
  faqTitle: string;
  faq: ProductFaq[];
};

export const serviceProductCopy: Record<Locale, Record<ServiceProductId, ProductCopy>> = {
  es: {
    "landing-pages": {
      offerTitle: "Landing page optimizada para SEO",
      metaTitle: "Landing pages optimizadas para SEO | Jesús Rodríguez",
      metaDescription: "Elige una landing page básica de 250 € sin pasarela de pago o una ampliada de 450 € con hasta 2 idiomas y 1 pasarela integrada.",
      headline: "Una página clara para presentar tu oferta y guiar al siguiente paso.",
      intro: "Elige la opción básica de 250 € para captar contactos o la ampliada de 450 €, que añade hasta 2 idiomas y la integración de 1 pasarela de pago.",
      includedTitle: "Qué incluye el nivel seleccionado",
      includedIntro: "Elige entre la landing básica de 250 € y la ampliada de 450 €. El detalle corresponde al nivel activo.",
      included: [],
      scopeTitle: "Una oferta, una página, un recorrido claro",
      scopeBody: "Los dos niveles incluyen una landing page de 4 secciones. El nivel básico es para 1 idioma y no incluye pasarela de pago; el ampliado añade hasta 2 idiomas y la integración de 1 pasarela. Las comisiones del proveedor de pagos no están incluidas. El dominio y el alojamiento los contrata el cliente.",
      faqTitle: "Preguntas frecuentes",
      faq: [
        { question: "¿Qué incluye el nivel básico de 250 €?", answer: "Una landing page de 4 secciones y 1 idioma, con diseño adaptado a tu marca, contenido y estructura SEO, formulario de contacto e integración con Google Analytics. No incluye pasarela de pago." },
        { question: "¿Qué añade el nivel ampliado de 450 €?", answer: "Incluye todo lo descrito en el nivel básico, permite hasta 2 idiomas e integra 1 pasarela de pago. Las tarifas o comisiones del proveedor de pagos no están incluidas." },
        { question: "¿Puedo pedir algo que no aparece en el paquete?", answer: "Sí. Cuéntame qué necesitas y te prepararé un presupuesto a medida para el alcance adicional." },
        { question: "¿Qué ocurre después del pago?", answer: "Me pondré en contacto contigo para empezar y concretar los detalles de la página. El dominio y el alojamiento los contrata el cliente." },
      ],
    },
    "ai-chatbots": {
      offerTitle: "Chatbot con IA",
      metaTitle: "Chatbot con IA para tu negocio | Jesús Rodríguez",
      metaDescription: "Integra un chatbot con IA en tu web, basado en hasta cinco documentos de tu negocio, y deriva consultas a tu email o a un enlace de pago.",
      headline: "Responde preguntas habituales con información de tu negocio.",
      intro: "Un chatbot con IA integrado en tu web y preparado con documentación empresarial para atender consultas y orientar al usuario hacia el siguiente paso.",
      includedTitle: "Qué incluye el chatbot con IA",
      includedIntro: "Una primera versión conectada a tu web y a la información que compartas sobre tu negocio.",
      included: [
        "Integración en tu web actual.",
        "Procesamiento de hasta 5 documentos empresariales para su base de conocimiento.",
        "Derivación de consultas a tu email o a un enlace de pago.",
      ],
      scopeTitle: "Atención conectada con tu negocio",
      scopeBody: "El chatbot se configura con hasta cinco documentos empresariales. Si necesitas más contenido, integraciones o una lógica de atención específica, puedes solicitar un presupuesto a medida.",
      faqTitle: "Preguntas frecuentes",
      faq: [
        { question: "¿Se integra en mi web actual?", answer: "Sí. La oferta incluye la integración del chatbot en tu sitio web actual." },
        { question: "¿Qué información puede utilizar?", answer: "La base de conocimiento puede procesar hasta cinco documentos empresariales que aportes para configurar el servicio." },
        { question: "¿Puede enviar al usuario a pagar o contactar?", answer: "Sí. El alcance incluye derivar consultas a tu email o a un enlace de pago." },
      ],
    },
    "business-automation": {
      offerTitle: "Automatizaciones empresariales",
      metaTitle: "Automatizaciones empresariales | Jesús Rodríguez",
      metaDescription: "Conecta herramientas y automatiza tareas repetitivas. El precio parte de 249 € y se confirma según el proceso y las integraciones necesarias.",
      headline: "Conecta tus herramientas y reduce el trabajo repetitivo.",
      intro: "Diseñamos automatizaciones para procesos concretos de tu negocio: desde clasificar solicitudes y actualizar datos hasta enviar avisos entre tus herramientas.",
      includedTitle: "Qué definimos para automatizar tu proceso",
      includedIntro: "Cada automatización se presupuesta según el proceso, las herramientas implicadas y sus posibilidades de integración.",
      included: [
        "Qué tarea se repite y qué evento inicia el flujo.",
        "Qué datos entran y qué resultado debe producirse.",
        "Qué excepciones requieren revisión o aviso.",
        "Qué accesos, licencias y mantenimiento hacen falta.",
      ],
      scopeTitle: "Una automatización adaptada al proceso",
      scopeBody: "El precio parte de 249 €. Antes de empezar, confirmamos en una propuesta las herramientas, los pasos automatizados, el tratamiento de errores y cualquier coste de proveedores o mantenimiento. No hay un paquete estándar de flujos o conectores.",
      faqTitle: "Preguntas frecuentes",
      faq: [
        { question: "¿Qué tipo de tareas se pueden automatizar?", answer: "Podemos estudiar tareas repetitivas como clasificar solicitudes, actualizar registros o enviar avisos. La viabilidad depende de las herramientas y de las reglas del proceso." },
        { question: "¿El precio de 249 € es cerrado?", answer: "No. Es un precio inicial. El coste final depende del proceso, las integraciones, las excepciones y los requisitos de operación que acordemos." },
        { question: "¿Incluye las licencias y el mantenimiento?", answer: "No necesariamente. Las licencias, suscripciones, monitorización y mantenimiento se detallan por separado en la propuesta cuando sean necesarios." },
      ],
    },
    "mobile-apps": {
      offerTitle: "App a medida",
      metaTitle: "Desarrollo de apps a medida | Jesús Rodríguez",
      metaDescription: "Desarrollo de aplicaciones adaptadas a tus usuarios y a tu negocio. Proyectos desde 1.999 €, con alcance y precio final definidos en una propuesta.",
      headline: "Una app creada alrededor de lo que necesitan hacer tus usuarios.",
      intro: "Convertimos las necesidades de tu producto en una primera versión de aplicación, definiendo las plataformas, funciones y entregas antes de comenzar el desarrollo.",
      includedTitle: "Qué definimos para tu aplicación",
      includedIntro: "El precio parte de 1.999 €. El proyecto se presupuesta según la aplicación que quieras construir; estos son los puntos que concretamos antes de empezar.",
      included: [
        "Plataformas, perfiles de usuario y pantallas de la primera versión.",
        "Funciones e integraciones necesarias para el producto.",
        "Alojamiento, publicación y servicios externos aplicables.",
        "Código, documentación y materiales que se entregarán.",
      ],
      scopeTitle: "Una primera versión con alcance claro",
      scopeBody: "El precio desde 1.999 € no es una tarifa cerrada para cualquier idea. La propuesta describe qué problema resuelve la app, quién la usará, qué funciones tendrá la primera versión y qué se entrega al final.",
      faqTitle: "Preguntas frecuentes",
      faq: [
        { question: "¿El precio desde 1.999 € cubre cualquier app?", answer: "No. Es un punto de partida. El precio final depende de las plataformas, funciones, pantallas, perfiles, integraciones y servicios necesarios." },
        { question: "¿Puede ser una app móvil o web?", answer: "Sí. Definimos las plataformas adecuadas según tus usuarios y el producto. La propuesta indicará dónde funcionará la aplicación." },
        { question: "¿Qué recibiré al terminar?", answer: "La propuesta especifica las entregas, como código, documentación, publicación o despliegue, y los derechos asociados al proyecto." },
      ],
    },
  },
  en: {
    "landing-pages": {
      offerTitle: "SEO-optimised landing page",
      metaTitle: "SEO-optimised landing pages | Jesús Rodríguez",
      metaDescription: "Choose a €250 Basic landing page without a payment gateway, or a €450 Expanded plan with up to 2 languages and 1 integrated gateway.",
      headline: "A clear page for your offer and the next step you want visitors to take.",
      intro: "Choose the €250 Basic plan to generate enquiries, or the €450 Expanded plan, which adds up to 2 languages and integration of 1 payment gateway.",
      includedTitle: "What's included in the selected plan",
      includedIntro: "Choose between the €250 Basic landing page and the €450 Expanded plan. The details shown match the selected plan.",
      included: [],
      scopeTitle: "One offer, one page, a clear path",
      scopeBody: "Both plans include a 4-section landing page. Basic covers 1 language and excludes a payment gateway; Expanded adds up to 2 languages and integration of 1 gateway. Payment provider fees are not included. The client arranges the domain and hosting.",
      faqTitle: "Frequently asked questions",
      faq: [
        { question: "What is included in the €250 Basic plan?", answer: "A 4-section landing page in 1 language, with design tailored to your brand, SEO-focused structure and content, a contact form and Google Analytics integration. It does not include a payment gateway." },
        { question: "What does the €450 Expanded plan add?", answer: "It includes everything in the Basic plan, supports up to 2 languages and includes integration of 1 payment gateway. Payment provider fees or commissions are not included." },
        { question: "Can I request something outside the package?", answer: "Yes. Tell me what you need and I’ll prepare a tailored quote for the additional scope." },
        { question: "What happens after payment?", answer: "I’ll get in touch to get started and confirm the page details with you. The client arranges the domain and hosting." },
      ],
    },
    "ai-chatbots": {
      offerTitle: "AI chatbot",
      metaTitle: "AI chatbot for your business | Jesús Rodríguez",
      metaDescription: "Add an AI chatbot to your website, based on up to five business documents, and route enquiries to your email or a payment link.",
      headline: "Answer common questions using information about your business.",
      intro: "An AI chatbot integrated into your website and prepared with business documents to handle enquiries and guide visitors to the next step.",
      includedTitle: "What the AI chatbot includes",
      includedIntro: "A first version connected to your website and the information you share about your business.",
      included: [
        "Integration into your existing website.",
        "Processing of up to 5 business documents for its knowledge base.",
        "Route enquiries to your email or a payment link.",
      ],
      scopeTitle: "Support connected to your business",
      scopeBody: "The chatbot is set up with up to five business documents. If you need more content, integrations or a specific support flow, ask for a tailored quote.",
      faqTitle: "Frequently asked questions",
      faq: [
        { question: "Can it be added to my current website?", answer: "Yes. This offer includes integration into your existing website." },
        { question: "What information can it use?", answer: "The knowledge base can process up to five business documents that you provide for the setup." },
        { question: "Can it send visitors to payment or contact details?", answer: "Yes. The scope includes routing enquiries to your email or a payment link." },
      ],
    },
    "business-automation": {
      offerTitle: "Business automation",
      metaTitle: "Business process automation | Jesús Rodríguez",
      metaDescription: "Connect tools and automate repetitive work. Pricing starts at €249, with the final scope confirmed based on your process and integrations.",
      headline: "Connect your tools and reduce repetitive work.",
      intro: "We design automations around specific business processes, from sorting enquiries and updating records to sending alerts between your tools.",
      includedTitle: "What we define for your automation",
      includedIntro: "Each automation is quoted based on the process, the tools involved and their integration options.",
      included: [
        "Which task repeats and what starts the workflow.",
        "What data comes in and what result it should produce.",
        "Which exceptions need a review or alert.",
        "Which access, licences and maintenance are required.",
      ],
      scopeTitle: "Automation built around your process",
      scopeBody: "Pricing starts at €249 (or $270). Before work begins, the proposal confirms the tools, automated steps, error handling and any provider or maintenance costs. There is no standard bundle of workflows or connectors.",
      faqTitle: "Frequently asked questions",
      faq: [
        { question: "What kind of tasks can be automated?", answer: "We can assess repetitive work such as sorting enquiries, updating records or sending alerts. Feasibility depends on the tools and process rules." },
        { question: "Is the €249 / $270 starting price fixed?", answer: "No. It is a starting point. The final price depends on the process, integrations, exceptions and operational requirements we agree on." },
        { question: "Are licences and maintenance included?", answer: "Not automatically. Any required licences, subscriptions, monitoring or maintenance will be listed separately in the proposal." },
      ],
    },
    "mobile-apps": {
      offerTitle: "Custom app",
      metaTitle: "Custom app development | Jesús Rodríguez",
      metaDescription: "Build an application around your users and business needs. Projects start at $2,200, with final scope and pricing set in a proposal.",
      headline: "An app designed around what your users need to do.",
      intro: "We turn your product needs into a first version of an application, defining its platforms, features and deliverables before development starts.",
      includedTitle: "What we define for your application",
      includedIntro: "Pricing starts at €1,999 (or $2,200). Each project is quoted for the application you want to build; these are the details we agree before work begins.",
      included: [
        "Platforms, user roles and screens for the first version.",
        "Features and integrations required by the product.",
        "Hosting, publishing and relevant third-party services.",
        "Code, documentation and materials to be handed over.",
      ],
      scopeTitle: "A first release with a clear scope",
      scopeBody: "The €1,999 / $2,200 starting price is not a fixed fee for every app idea. The proposal explains the problem the app solves, who will use it, what the first version includes and what will be delivered.",
      faqTitle: "Frequently asked questions",
      faq: [
        { question: "Does the €1,999 / $2,200 starting price cover any app?", answer: "No. It is a starting point. The final price depends on platforms, features, screens, user roles, integrations and required services." },
        { question: "Can it be a mobile or web app?", answer: "Yes. We define suitable platforms for your users and product. The proposal will state where the app will run." },
        { question: "What will I receive at the end?", answer: "The proposal specifies deliverables such as code, documentation, publishing or deployment, and the rights associated with the project." },
      ],
    },
  },
};

export const serviceProductUi: Record<Locale, {
  back: string;
  backLabel: string;
  includedLabel: string;
  scopeLabel: string;
  priceLabel: string;
  startingPriceLabel: string;
  oneTime: string;
  quotePricingNote: string;
  quoteFollowUp: string;
  currency: string;
  packageLabel: string;
  switchToUsd: string;
  switchToEur: string;
  buy: (product: ServiceProductId) => string;
  buyLandingTier: (tier: LandingPageTier) => string;
  quote: string;
  requestQuote: string;
  afterPayment: string;
  checkoutSuccess: string;
  checkoutCancelled: string;
  checkoutPending: string;
  checkoutUnknown: string;
  checkoutChecking: string;
  invoiceRequest: string;
  invoiceSubmit: string;
  invoiceSending: string;
  invoiceSent: string;
  invoiceDownloadLink: string;
  invoiceError: string;
}> = {
  es: {
    back: "Volver a servicios",
    backLabel: "Volver a la sección de servicios",
    includedLabel: "Incluido en el paquete",
    scopeLabel: "Ver el alcance del proyecto",
    priceLabel: "Precio del paquete",
    startingPriceLabel: "Precio desde",
    oneTime: "Pago único",
    quotePricingNote: "El precio final se confirma en una propuesta según el alcance.",
    quoteFollowUp: "Cuéntame qué necesitas automatizar o construir y prepararé una propuesta.",
    currency: "Moneda",
    packageLabel: "Elige tu paquete",
    switchToUsd: "Precios en euros. Cambiar a dólares estadounidenses.",
    switchToEur: "Precios en dólares estadounidenses. Cambiar a euros.",
    buy: (product) => product === "landing-pages" ? "Contratar landing" : "Contratar chatbot",
    buyLandingTier: (tier) => tier === "basic" ? "Contratar nivel básico" : "Contratar nivel ampliado",
    quote: "Consultar un alcance a medida",
    requestQuote: "Pedir presupuesto",
    afterPayment: "Después del pago, me pondré en contacto contigo para empezar.",
    checkoutSuccess: "Pago completado. Gracias; me pondré en contacto contigo para empezar.",
    checkoutCancelled: "El pago no se completó. Puedes volver a intentarlo o consultarme.",
    checkoutPending: "El pago está en proceso y Stripe todavía no lo ha confirmado.",
    checkoutUnknown: "No hemos podido comprobar el estado del pago ahora. Revisa el correo de Stripe antes de volver a intentarlo.",
    checkoutChecking: "Comprobando el estado del pago…",
    invoiceRequest: "¿Necesitas factura? Añade tus datos fiscales y te la enviaremos por correo.",
    invoiceSubmit: "Solicitar factura",
    invoiceSending: "Creando y enviando la factura…",
    invoiceSent: "Puedes descargar la factura en el siguiente",
    invoiceDownloadLink: "enlace.",
    invoiceError: "No se pudo crear la factura. Inténtalo de nuevo o escríbenos.",
  },
  en: {
    back: "Back to services",
    backLabel: "Return to the services section",
    includedLabel: "Included in the package",
    scopeLabel: "See the project scope",
    priceLabel: "Package price",
    startingPriceLabel: "Starting at",
    oneTime: "One-time payment",
    quotePricingNote: "Final pricing is confirmed in a proposal based on scope.",
    quoteFollowUp: "Tell me what you need to automate or build and I’ll prepare a proposal.",
    currency: "Currency",
    packageLabel: "Choose your plan",
    switchToUsd: "Prices in euros. Switch to US dollars.",
    switchToEur: "Prices in US dollars. Switch to euros.",
    buy: (product) => product === "landing-pages" ? "Get this landing page" : "Get this AI chatbot",
    buyLandingTier: (tier) => tier === "basic" ? "Get the Basic plan" : "Get the Expanded plan",
    quote: "Ask about a tailored scope",
    requestQuote: "Request a quote",
    afterPayment: "After payment, I’ll get in touch to get started.",
    checkoutSuccess: "Payment complete. Thank you; I’ll be in touch to get started.",
    checkoutCancelled: "The payment wasn’t completed. You can try again or get in touch.",
    checkoutPending: "The payment is processing and Stripe hasn’t confirmed it yet.",
    checkoutUnknown: "We couldn’t verify the payment status right now. Check your Stripe email before trying again.",
    checkoutChecking: "Checking payment status…",
    invoiceRequest: "Need an invoice? Add your billing details and we’ll email it to you.",
    invoiceSubmit: "Request invoice",
    invoiceSending: "Creating and sending the invoice…",
    invoiceSent: "You can download the invoice from the following",
    invoiceDownloadLink: "link.",
    invoiceError: "We couldn’t create the invoice. Please try again or contact us.",
  },
};
