import type { Metadata } from "next";

import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import type { Locale } from "@/app/i18n-config";
import { pageMetadata } from "@/lib/site-seo";

type LegalSlug = "aviso-legal" | "politica-de-privacidad" | "politica-de-cookies";
type LegalSection = { id: string; title: string; body: ReactNode };
type LegalPageData = {
  title: string;
  description: string;
  intro: string;
  eyebrow: string;
  updated: string;
  contentsLabel: string;
  relatedLabel: string;
  sections: LegalSection[];
};

const legalPages: Record<LegalSlug, Record<Locale, LegalPageData>> = {
  "aviso-legal": {
    es: {
      title: "Aviso legal",
      description: "Titularidad y condiciones de uso de jrodriguezweb.it.",
      intro: "Información sobre quién administra este sitio y las condiciones aplicables a su uso.",
      eyebrow: "LSSI-CE",
      updated: "14 de diciembre de 2026",
      contentsLabel: "En esta página",
      relatedLabel: "Información legal relacionada",
      sections: [
        { id: "titular", title: "Datos del titular", body: <><p>Este sitio web pertenece a:</p><dl><div><dt>Titular</dt><dd>Jesús Alfredo Rodríguez Pérez</dd></div><div><dt>NIF</dt><dd>72917690P</dd></div><div><dt>Domicilio</dt><dd>Calle Tierra, 7, 47009 Valladolid, España</dd></div><div><dt>Correo electrónico</dt><dd><a href="mailto:jrodriguezweb.it@gmail.com">jrodriguezweb.it@gmail.com</a></dd></div></dl></> },
        { id: "objeto", title: "Objeto y aceptación", body: <><p>Este aviso establece las condiciones generales de acceso y navegación por jrodriguezweb.it. Al utilizar el sitio, aceptas estas condiciones y te comprometes a respetar la normativa aplicable y los derechos de otras personas.</p><p>El titular puede actualizar contenidos, funciones o estas condiciones para reflejar cambios del sitio o de la normativa. La versión vigente estará disponible en esta página.</p></> },
        { id: "uso", title: "Uso del sitio", body: <><p>Utiliza el sitio de forma lícita y responsable. No debes interferir en su funcionamiento, intentar acceder sin autorización a sus sistemas, introducir código dañino ni usar sus contenidos para vulnerar derechos de terceros.</p><p>La información sobre software, inteligencia artificial y tecnología se ofrece con fines divulgativos y profesionales generales. No sustituye una evaluación específica de las circunstancias de cada proyecto.</p></> },
        { id: "propiedad", title: "Propiedad intelectual e industrial", body: <p>Los textos, diseños, código, marcas e imágenes originales publicados en el sitio están protegidos por la normativa aplicable. Pertenecen al titular o se muestran con autorización de sus titulares. No se permite reproducirlos o explotarlos fuera de los límites legales sin autorización. Las marcas y materiales de terceros siguen perteneciendo a quienes correspondan.</p> },
        { id: "responsabilidad", title: "Responsabilidad", body: <p>Se procura mantener la información clara y actualizada, pero el titular no garantiza que esté libre de errores o que el sitio permanezca disponible sin interrupciones. El titular no responde por daños derivados de incidencias técnicas ajenas a su control ni por decisiones basadas únicamente en información general publicada aquí, dentro de los límites permitidos por la ley.</p> },
        { id: "enlaces", title: "Enlaces externos", body: <p>El sitio puede enlazar a servicios o páginas de terceros, incluidos servicios de vídeo y redes sociales. El titular no controla sus contenidos ni sus políticas y no asume responsabilidad por ellos. Consulta las condiciones y políticas del proveedor externo antes de utilizar esos servicios.</p> },
        { id: "datos-cookies", title: "Datos personales y cookies", body: <p>El tratamiento de datos personales se explica en la <a href="/es/politica-de-privacidad/">Política de privacidad</a>. La información sobre almacenamiento local, cookies y preferencias se recoge en la <a href="/es/politica-de-cookies/">Política de cookies</a>.</p> },
        { id: "ley", title: "Legislación aplicable", body: <p>Este aviso se rige por la legislación española. Las controversias se resolverán ante los juzgados y tribunales que correspondan conforme a la normativa aplicable, incluidas las reglas de protección de consumidores cuando sean pertinentes.</p> },
      ],
    },
    en: {
      title: "Legal notice",
      description: "Ownership and terms of use for jrodriguezweb.it.",
      intro: "Information about who operates this website and the terms that apply to its use.",
      eyebrow: "LSSI-CE",
      updated: "14 December 2026",
      contentsLabel: "On this page",
      relatedLabel: "Related legal information",
      sections: [
        { id: "titular", title: "Website owner", body: <><p>This website is operated by:</p><dl><div><dt>Owner</dt><dd>Jesús Alfredo Rodríguez Pérez</dd></div><div><dt>Spanish tax ID (NIF)</dt><dd>72917690P</dd></div><div><dt>Address</dt><dd>Calle Tierra, 7, 47009 Valladolid, Spain</dd></div><div><dt>Email</dt><dd><a href="mailto:jrodriguezweb.it@gmail.com">jrodriguezweb.it@gmail.com</a></dd></div></dl></> },
        { id: "objeto", title: "Purpose and acceptance", body: <><p>This notice sets out the general terms for accessing and browsing jrodriguezweb.it. By using the website, you accept these terms and agree to follow applicable law and respect other people’s rights.</p><p>The owner may update website content, features or these terms to reflect changes to the site or the law. The current version will remain available on this page.</p></> },
        { id: "uso", title: "Use of the website", body: <><p>Use the website lawfully and responsibly. You must not disrupt its operation, attempt unauthorised access to its systems, introduce harmful code or use its content to infringe another person’s rights.</p><p>Information about software, artificial intelligence and technology is provided for general educational and professional purposes. It does not replace an assessment of the circumstances of a specific project.</p></> },
        { id: "propiedad", title: "Intellectual property", body: <p>Original text, design, code, marks and images published on this website are protected by applicable law. They belong to the owner or are displayed with permission from their owners. They may not be reproduced or commercially exploited beyond legal exceptions without permission. Third-party marks and material remain the property of their respective owners.</p> },
        { id: "responsabilidad", title: "Liability", body: <p>Reasonable care is taken to keep information clear and up to date, but the owner does not guarantee that it is error-free or that the website will be available without interruption. Within the limits allowed by law, the owner is not responsible for harm caused by technical issues outside their control or decisions based only on general information published here.</p> },
        { id: "enlaces", title: "External links", body: <p>This website may link to third-party services and websites, including video and social media services. The owner does not control their content or policies and accepts no responsibility for them. Review a provider’s terms and policies before using its service.</p> },
        { id: "datos-cookies", title: "Personal data and cookies", body: <p>Personal data processing is explained in the <a href="/en/politica-de-privacidad/">Privacy policy</a>. Information about local storage, cookies and consent preferences is available in the <a href="/en/politica-de-cookies/">Cookie policy</a>.</p> },
        { id: "ley", title: "Applicable law", body: <p>This notice is governed by Spanish law. Disputes will be heard by the courts with jurisdiction under applicable rules, including consumer protection rules where relevant.</p> },
      ],
    },
  },
  "politica-de-privacidad": {
    es: {
      title: "Política de privacidad",
      description: "Información sobre el tratamiento de datos personales en jrodriguezweb.it.",
      intro: "Aquí se explica qué datos pueden tratarse al visitar el sitio, contactar con el titular o usar sus funciones opcionales.",
      eyebrow: "RGPD · LOPDGDD",
      updated: "14 de diciembre de 2026",
      contentsLabel: "En esta página",
      relatedLabel: "Información legal relacionada",
      sections: [
        { id: "responsable", title: "Responsable del tratamiento", body: <dl><div><dt>Responsable</dt><dd>Jesús Alfredo Rodríguez Pérez</dd></div><div><dt>NIF</dt><dd>72917690P</dd></div><div><dt>Domicilio</dt><dd>Calle Tierra, 7, 47009 Valladolid, España</dd></div><div><dt>Contacto</dt><dd><a href="mailto:jrodriguezweb.it@gmail.com">jrodriguezweb.it@gmail.com</a></dd></div></dl> },
        { id: "principios", title: "Criterios de privacidad", body: <><ul><li>Se limita el tratamiento a las funciones descritas en esta política.</li><li>La analítica y el contenido externo se mantienen desactivados hasta que los autorices.</li><li>El formulario de contacto utiliza Web3Forms cuando el servicio está configurado.</li><li>No se adoptan decisiones automatizadas con efectos jurídicos sobre las personas visitantes.</li></ul></> },
        { id: "tratamientos", title: "Tratamientos de datos", body: <><h3>Mensajes de contacto</h3><p>El formulario solicita nombre, correo electrónico, asunto y mensaje. Cuando Web3Forms está configurado, al enviar el formulario estos datos se transmiten al proveedor para entregarlos al titular. El titular trata los datos para responder y, cuando corresponda, atender una consulta sobre un servicio o proyecto.</p><p>La base jurídica será la aplicación de medidas precontractuales solicitadas por la persona interesada cuando se trate de una posible contratación, o el interés legítimo en responder y mantener la correspondencia en otros casos. Los datos se conservarán mientras sea necesario para gestionar la conversación y, después, durante los plazos exigibles para atender obligaciones legales o posibles reclamaciones.</p><h3>Analítica del sitio</h3><p>Si autorizas la categoría de analítica, se carga Google Tag Manager (contenedor GTM-PVPTSQDS) para transmitir eventos de navegación y uso del sitio. La configuración actual limita los datos de las páginas y los eventos; no se envía el contenido de los campos del formulario. La base jurídica es tu consentimiento, que puedes retirar desde «Configurar cookies» en el pie de página.</p><h3>Vídeos y contenido externo</h3><p>Las miniaturas y los reproductores de YouTube sólo se solicitan después de que autorices el contenido externo. Al cargar o reproducir el vídeo, YouTube/Google puede recibir datos técnicos de la conexión y de la interacción con el reproductor. Se aplica el consentimiento que otorgues a esa categoría.</p><h3>Datos técnicos de conexión</h3><p>El proveedor de infraestructura puede tratar datos técnicos como la dirección IP, la fecha de la solicitud, el navegador y la URL solicitada para entregar y proteger el sitio. Este tratamiento se limita a la operación y seguridad técnica del servicio.</p></> },
        { id: "destinatarios", title: "Destinatarios y transferencias", body: <p>El proveedor de infraestructura que entrega y protege el sitio procesa los datos técnicos necesarios para ese servicio. Web3Forms procesa los datos enviados mediante el formulario, opera desde India y utiliza infraestructura en distintas regiones. Consulta su <a href="https://web3forms.com/privacy">política de privacidad</a>. Google/YouTube recibe datos cuando aceptas analítica o contenido externo y usas esas funciones. Esos proveedores aplican sus propias condiciones y políticas; cuando un tratamiento internacional resulte necesario, deberán utilizarse las garantías previstas por la normativa de protección de datos.</p> },
        { id: "derechos", title: "Tus derechos", body: <><p>Puedes solicitar acceso, rectificación, supresión, limitación del tratamiento, oposición y portabilidad. También puedes retirar un consentimiento en cualquier momento, sin afectar a los tratamientos previos basados en él.</p><p>Escribe a <a href="mailto:jrodriguezweb.it@gmail.com">jrodriguezweb.it@gmail.com</a> e indica qué derecho deseas ejercer. Puedes reclamar ante la <a href="https://www.aepd.es/" target="_blank" rel="noopener noreferrer">Agencia Española de Protección de Datos</a>. Responderemos dentro de los plazos legales.</p></> },
        { id: "seguridad", title: "Seguridad", body: <p>Se aplican medidas técnicas y organizativas razonables para proteger los datos frente a accesos, alteraciones o pérdidas no autorizados. Ningún servicio conectado a Internet puede garantizar un riesgo nulo.</p> },
        { id: "adicional", title: "Información adicional", body: <><h3>Datos de otras personas</h3><p>Si incluyes información personal de otra persona en un mensaje, asegúrate de que puedes compartirla y de haberle informado cuando corresponda.</p><h3>Enlaces y cookies</h3><p>Los sitios externos tienen sus propias políticas. Consulta la <a href="/es/politica-de-cookies/">Política de cookies</a> para conocer el almacenamiento local y las tecnologías opcionales de este sitio.</p></> },
      ],
    },
    en: {
      title: "Privacy policy",
      description: "How personal data is processed on jrodriguezweb.it.",
      intro: "This page explains what data may be processed when you visit the website, contact the owner or use optional features.",
      eyebrow: "GDPR · LOPDGDD",
      updated: "14 December 2026",
      contentsLabel: "On this page",
      relatedLabel: "Related legal information",
      sections: [
        { id: "responsable", title: "Data controller", body: <dl><div><dt>Controller</dt><dd>Jesús Alfredo Rodríguez Pérez</dd></div><div><dt>Spanish tax ID (NIF)</dt><dd>72917690P</dd></div><div><dt>Address</dt><dd>Calle Tierra, 7, 47009 Valladolid, Spain</dd></div><div><dt>Contact</dt><dd><a href="mailto:jrodriguezweb.it@gmail.com">jrodriguezweb.it@gmail.com</a></dd></div></dl> },
        { id: "principios", title: "Privacy principles", body: <ul><li>Processing is limited to the purposes described in this policy.</li><li>Analytics and external content remain disabled until you consent.</li><li>The contact form uses Web3Forms when the service is configured.</li><li>No automated decisions with legal effects are made about visitors.</li></ul> },
        { id: "tratamientos", title: "How data is processed", body: <><h3>Contact messages</h3><p>The contact form asks for your name, email address, subject and message. When Web3Forms is configured, submitting the form sends these details to the provider for delivery to the owner. The owner processes the information to reply and, where relevant, handle an enquiry about a service or project.</p><p>The legal basis is taking pre-contractual steps at your request when you are considering an engagement, or the owner’s legitimate interest in replying and maintaining correspondence in other cases. Information is kept for as long as needed to handle the conversation and afterwards for any period required by law or to address potential claims.</p><h3>Website analytics</h3><p>If you enable analytics, Google Tag Manager (container GTM-PVPTSQDS) loads to send website usage and navigation events. The current implementation limits page and event data; it does not send contact form field contents. The legal basis is your consent, which you can withdraw using “Cookie settings” in the footer.</p><h3>Video and external content</h3><p>YouTube thumbnails and players are requested only after you allow external content. When a video loads or plays, YouTube/Google may receive technical connection data and information about your interaction with the player. This processing follows the consent you give for that category.</p><h3>Technical connection data</h3><p>The infrastructure provider may process technical data such as IP address, request time, browser and requested URL to deliver and protect the website. This processing is limited to operating and securing the service.</p></> },
        { id: "destinatarios", title: "Recipients and transfers", body: <p>The infrastructure provider that delivers and protects the website processes the technical data needed for that service. Web3Forms processes data submitted through the form, operates from India and uses infrastructure in multiple regions. See its <a href="https://web3forms.com/privacy">privacy policy</a>. Google/YouTube receives data when you consent to analytics or external content and use those features. Those providers have their own terms and policies; where an international transfer is necessary, the safeguards required by data protection law must apply.</p> },
        { id: "derechos", title: "Your rights", body: <><p>You may request access, rectification, erasure, restriction of processing, objection and data portability. You may also withdraw consent at any time without affecting processing that took place before withdrawal.</p><p>Email <a href="mailto:jrodriguezweb.it@gmail.com">jrodriguezweb.it@gmail.com</a> and state which right you wish to exercise. You may complain to the <a href="https://www.aepd.es/" target="_blank" rel="noopener noreferrer">Spanish Data Protection Agency</a>. We will respond within the applicable legal time limits.</p></> },
        { id: "seguridad", title: "Security", body: <p>Reasonable technical and organisational measures are used to protect data from unauthorised access, alteration or loss. No internet service can guarantee zero risk.</p> },
        { id: "adicional", title: "Additional information", body: <><h3>Other people’s data</h3><p>If you include another person’s personal information in a message, make sure you are allowed to share it and have informed them where required.</p><h3>External links and cookies</h3><p>External websites have their own policies. See the <a href="/en/politica-de-cookies/">Cookie policy</a> for information about local storage and optional technologies on this website.</p></> },
      ],
    },
  },
  "politica-de-cookies": {
    es: {
      title: "Política de cookies",
      description: "Cómo funcionan las cookies, el almacenamiento local y el consentimiento en jrodriguezweb.it.",
      intro: "El sitio usa almacenamiento local para recordar tus preferencias. La analítica y los vídeos externos sólo se activan si los autorizas.",
      eyebrow: "LSSI-CE · CONSENTIMIENTO",
      updated: "14 de diciembre de 2026",
      contentsLabel: "En esta página",
      relatedLabel: "Información legal relacionada",
      sections: [
        { id: "que-son", title: "Qué son las cookies", body: <p>Las cookies son pequeños datos que un sitio puede guardar en el navegador. Este sitio también utiliza almacenamiento local del navegador, que no es una cookie, para recordar tus elecciones. Las reglas sobre acceso y almacenamiento en el dispositivo pueden aplicarse a tecnologías similares, además de a las cookies.</p> },
        { id: "tipos", title: "Categorías", body: <ul><li><strong>Necesarias:</strong> mantienen la web y guardan la elección de privacidad para respetarla en futuras visitas.</li><li><strong>Visuales:</strong> recuerdan la preferencia sobre efectos visuales y animaciones.</li><li><strong>Analítica:</strong> permiten medir el uso del sitio mediante Google Tag Manager después de tu consentimiento.</li><li><strong>Contenido externo:</strong> permiten cargar miniaturas y reproductores de YouTube después de tu consentimiento.</li></ul> },
        { id: "utilizadas", title: "Almacenamiento y servicios utilizados", body: <><p>La lógica de consentimiento de la web no crea cookies propias: guarda preferencias en almacenamiento local. Las etiquetas opcionales de terceros pueden utilizar cookies cuando se activan.</p><div className="table-scroll"><table><caption>Elementos de almacenamiento y tecnologías opcionales</caption><thead><tr><th scope="col">Elemento</th><th scope="col">Tipo</th><th scope="col">Finalidad y duración</th></tr></thead><tbody><tr><td><code>jrw:site:consent:v1</code></td><td>Almacenamiento local propio</td><td>Guarda las categorías elegidas y la fecha de decisión. Persiste hasta que se borren los datos del navegador; no se define una fecha de caducidad.</td></tr><tr><td><code>jrw:site:visuals:v1</code></td><td>Almacenamiento local propio</td><td>Recuerda la preferencia de efectos visuales si se habilita esa categoría. Persiste hasta que se borren los datos del navegador o se retire la categoría.</td></tr><tr><td>Google Tag Manager · GTM-PVPTSQDS</td><td>Analítica opcional</td><td>Se carga tras aceptar analítica. Las etiquetas publicadas en el contenedor pueden crear cookies de Google u otros proveedores; sus nombres y duración dependen de esas etiquetas.</td></tr><tr><td>YouTube · <code>youtube-nocookie.com</code> e imágenes de vídeo</td><td>Contenido externo opcional</td><td>Las miniaturas y el reproductor se solicitan sólo tras aceptar contenido externo. El proveedor puede usar tecnologías propias al cargar o reproducir el vídeo.</td></tr></tbody></table></div><p>Por tanto, la web no instala cookies opcionales antes de recibir tu consentimiento. La lista concreta de cookies de analítica puede cambiar con las etiquetas activas en GTM.</p></> },
        { id: "consentimiento", title: "Aceptar, rechazar o cambiar tus preferencias", body: <><p>En la primera visita puedes aceptar todas las categorías opcionales, rechazarlas o abrir la configuración. Aceptar y rechazar se muestran al mismo nivel. Las categorías opcionales pueden cambiarse más tarde en «Configurar cookies», en el pie de página.</p><p>Si eliminas el almacenamiento local del navegador, el sitio volverá a pedirte que elijas. Puedes usar el sitio sin aceptar la analítica ni el contenido externo.</p></> },
        { id: "navegador", title: "Gestión desde el navegador", body: <p>También puedes borrar o bloquear el almacenamiento del sitio desde los ajustes del navegador. Si borras el almacenamiento local, se eliminará la preferencia guardada. Bloquear el almacenamiento puede hacer que el aviso vuelva a aparecer o que no se recuerden tus opciones.</p> },
        { id: "datos", title: "Tratamiento de datos", body: <p>La información sobre responsables, finalidad, proveedores, derechos y contacto está en la <a href="/es/politica-de-privacidad/">Política de privacidad</a>. Puedes retirar el consentimiento de analítica o contenido externo desde «Configurar cookies».</p> },
      ],
    },
    en: {
      title: "Cookie policy",
      description: "How cookies, local storage and consent work on jrodriguezweb.it.",
      intro: "The website uses local storage to remember your choices. Analytics and external videos are enabled only with your permission.",
      eyebrow: "LSSI-CE · CONSENT",
      updated: "14 December 2026",
      contentsLabel: "On this page",
      relatedLabel: "Related legal information",
      sections: [
        { id: "que-son", title: "What cookies are", body: <p>Cookies are small pieces of data that a website can store in your browser. This website also uses browser local storage, which is not a cookie, to remember your choices. Rules about accessing and storing information on a device can apply to similar technologies as well as cookies.</p> },
        { id: "tipos", title: "Categories", body: <ul><li><strong>Essential:</strong> keep the website working and save your privacy choice so it can be respected on future visits.</li><li><strong>Visual:</strong> remember your preference for visual effects and animation.</li><li><strong>Analytics:</strong> measure website use through Google Tag Manager after you consent.</li><li><strong>External content:</strong> load YouTube thumbnails and players after you consent.</li></ul> },
        { id: "utilizadas", title: "Storage and services used", body: <><p>The website’s consent logic does not create first-party cookies: it stores preferences in local storage. Optional third-party tags may use cookies when enabled.</p><div className="table-scroll"><table><caption>Storage items and optional technologies</caption><thead><tr><th scope="col">Item</th><th scope="col">Type</th><th scope="col">Purpose and duration</th></tr></thead><tbody><tr><td><code>jrw:site:consent:v1</code></td><td>First-party local storage</td><td>Stores the selected categories and decision time. It remains until browser data is cleared; no expiry is set.</td></tr><tr><td><code>jrw:site:visuals:v1</code></td><td>First-party local storage</td><td>Remembers visual effects preferences when that category is enabled. It remains until browser data is cleared or the category is withdrawn.</td></tr><tr><td>Google Tag Manager · GTM-PVPTSQDS</td><td>Optional analytics</td><td>Loads after you accept analytics. Published tags in the container may create Google or other providers’ cookies; names and duration depend on those tags.</td></tr><tr><td>YouTube · <code>youtube-nocookie.com</code> and video images</td><td>Optional external content</td><td>Thumbnails and the player are requested only after you allow external content. The provider may use its own technologies when a video loads or plays.</td></tr></tbody></table></div><p>The website therefore does not install optional cookies before consent. The exact analytics cookie list may change with the active GTM tags.</p></> },
        { id: "consentimiento", title: "Accept, reject or change your choices", body: <><p>On your first visit you can accept all optional categories, reject them or open the settings. Accept and reject are presented at the same level. You can later change optional categories using “Cookie settings” in the footer.</p><p>If you clear local storage in your browser, the website will ask for your choice again. You can use the website without analytics or external content.</p></> },
        { id: "navegador", title: "Browser settings", body: <p>You can also clear or block this website’s storage in your browser settings. Clearing local storage removes the saved choice. Blocking storage may cause the notice to reappear or prevent your choices from being remembered.</p> },
        { id: "datos", title: "Personal data", body: <p>Information about the controller, purposes, providers, rights and contact details is in the <a href="/en/politica-de-privacidad/">Privacy policy</a>. You can withdraw consent to analytics or external content using “Cookie settings”.</p> },
      ],
    },
  },
};

const legalSlugs = Object.keys(legalPages) as LegalSlug[];
const otherPages: Record<LegalSlug, LegalSlug[]> = {
  "aviso-legal": ["politica-de-privacidad", "politica-de-cookies"],
  "politica-de-privacidad": ["aviso-legal", "politica-de-cookies"],
  "politica-de-cookies": ["aviso-legal", "politica-de-privacidad"],
};

type PageProps = { params: { lang: Locale; slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return legalSlugs.map((slug) => ({ slug }));
}

function getPage(locale: Locale, slug: string) {
  if (!legalSlugs.includes(slug as LegalSlug)) notFound();
  return legalPages[slug as LegalSlug][locale];
}

export function generateMetadata({ params: { lang, slug } }: PageProps): Metadata {
  const page = getPage(lang, slug);
  return pageMetadata({
    locale: lang,
    title: page.title,
    description: page.description,
    path: `${slug}/`,
    languages: { es: `/es/${slug}/`, en: `/en/${slug}/` },
  });
}

export default function LegalPage({ params: { lang, slug } }: PageProps) {
  const page = getPage(lang, slug);
  const currentSlug = slug as LegalSlug;

  return (
    <article className="wrap blog-article legal-article">
      <header>
        <p className="eyebrow">{page.eyebrow}</p>
        <h1>{page.title}</h1>
        <p>{page.intro}</p>
        <p>{lang === "es" ? "Última actualización" : "Last updated"}: <time dateTime="2026-12-14">{page.updated}</time></p>
      </header>
      <nav aria-label={page.contentsLabel}>
        <h2>{page.contentsLabel}</h2>
        <ol>
          {page.sections.map((section) => <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>)}
        </ol>
      </nav>
      <div className="blog-body legal-body">
        {page.sections.map((section, index) => (
          <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`}>
            <p>{String(index + 1).padStart(2, "0")}</p>
            <h2 id={`${section.id}-title`}>{section.title}</h2>
            {section.body}
          </section>
        ))}
      </div>
      <nav className="legal-related" aria-label={page.relatedLabel}>
        <h2>{page.relatedLabel}</h2>
        <ul>
          {otherPages[currentSlug].map((other) => (
            <li key={other}><a href={`/${lang}/${other}/`}>{legalPages[other][lang].title}</a></li>
          ))}
        </ul>
      </nav>
    </article>
  );
}

