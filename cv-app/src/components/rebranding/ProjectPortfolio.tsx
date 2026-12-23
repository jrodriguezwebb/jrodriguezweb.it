"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/app/i18n-config";

type Category = "web" | "app";
type Project = {
  id: string;
  name: string;
  category: Category;
  role: Record<Locale, string>;
  description: Record<Locale, string>;
  url?: string;
  image?: string;
};

const projects: Project[] = [
  {
    id: "ninja", name: "Cell Phone Ninja", category: "web",
    role: { es: "Desarrollo web", en: "Web development" },
    description: { es: "Página de reparación de dispositivos Samsung.", en: "Samsung device repair landing page." },
    url: "https://cellphoneninja.com/samsung-repair/",
    image: "/rebranding/projects/ninja.webp",
  },
  {
    id: "totuma", name: "Alimentos Totuma", category: "web",
    role: { es: "Desarrollo web", en: "Web development" },
    description: { es: "Presencia digital para una marca de alimentos.", en: "Digital presence for a food brand." },
    url: "https://www.alimentostotuma.com/",
    image: "/rebranding/projects/totuma.webp",
  },
  {
    id: "fleet", name: "Fleetbridge Mobile", category: "app",
    role: { es: "Colaboración en la app", en: "App collaboration" },
    description: { es: "Aplicación de inspección para clientes profesionales de Bridgestone.", en: "Inspection app for Bridgestone business customers." },
    url: "https://play.google.com/store/apps/details?id=eu.bridgestone.fleetbridgemobile&hl=en",
    image: "/rebranding/projects/fleet.png",
  },
  {
    id: "vibe", name: "Vibe", category: "app",
    role: { es: "Aplicación móvil", en: "Mobile app" },
    description: { es: "Red social para descubrir eventos y conectar con personas.", en: "Social app for discovering events and connecting with people." },
    image: "/rebranding/projects/vibe.jpg",
  },
  {
    id: "albaranes", name: "Albaranes", category: "app",
    role: { es: "Aplicación de gestión", en: "Management app" },
    description: { es: "Gestión de albaranes y pedidos para una panadería.", en: "Delivery notes and order management for a bakery." },
  },
];

const copy = {
  es: { title: "Proyectos", intro: "Una selección de webs y aplicaciones en las que he trabajado.", all: "Todos", web: "Webs", app: "Apps", visit: "Visitar proyecto", details: "Ver detalles", close: "Cerrar", archive: "Archivo de proyecto", webType: "Web", appType: "App" },
  en: { title: "Projects", intro: "A selection of websites and apps I have worked on.", all: "All", web: "Websites", app: "Apps", visit: "Visit project", details: "View details", close: "Close", archive: "Project archive", webType: "Web", appType: "App" },
};

function ProjectVisual({ project, locale }: { project: Project; locale: Locale }) {
  if (project.image && project.id !== "vibe") {
    return <div className={`project-visual visual-screenshot visual-${project.id}`}><Image src={project.image} alt={locale === "es" ? `Captura de ${project.name}` : `${project.name} screenshot`} fill sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw" /></div>;
  }
  if (project.image) {
    return <div className="project-visual visual-vibe"><Image src={project.image} alt={locale === "es" ? "Pantalla original de recuperación de Vibe" : "Original Vibe recovery screen"} width={368} height={763} /></div>;
  }
  return (
    <div className="project-visual visual-albaranes" aria-hidden="true">
      <div className="albaranes-app">
        <div className="albaranes-toolbar"><span>☰</span><strong>ALBARÁN</strong><span>15 dic.</span></div>
        <div className="albaranes-search">⌕ <span>Buscar cliente</span></div>
        <div className="albaranes-content">
          <div className="albaranes-section-title">Productos</div>
          {["Barra de pan", "Pan integral", "Bollería"].map((name, index) => (
            <div className="albaranes-product" key={name}>
              <span className="albaranes-product-icon">{["▰", "◒", "◈"][index]}</span>
              <span>{name}</span><b>− &nbsp;{index + 1}&nbsp; +</b>
            </div>
          ))}
        </div>
        <div className="albaranes-tabs"><span>▤ &nbsp; Albaranes</span><span>⌕ &nbsp; Buscar</span><span>⚙ &nbsp; Ajustes</span></div>
      </div>
    </div>
  );
}

export default function ProjectPortfolio({ locale }: { locale: Locale }) {
  const [filter, setFilter] = useState<"all" | Category>("all");
  const [selected, setSelected] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (selected && !dialog.current?.open) dialog.current?.showModal();
  }, [selected]);
  const m = copy[locale];
  const visible = projects.filter(p => filter === "all" || p.category === filter);

  return (
    <section className="wrap projects-section" data-placement="projects" id={locale === "es" ? "proyectos" : "projects"} aria-labelledby="projects-title">
      <header className="projects-heading">
        <div><h2 id="projects-title">{m.title}</h2><p>{m.intro}</p></div>
        <div className="projects-filters" aria-label={m.title}>
          {(["all", "web", "app"] as const).map(f => <button data-analytics-event="project_filter" data-filter-name={f} key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>{m[f]}</button>)}
        </div>
      </header>
      <div className="projects-grid">
        {visible.map(project => (
          <article data-impression="project" data-project-id={project.id} key={project.id} className={`project-tile project-${project.id}`}>
            <button type="button" className="project-image-button" data-analytics-event="project_open" onClick={() => setSelected(project)} aria-label={`${m.details}: ${project.name}`}><ProjectVisual project={project} locale={locale} /></button>
            <div className="project-caption">
              <div><span className="project-type">{project.category === "web" ? m.webType : m.appType} · {project.role[locale]}</span><h3>{project.name}</h3></div>
            </div>
          </article>
        ))}
      </div>
      {selected && <dialog data-project-id={selected.id} ref={dialog} className="project-dialog" aria-label={selected.name} onClose={() => setSelected(null)} onClick={e => { if (e.target === e.currentTarget) { const rect = e.currentTarget.getBoundingClientRect(); if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) e.currentTarget.close(); } }}>
          <button autoFocus type="button" className="project-close" onClick={() => dialog.current?.close()} aria-label={m.close}>×</button>
          <ProjectVisual project={selected} locale={locale} />
          <p className="project-type">{selected.role[locale]}</p><h3>{selected.name}</h3><p>{selected.description[locale]}</p>
          {selected.url && <a className="text-link" href={selected.url} target="_blank" rel="noopener noreferrer">{m.visit} ↗</a>}
        </dialog>}
    </section>
  );
}
