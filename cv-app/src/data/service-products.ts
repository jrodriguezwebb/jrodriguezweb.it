import type { Locale } from "@/app/i18n-config";
import type { ServiceProductId } from "@/lib/service-product-pages";

export const serviceProductPrices: Record<ServiceProductId, { EUR: number; USD?: number }> = {
  "landing-pages": { EUR: 250, USD: 300 },
  "ai-chatbots": { EUR: 299, USD: 325 },
  "video-content": { EUR: 250 },
  "business-automation": { EUR: 249, USD: 270 },
  "mobile-apps": { EUR: 1999, USD: 2200 },
};

export const chatbotSubscriptionPlans = [
  { name: "Starter", annualPrice: 99, monthlyMessages: 500, documents: 5 },
  { name: "Business", annualPrice: 199, monthlyMessages: 2000, documents: 15 },
  { name: "Professional", annualPrice: 399, monthlyMessages: 5000, documents: 30 },
  { name: "Enterprise", annualPrice: 799, monthlyMessages: 15000, documents: 100 },
] as const;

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
      scopeBody: "Los dos niveles incluyen una landing page de 4 secciones. El nivel básico es para 1 idioma y no incluye pasarela de pago; el ampliado añade hasta 2 idiomas y la integración de 1 pasarela. Las comisiones del proveedor de pagos no están incluidas. El cliente elige y contrata el dominio y el alojamiento; puedo asesorarle sobre dónde adquirirlos.",
      faqTitle: "Preguntas frecuentes",
      faq: [
        { question: "¿Qué incluye el nivel básico de 250 €?", answer: "Una landing page de 4 secciones y 1 idioma, con diseño adaptado a tu marca, contenido y estructura SEO, formulario de contacto e integración con Google Analytics. No incluye pasarela de pago." },
        { question: "¿Qué añade el nivel ampliado de 450 €?", answer: "Incluye todo lo descrito en el nivel básico, permite hasta 2 idiomas e integra 1 pasarela de pago. Las tarifas o comisiones del proveedor de pagos no están incluidas." },
        { question: "¿Puedo pedir algo que no aparece en el paquete?", answer: "Sí. Cuéntame qué necesitas y te prepararé un presupuesto a medida para el alcance adicional." },
        { question: "¿Quién contrata el dominio y el alojamiento?", answer: "El cliente elige y contrata el dominio y el alojamiento. Puedo asesorarte sobre dónde adquirirlos." },
      ],
    },
    "ai-chatbots": {
      offerTitle: "Nimo Chat",
      metaTitle: "Nimo Chat: chatbot con IA para tu negocio | Jesús Rodríguez",
      metaDescription: "Instalación de Nimo Chat por 299 € y suscripción anual obligatoria desde 99 €, con límites de mensajes y documentos por plan.",
      headline: "Responde preguntas habituales con información de tu negocio.",
      intro: "Nimo Chat se instala en tu web por un pago único de 299 €. Para mantenerlo activo y cubrir su uso, también se necesita una suscripción anual.",
      includedTitle: "Qué incluye la instalación",
      includedIntro: "La instalación cuesta 299 € y cubre la puesta en marcha inicial del chatbot. La suscripción anual se contrata aparte.",
      included: [
        "Integración en tu web actual.",
        "Procesamiento de hasta 5 documentos empresariales para su base de conocimiento.",
        "Derivación de consultas a tu email o a un enlace de pago.",
      ],
      scopeTitle: "Elige un plan anual para usar Nimo Chat",
      scopeBody: "Cada plan incluye alojamiento del chatbot, infraestructura, mantenimiento técnico, almacenamiento de la base de conocimiento y consumo de IA dentro de los límites indicados. La instalación de 299 € es un pago independiente y no cubre el uso continuo.",
      faqTitle: "Preguntas frecuentes",
      faq: [
        { question: "¿Qué cubre el pago único de 299 €?", answer: "Cubre la instalación e integración inicial en tu web y la configuración con hasta cinco documentos empresariales. Para mantener el chatbot activo se necesita, además, un plan anual." },
        { question: "¿Qué incluye la suscripción anual?", answer: "Incluye alojamiento, mantenimiento técnico, almacenamiento de la base de conocimiento y uso de IA dentro del límite de mensajes y documentos del plan elegido." },
        { question: "¿Qué plan puedo elegir?", answer: "Hay cuatro planes anuales, desde Starter hasta Enterprise. Revisa sus límites de mensajes y documentos en la tabla de planes." },
      ],
    },
    "video-content": {
      offerTitle: "Vídeos y contenido para el blog",
      metaTitle: "Creación de vídeos y contenido para blog | Jesús Rodríguez",
      metaDescription: "Paquete mensual de 250 € con cuatro vídeos semanales y una publicación mensual en el blog. La inversión en anuncios no está incluida.",
      headline: "Mantén una presencia constante con vídeos cada semana.",
      intro: "Un paquete mensual de creación de contenido que combina vídeos semanales con una publicación para el blog.",
      includedTitle: "Contenido incluido en el paquete",
      includedIntro: "El paquete cuesta 250 € al mes e incluye estas entregas:",
      included: [
        "4 vídeos cada semana.",
        "1 publicación mensual en el blog.",
        "La inversión en anuncios no está incluida.",
      ],
      scopeTitle: "Creación de contenido mensual",
      scopeBody: "El paquete cuesta 250 € al mes. La inversión en anuncios no está incluida; cualquier presupuesto publicitario se gestiona por separado.",
      faqTitle: "Preguntas frecuentes",
      faq: [
        { question: "¿Cuántos vídeos incluye?", answer: "Incluye cuatro vídeos cada semana." },
        { question: "¿Incluye publicaciones en el blog?", answer: "Sí. Incluye una publicación mensual en el blog." },
        { question: "¿El precio incluye inversión en anuncios?", answer: "No. La inversión en anuncios no está incluida y se gestiona por separado." },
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
        { question: "Who arranges the domain and hosting?", answer: "The client chooses and arranges the domain and hosting. I can advise you on where to buy them." },
      ],
    },
    "ai-chatbots": {
      offerTitle: "Nimo Chat",
      metaTitle: "Nimo Chat: AI chatbot for your business | Jesús Rodríguez",
      metaDescription: "Nimo Chat installation costs €299, plus a required annual subscription from €99 with plan limits for messages and documents.",
      headline: "Answer common questions using information about your business.",
      intro: "Nimo Chat is installed on your website for a one-time €299 fee. An annual subscription is also required to keep it active and cover its usage.",
      includedTitle: "What the installation includes",
      includedIntro: "Installation costs €299 and covers the chatbot's initial setup. The annual subscription is purchased separately.",
      included: [
        "Integration into your existing website.",
        "Processing of up to 5 business documents for its knowledge base.",
        "Route enquiries to your email or a payment link.",
      ],
      scopeTitle: "Choose an annual plan to use Nimo Chat",
      scopeBody: "Each plan includes chatbot hosting, infrastructure, technical maintenance, knowledge-base storage and AI usage within its stated limits. The €299 installation is a separate one-time fee and does not cover ongoing usage.",
      faqTitle: "Frequently asked questions",
      faq: [
        { question: "What does the one-time €299 fee cover?", answer: "It covers the initial installation and website integration, configured with up to five business documents. An annual plan is also required to keep the chatbot active." },
        { question: "What does the annual subscription include?", answer: "It includes hosting, technical maintenance, knowledge-base storage and AI usage within the selected plan's message and document limits." },
        { question: "Which annual plans can I choose from?", answer: "There are four annual plans, from Starter to Enterprise. Compare their message and document limits in the plans table." },
      ],
    },
    "video-content": {
      offerTitle: "Video and blog content",
      metaTitle: "Video and blog content creation | Jesús Rodríguez",
      metaDescription: "A €250 monthly package with four videos each week and one blog post per month. Advertising spend is not included.",
      headline: "Stay visible with fresh videos every week.",
      intro: "A monthly content package that combines weekly videos with a blog post each month.",
      includedTitle: "What's included in the package",
      includedIntro: "The package costs €250 per month and includes:",
      included: [
        "4 videos every week.",
        "1 blog post each month.",
        "Advertising spend is not included.",
      ],
      scopeTitle: "Monthly content creation",
      scopeBody: "The package costs €250 per month. Advertising spend is not included; any advertising budget is handled separately.",
      faqTitle: "Frequently asked questions",
      faq: [
        { question: "How many videos are included?", answer: "The package includes four videos every week." },
        { question: "Are blog posts included?", answer: "Yes. It includes one blog post each month." },
        { question: "Does the price include advertising spend?", answer: "No. Advertising spend is not included and is handled separately." },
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
  installationLabel: string;
  monthlyPriceLabel: string;
  oneTime: string;
  perMonth: string;
  annualPlansTitle: string;
  annualPlansIntro: string;
  perYear: string;
  messagesPerMonth: (count: number) => string;
  maxDocuments: (count: number) => string;
  annualSubscriptionRequired: string;
  askAboutPlan: string;
  requestInformation: string;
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
    installationLabel: "Instalación",
    monthlyPriceLabel: "Plan mensual",
    oneTime: "Pago único",
    perMonth: "al mes",
    annualPlansTitle: "Elige un plan anual",
    annualPlansIntro: "La instalación se paga una sola vez. Para mantener el chatbot activo, se necesita una suscripción anual.",
    perYear: "al año",
    messagesPerMonth: (count) => `${count.toLocaleString("es-ES")} mensajes al mes`,
    maxDocuments: (count) => `Hasta ${count} documentos`,
    annualSubscriptionRequired: "La instalación se paga una sola vez; el uso del chatbot requiere un plan anual.",
    askAboutPlan: "Consultar este plan",
    requestInformation: "Consultar el paquete",
    quotePricingNote: "El precio final se confirma en una propuesta según el alcance.",
    quoteFollowUp: "Cuéntame qué necesitas automatizar o construir y prepararé una propuesta.",
    currency: "Moneda",
    packageLabel: "Elige tu paquete",
    switchToUsd: "Precios en euros. Cambiar a dólares estadounidenses.",
    switchToEur: "Precios en dólares estadounidenses. Cambiar a euros.",
    buy: (product) => product === "landing-pages" ? "Contratar landing" : "Pagar instalación",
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
    installationLabel: "Installation",
    monthlyPriceLabel: "Monthly plan",
    oneTime: "One-time payment",
    perMonth: "per month",
    annualPlansTitle: "Choose an annual plan",
    annualPlansIntro: "The installation is paid once. An annual subscription is required to keep the chatbot active.",
    perYear: "per year",
    messagesPerMonth: (count) => `${count.toLocaleString("en-IE")} messages per month`,
    maxDocuments: (count) => `Up to ${count} documents`,
    annualSubscriptionRequired: "Installation is a one-time fee; chatbot use requires an annual plan.",
    askAboutPlan: "Ask about this plan",
    requestInformation: "Ask about the package",
    quotePricingNote: "Final pricing is confirmed in a proposal based on scope.",
    quoteFollowUp: "Tell me what you need to automate or build and I’ll prepare a proposal.",
    currency: "Currency",
    packageLabel: "Choose your plan",
    switchToUsd: "Prices in euros. Switch to US dollars.",
    switchToEur: "Prices in US dollars. Switch to euros.",
    buy: (product) => product === "landing-pages" ? "Get this landing page" : "Pay installation fee",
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
