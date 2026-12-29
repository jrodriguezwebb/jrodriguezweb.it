// GTM retains data-layer values between events. Clear event-scoped dimensions
// so e.g. a previous video's ID cannot be attributed to a subsequent lead.
const emptyDimensions = Object.fromEntries([
  "placement", "service_id", "package_id", "project_id", "section_id", "video_id", "video_title", "video_category",
  "direction", "filter_name", "currency", "form_id", "link_path", "link_label", "link_domain",
  "button_id", "button_label", "percent", "method", "file_extension", "from_locale", "to_locale",
].map(key => [key, undefined]));

export function isAnalyticsDebugMode() {
  if (typeof window === "undefined") return false;
  const hostname = window.location.hostname;
  return hostname === "localhost" || hostname === "127.0.0.1" || new URLSearchParams(window.location.search).has("gtm_debug");
}

export function track(eventName: string, parameters: Record<string, string | number | undefined> = {}) {
  if (!window.__jrwAnalyticsGranted || !window.dataLayer) return;
  const isLocalDebug = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
  const eventParameters = {
    site_locale: document.documentElement.lang,
    ...emptyDimensions,
    ...parameters,
    ...(isAnalyticsDebugMode() ? { debug_mode: true } : {}),
  };
  window.dataLayer.push({ event: eventName, ...eventParameters });
  window.gtag?.("event", eventName, {
    ...eventParameters,
    ...(isLocalDebug ? { send_to: process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID } : {}),
  });
}

export function normalizeVideoTitle(value?: string) {
  const title = value?.replace(/\s+/g, " ").trim();
  if (!title) return undefined;
  const characters = Array.from(title);
  return characters.length > 100 ? `${characters.slice(0, 99).join("")}…` : title;
}

// Read only identifiers authored by our components, never field values or URL queries.
export function interactionContext(element: Element) {
  return {
    placement: element.closest<HTMLElement>("[data-placement]")?.dataset.placement,
    service_id: element.closest<HTMLElement>("[data-service-id]")?.dataset.serviceId,
    package_id: element.closest<HTMLElement>("[data-package-id]")?.dataset.packageId,
    project_id: element.closest<HTMLElement>("[data-project-id]")?.dataset.projectId,
  };
}

const impressionTargets = "#hero-title, #content-title, #services-title, #projects-title, #contact-title, [data-impression]";

export function observeHomeImpressions() {
  const main = document.getElementById("main");
  if (!main || !("IntersectionObserver" in window)) return;

  const seen = new Set<string>();
  const pending = new Map<HTMLElement, number>();
  const cancel = (element: HTMLElement) => {
    window.clearTimeout(pending.get(element));
    pending.delete(element);
  };
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const element = entry.target as HTMLElement;
      cancel(element);
      if (document.hidden || !entry.isIntersecting || entry.intersectionRatio < 0.5) continue;
      const { impression, videoId, videoTitle, videoCategory } = element.dataset;
      const context = interactionContext(element);
      const key = impression ? [impression, videoId, context.service_id, context.project_id].join(":") : element.id;
      if (seen.has(key)) {
        observer.unobserve(element);
        continue;
      }
      pending.set(element, window.setTimeout(() => {
        pending.delete(element);
        if (document.hidden || !element.isConnected || seen.has(key)) return;
        seen.add(key);
        observer.unobserve(element);
        if (impression === "video") {
          track("video_impression", { ...context, video_id: videoId, video_title: normalizeVideoTitle(videoTitle), video_category: videoCategory });
        } else if (impression === "service" || impression === "project") {
          track(`${impression}_impression`, context);
        } else {
          track("section_view", { ...context, section_id: context.placement });
        }
      }, 1000));
    }
  }, { threshold: 0.5 });

  const reset = () => {
    observer.disconnect();
    pending.forEach((_, element) => cancel(element));
  };
  const observe = () => {
    if (!document.hidden) main.querySelectorAll(impressionTargets).forEach(element => observer.observe(element));
  };
  const visibilityChanged = () => {
    reset();
    observe();
  };
  // Project filtering and the live video feed can replace tiles after hydration.
  const changes = new MutationObserver(observe);
  changes.observe(main, { childList: true, subtree: true });
  document.addEventListener("visibilitychange", visibilityChanged);
  observe();
  return () => {
    changes.disconnect();
    document.removeEventListener("visibilitychange", visibilityChanged);
    reset();
  };
}
