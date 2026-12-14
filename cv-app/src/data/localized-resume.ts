import type { Locale } from "@/app/i18n-config";
import { certificateData } from "@/data/certificates";
import { timelineItemsExperience } from "@/data/experience";
import { backendSkills, frontendSkills } from "@/data/skills";
import { timelineItemsStudies } from "@/data/studies";
import type { Skill } from "@/models/skill.model";
import type { TimelineItem } from "@/models/timeline-item";

type TimelineTranslation = Pick<TimelineItem, "title" | "description">;

const experienceSpanish: Record<string, TimelineTranslation> = {
  Freelancer: {
    title: "Ingeniero full stack",
    description:
      "Desarrollo de software con tecnologías frontend y backend: Angular 18, React, NodeJS, NestJS y TypeScript. Desarrollo en la nube con AWS: Lambda, RDS, MongoDB, SQS, EventBridge y API Gateway. Gestión de CI/CD con GitLab y Jenkins. Análisis de registros en AWS CloudWatch. Desarrollo en la nube con GCP (Google Cloud Platform), GKE y PostgreSQL.",
  },
  Vopak: {
    title: "Desarrollador backend de integraciones AWS | Contratista",
    description:
      "Desarrollo de sistemas backend escalables con Node.js y TypeScript mediante funciones AWS Lambda. Uso de AWS SQS y EventBridge para la comunicación entre funciones Lambda. Uso de AWS CloudWatch y Splunk para analítica y registros. Código limpio y buenas prácticas de desarrollo. Gestión de bases de datos MongoDB e integración de datos mediante XML. Desarrollo de aplicaciones con herramientas de integración continua y pipelines de GitLab. Contenedorización de proyectos con Docker. Desarrollo de API RESTful con AWS API Gateway y definición de API mediante OpenAPI Specification (OAS). Migración de software de MuleSoft Anypoint a AWS. Colaboración con un equipo de habla inglesa.",
  },
  "Correyvuela Bot, S.L. | Nixi1": {
    title: "Ingeniero full stack",
    description:
      "Desarrollo escalable de backend con NodeJS, TypeScript y ExpressJS. Desarrollo escalable de API RESTful públicas con NestJS y TypeScript, con autenticación JWT y autorización basada en roles. Pruebas unitarias con Jest. Desarrollo de microservicios, API RESTful, Docker y comunicación con API de terceros. Despliegue y mantenimiento de contenedores de servicios en AWS, inspección de registros, gestión de secretos, integración de API Gateway y Lambda y despliegue de OpenAPI (Swagger). Comunicación entre servicios con RabbitMQ y Redis. Desarrollo de flujos OAuth con Slack y otros servicios. Gestión y desarrollo de bases de datos con MongoDB y Postgres. Desarrollo frontend con React: componentes de clase, componentes funcionales y Redux. Desarrollo frontend con Angular 15+ y TypeScript. Integración continua con Jenkins. Desarrollo ágil (SCRUM).",
  },
  "1st Solution Consulting GmbH | SAP Germany": {
    title: "Desarrollador JavaScript de QA | Contratista",
    description:
      "Automatización de software con SAP Qmate. Desarrollo y abstracción de clases con JavaScript y TypeScript, incluidos objetos de negocio. Programación asíncrona con promesas. Uso de NodeJS para la gestión de archivos y la automatización de tareas. Documentación y análisis de pipelines de Jenkins. Automatización de software con XPath. Colaboración con un equipo de habla inglesa.",
  },
  Globant: {
    title: "Ingeniero NodeJS | Contratista",
    description:
      "Desarrollo escalable de backend con NodeJS, TypeScript y ExpressJS. Pruebas unitarias con Jest. Despliegue en la nube con Microsoft Azure. Gestión y desarrollo de bases de datos con MongoDB, Postgres, MSSQL, Firebird y Oracle. Mejoras en el frontend con React. Automatización con AutoIT y AutoHotkey. Seguimiento del rendimiento con New Relic. Desarrollo ágil (SCRUM). Colaboración con un equipo de habla inglesa. Proyecto por contrato para Doctolib en París.",
  },
  "NRX Digital, LTD | London | Bridgestone": {
    title: "Ingeniero JavaScript sénior | Contratista",
    description:
      "Desarrollo escalable de frontend con Angular 15+ y TypeScript. Gestión del estado con NgRx. Desarrollo móvil con Ionic y Cordova. Despliegue en la nube con Microsoft Azure y Azure DevOps. Desarrollo de bibliotecas y monorepos con NX. Pruebas unitarias con Jest y Karma/Jasmine. Prácticas de código limpio y desarrollo ágil (SCRUM). Colaboración con un equipo de habla inglesa.",
  },
  "Cognizant Technologies, SL": {
    title: "Desarrollador frontend sénior",
    description:
      "Desarrollo escalable de frontend con AngularJS, Angular 8+, TypeScript, rxjs, HTML5, CSS3 y estándares ES6+. Desarrollo de aplicaciones móviles con Ionic 3 y 4. Desarrollo de componentes web con Angular Elements. Gestión del estado con NgRx y pruebas unitarias con Karma/Jasmine. Contenedorización de proyectos con Docker. Despliegue y mantenimiento de contenedores de servicios en AWS, inspección de registros, gestión de secretos, integración de API Gateway y Lambda y despliegue de OpenAPI (Swagger). Desarrollo y consumo de API REST con NodeJS, NestJS, Docker y ExpressJS. Desarrollo ágil (SCRUM) y calidad del código con Sonar. Colaboración con un equipo de habla inglesa. Control de versiones con Git y la metodología Git Flow. Buenas prácticas, código limpio, modularidad y mejoras de rendimiento.",
  },
  "Hiberus Tecnología, S.L.": {
    title: "Desarrollador frontend sénior",
    description:
      "Desarrollo escalable de frontend y optimización del rendimiento con Angular 8, TypeScript, rxjs, HTML5, CSS3 y estándares ES6+. Implementación del patrón Flux/Redux con NgRx. Integración y consumo de API REST. Calidad del código con Sonar y pruebas unitarias con Karma/Jasmine. Despliegue CI/CD con Jenkins. Comunicación en inglés con el Product Owner y el equipo. Control de versiones con Git y la metodología Git Flow. Buenas prácticas, código limpio, modularidad y mejoras de rendimiento.",
  },
  "TUYÚ Technology SL": {
    title: "Desarrollador sénior",
    description:
      "Desarrollo escalable de frontend con Angular 8, TypeScript, Rxjs, HTML5, CSS3 y estándares ES6+. Uso de AngularJS, JavaScript, SASS, Grunt y Gulp. Aplicación de buenas prácticas de programación y análisis, diseño y construcción de módulos de aplicaciones. Despliegue y mantenimiento de servicios en AWS, inspección de registros, gestión de secretos y despliegue de OpenAPI (Swagger). Integración continua con Jenkins. Pruebas unitarias y funcionales con Jasmine y Karma.",
  },
  "Offing Web Solutions SL": {
    title: "Desarrollador web full stack | Contratista",
    description:
      "Desarrollo móvil con Ionic, Angular2+ y Symfony. Tecnologías de vídeo en tiempo real con WebRTC y NodeJS. WebSockets con socket.io. Desarrollo de API RESTful con NodeJS y ExpressJS. Gestión y desarrollo de bases de datos con MongoDB y MySQL. Configuración de VPS con Linux Ubuntu. Gestión de proyectos y personas. Configuración de servidores, certificados SSL y DNS.",
  },
  "Barwil de Venezuela C.A. | Wilhelmsen Ship Services (WSS)": {
    title: "Analista de sistemas",
    description: "",
  },
  "Jardines Campos de Paz, C.A.": {
    title: "Responsable de sistemas",
    description: "Desarrollador de software y líder de equipo durante tres años.",
  },
  "Logipuertos, C.A.": {
    title: "Analista de sistemas",
    description: "",
  },
  "Equipos del Centro, C.A.": {
    title: "Asistente administrativo interno",
    description: "",
  },
};

const educationSpanish: Record<string, TimelineTranslation> = {
  "Computer Engineer": {
    title: "Ingeniero en Computación",
    description:
      "Grado en Ingeniería en Computación. Formación centrada en desarrollo de software, algoritmos, estructuras de datos y arquitectura de sistemas.",
  },
  "Electronic Technical Engineer": {
    title: "Ingeniero técnico en Electrónica",
    description:
      "Titulación técnica en Ingeniería Electrónica. Estudios de sistemas electrónicos, circuitos y electrónica digital.",
  },
  "Computer Technical Engineer": {
    title: "Ingeniero técnico en Computación",
    description:
      "Titulación técnica en Ingeniería en Computación. Formación en programación, bases de datos y sistemas de información.",
  },
};

const skillNamesSpanish: Record<string, string> = {
  "REST APIs / Microservices": "API REST / Microservicios",
  "Responsive Design": "Diseño adaptable",
  "State Management": "Gestión del estado",
};

const labels = {
  en: {
    title: "Résumé",
    introduction: "My experience, education and technical skills.",
    experience: "Professional experience",
    education: "Education",
    skills: "Technical skills",
    backend: "Backend",
    frontend: "Frontend",
    certificates: "Certifications",
    certificateCount: (count: number) => `${count} certificates`,
    newTab: "(new tab)",
    current: "Current",
  },
  es: {
    title: "Currículum",
    introduction: "Mi experiencia, formación y competencias técnicas.",
    experience: "Experiencia profesional",
    education: "Formación académica",
    skills: "Competencias técnicas",
    backend: "Backend",
    frontend: "Frontend",
    certificates: "Certificaciones",
    certificateCount: (count: number) => `${count} certificados`,
    newTab: "(nueva pestaña)",
    current: "Actualidad",
  },
} satisfies Record<Locale, object>;

export type LocalizedTimelineItem = TimelineItem & { id: string };
export type LocalizedSkill = Skill & { id: string; displayName: string };

function stableId(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function localizeTimeline(
  items: TimelineItem[],
  translations: Record<string, TimelineTranslation>,
  locale: Locale,
  group: "experience" | "education",
): LocalizedTimelineItem[] {
  return items.map((item) => {
    const key = group === "experience" ? item.company : item.title;
    const translation = translations[key];

    // Fail the build rather than silently omit or leave new CV entries untranslated.
    if (locale === "es" && !translation) {
      throw new Error(`Missing Spanish CV translation: ${group}/${key}`);
    }

    return {
      ...item,
      ...(locale === "es" ? translation : {}),
      id: stableId(`${group}-${item.company}-${item.period}-${item.title}`),
    };
  });
}

function localizeSkills(items: Skill[], locale: Locale): LocalizedSkill[] {
  return items.map((item) => ({
    ...item,
    id: stableId(item.skillName),
    displayName:
      locale === "es"
        ? skillNamesSpanish[item.skillName] ?? item.skillName
        : item.skillName,
  }));
}

function certificateDate(date: string, locale: Locale) {
  if (locale === "en") return date;

  const parts = /^(\d{4}) - (\d+(?:\.\d+)?) hours$/.exec(date);
  if (!parts) return date;

  return `${parts[1]} - ${new Intl.NumberFormat("es").format(Number(parts[2]))} horas`;
}

export function getLocalizedResume(locale: Locale) {
  return {
    labels: labels[locale],
    experience: localizeTimeline(
      timelineItemsExperience,
      experienceSpanish,
      locale,
      "experience",
    ),
    education: localizeTimeline(
      timelineItemsStudies,
      educationSpanish,
      locale,
      "education",
    ),
    certificates: certificateData.map((item) => ({
      ...item,
      id: stableId(`${item.title}-${item.membershipId}-${item.date}`),
      displayDate: certificateDate(item.date, locale),
    })),
    skills: {
      backend: localizeSkills(backendSkills, locale),
      frontend: localizeSkills(frontendSkills, locale),
    },
  };
}
