"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useSitePreferences } from "./SitePreferences";
import styles from "./ScrollReveal.module.css";

const revealTargets = [
  ".hero > .portrait",
  ".hero > .specialties",
  ".expertise > .expertise-item",
  ".content-section > .section-heading",
  ".content-section > .filters",
  ".content-section .topic-card",
  ".content-section > .empty-state",
  ".content-section > .channel-latest",
  ".services-section > .services-heading",
  ".services-section > .services-toolbar",
  ".services-section .service-card",
  ".projects-section > .projects-heading",
  ".projects-section .project-tile",
  ".brand-banner",
  ".contact-section",
  ".standalone-about > .about-section > *",
  ".cv-section > .cv-heading",
  ".cv-experience > h3",
  ".cv-education > h3",
  ".cv-timeline > .cv-job",
  ".cv-education > .cv-study",
  ".cv-skills > h3",
  ".cv-skills-grid > .cv-skill-group",
  ".cv-certificates > .cv-certificates-heading",
  ".cv-certificate-list > li",
  ".blog-page > h1",
  ".blog-page > p",
  ".blog-list > article",
  ".blog-article > header",
  ".blog-body > h2",
  ".blog-body > h3",
  ".blog-body > p",
  ".blog-body > ul",
  ".blog-body > ol",
  ".blog-body > pre",
  ".blog-body > blockquote",
  ".blog-article > .post-share",
  ".contact-page > h1",
  ".contact-page > p",
  ".contact-page > form",
].join(", ");

const pendingAttribute = "data-scroll-reveal-pending";
const frameCount = 8;

function pixelFrames(width: number, height: number): Keyframe[] {
  const tileSize = Math.max(14, Math.ceil(Math.max(width, height) / 42));
  const columns = Math.ceil(width / tileSize);
  const rows = Math.ceil(height / tileSize);
  const frames: Keyframe[] = [];

  // Combine a diagonal sweep with a fixed pattern so each row breaks into squares.
  const revealOrder = Array.from({ length: rows }, (_, row) =>
    Array.from({ length: columns }, (_, column) => {
      const noise = ((Math.imul(column + 1, 73856093) ^ Math.imul(row + 1, 19349663)) >>> 0) % 97 / 97;
      return 0.31 * (row / rows) + 0.25 * (column / columns) + 0.44 * noise;
    }),
  );

  for (let frame = 0; frame < frameCount; frame++) {
    const progress = (frame + 1) / (frameCount + 1);
    const strips: string[] = [];
    for (let row = 0; row < rows; row++) {
      const top = row * tileSize;
      const bottom = Math.min(height, top + tileSize);
      let start = -1;

      for (let column = 0; column <= columns; column++) {
        if (column < columns && revealOrder[row][column] <= progress) {
          if (start === -1) start = column * tileSize;
        } else if (start !== -1) {
          // Merge neighboring squares in the same row to keep each path small.
          const end = Math.min(width, column * tileSize);
          strips.push(`M${start} ${top}H${end}V${bottom}H${start}Z`);
          start = -1;
        }
      }
    }

    frames.push({
      offset: frame / frameCount,
      easing: "steps(1, end)",
      clipPath: `path("${strips.join("") || "M0 0Z"}")`,
      opacity: 0.38 + 0.62 * progress,
    });
  }

  return [...frames, { offset: 1, clipPath: "none", opacity: 1 }];
}

export default function ScrollReveal({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  const revealed = useRef(new WeakSet<HTMLElement>());
  const { paused, reduced } = useSitePreferences();

  useEffect(() => {
    const root = scope.current;
    if (
      !root ||
      paused ||
      reduced ||
      !("IntersectionObserver" in window) ||
      !("animate" in Element.prototype) ||
      !window.CSS?.supports("clip-path", 'path("M0 0H1V1H0Z")')
    ) return;

    const pending = new Set<HTMLElement>();
    const animations = new Map<HTMLElement, Animation>();
    const seen = revealed.current;

    function show(target: HTMLElement) {
      observer.unobserve(target);
      pending.delete(target);
      target.removeAttribute(pendingAttribute);
      seen.add(target);
    }

    const observer = new IntersectionObserver((entries) => {
      let stagger = 0;
      for (const entry of entries) {
        const target = entry.target as HTMLElement;
        if (!pending.has(target)) continue;

        const bounds = entry.boundingClientRect;
        const aboveViewport = bounds.bottom <= (entry.rootBounds?.top ?? 0);
        if (!entry.isIntersecting && !aboveViewport) continue;

        show(target);
        if (aboveViewport || !bounds.width || !bounds.height) continue;
        const animation = target.animate(pixelFrames(Math.ceil(bounds.width), Math.ceil(bounds.height)), {
          duration: 540,
          delay: Math.min(stagger++, 3) * 35,
          fill: "backwards",
        });
        animations.set(target, animation);
        animation.onfinish = animation.oncancel = () => animations.delete(target);
      }
    });

    function registerTargets() {
      pending.forEach((target) => {
        if (root?.contains(target)) return;
        observer.unobserve(target);
        target.removeAttribute(pendingAttribute);
        pending.delete(target);
      });

      const viewportBottom = document.documentElement.clientHeight;
      root?.querySelectorAll<HTMLElement>(revealTargets).forEach((target) => {
        if (seen.has(target) || pending.has(target)) return;
        const bounds = target.getBoundingClientRect();
        if (bounds.top < viewportBottom || !bounds.width || !bounds.height || target.contains(document.activeElement)) {
          seen.add(target);
          return;
        }
        pending.add(target);
        target.setAttribute(pendingAttribute, "");
        observer.observe(target);
      });
    }

    function showFocused(event: FocusEvent) {
      if (!(event.target instanceof HTMLElement)) return;
      const target = event.target.closest<HTMLElement>(revealTargets);
      if (!target || !root?.contains(target)) return;
      if (pending.has(target)) show(target);
      animations.get(target)?.cancel();
    }

    registerTargets();
    const changes = new MutationObserver(registerTargets);
    changes.observe(root, { childList: true, subtree: true });
    root.addEventListener("focusin", showFocused);

    return () => {
      changes.disconnect();
      observer.disconnect();
      root.removeEventListener("focusin", showFocused);
      pending.forEach((target) => target.removeAttribute(pendingAttribute));
      animations.forEach((animation) => animation.cancel());
    };
  }, [paused, reduced]);

  return <div ref={scope} className={styles.scope}>{children}</div>;
}
