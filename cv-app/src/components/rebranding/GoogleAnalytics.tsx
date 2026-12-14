"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __jrwAnalyticsGranted?: boolean;
    __jrwAnalyticsConfiguredId?: string;
  }
}

const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? "";
const validMeasurementId = /^G-[A-Z0-9]{6,20}$/i.test(measurementId) ? measurementId : "";
const campaignParameters = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
const fileExtensions = new Set(["pdf", "doc", "docx", "xls", "xlsx", "csv", "zip", "mp3", "mp4", "mov"]);
const piiPatterns = [/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i, /\+?\d[\d\s().-]{7,}\d/];

function safeCampaignValue(value: string) {
  if (value.length > 100 || piiPatterns.some((pattern) => pattern.test(value))) return "";
  const safe = value.replace(/[^a-zA-Z0-9._-]/g, "");
  return /^\d{8,}$/.test(safe) ? "" : safe.slice(0, 100);
}

function safePageLocation() {
  const url = new URL(window.location.href);
  const query = new URLSearchParams();
  for (const key of campaignParameters) {
    const value = url.searchParams.get(key);
    if (value) {
      const safe = safeCampaignValue(value);
      if (safe) query.set(key, safe);
    }
  }
  const search = query.toString();
  return `${url.origin}${url.pathname}${search ? `?${search}` : ""}`;
}

function safeReferrer() {
  if (!document.referrer) return "";
  try {
    return new URL(document.referrer).origin;
  } catch {
    return "";
  }
}

function getGtag() {
  window.dataLayer = window.dataLayer ?? [];
  window.gtag = window.gtag ?? ((...args: unknown[]) => window.dataLayer?.push(args));
  return window.gtag;
}

function updateGoogleConsent(analytics: boolean) {
  if (!window.gtag) return;
  window.gtag("consent", "update", {
    analytics_storage: analytics ? "granted" : "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
}

function track(eventName: string, parameters: Record<string, string | number | undefined> = {}) {
  if (!window.__jrwAnalyticsGranted || !window.gtag) return;
  const safeParameters = Object.fromEntries(
    Object.entries(parameters).filter(([, value]) => value !== undefined),
  );
  window.gtag("event", eventName, safeParameters);
}

function safeLabel(element: HTMLElement) {
  const label = (element.getAttribute("aria-label") || element.textContent || "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 80);
  return label && !piiPatterns.some((pattern) => pattern.test(label)) ? label : undefined;
}

function linkTarget(anchor: HTMLAnchorElement) {
  const href = anchor.getAttribute("href");
  if (!href) return { type: "unknown" };
  try {
    const url = new URL(href, window.location.origin);
    if (url.protocol === "mailto:") return { type: "email" };
    if (url.protocol === "tel:") return { type: "phone" };
    if (url.hostname === "wa.me" || url.hostname.endsWith("whatsapp.com")) return { type: "whatsapp" };
    if (url.origin !== window.location.origin) return { type: "external", domain: url.hostname };
    return { type: "internal", path: url.pathname };
  } catch {
    return { type: "unknown" };
  }
}

function onDocumentClick(event: MouseEvent) {
  if (!window.__jrwAnalyticsGranted) return;
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;
  if (target.closest("#cookie-notice, #cookie-dialog, #cookie-settings")) return;

  const custom = target.closest<HTMLElement>("[data-analytics-event]");
  if (custom) {
    const name = custom.dataset.analyticsEvent;
    if (name === "service_quote_click") {
      const anchor = custom instanceof HTMLAnchorElement ? custom : custom.closest("a[href]");
      const destination = anchor instanceof HTMLAnchorElement ? linkTarget(anchor) : undefined;
      track(name, { service_id: custom.dataset.serviceId, link_path: destination?.type === "internal" ? destination.path : undefined });
      return;
    }
    if (name === "video_open") {
      track(name, { video_id: custom.dataset.videoId, video_category: custom.dataset.videoCategory });
      return;
    }
    if (name === "currency_toggle") {
      track(name);
      return;
    }
  }

  const anchor = target.closest<HTMLAnchorElement>("a[href]");
  if (anchor) {
    const destination = linkTarget(anchor);
    const label = safeLabel(anchor);
    const locale = window.location.pathname.split("/")[1];
    if (destination.type === "email" || destination.type === "phone" || destination.type === "whatsapp") {
      track("contact_click", { method: destination.type, link_label: label });
      return;
    }
    if (destination.type === "external") {
      track("outbound_click", { link_domain: destination.domain, link_label: label });
      return;
    }
    if (destination.type === "internal" && destination.path) {
      const targetLocale = destination.path.split("/")[1];
      if ((targetLocale === "es" || targetLocale === "en") && (locale === "es" || locale === "en") && targetLocale !== locale) {
        track("language_switch", { from_locale: locale, to_locale: targetLocale });
        return;
      }
      const extension = destination.path.split(".").pop()?.toLowerCase();
      if (extension && fileExtensions.has(extension)) {
        track("file_download", { file_extension: extension, link_path: destination.path });
        return;
      }
      const section = anchor.hash.replace(/^#/, "");
      if (section && /^[a-z0-9-]{1,40}$/i.test(section)) {
        track("section_navigation", { section_id: section });
        return;
      }
      track("link_click", { link_path: destination.path, link_label: label });
      return;
    }
  }

  const button = target.closest<HTMLButtonElement>("button,[role='button']");
  if (button && !button.closest("form") && button.dataset.analyticsEvent !== "service_quote_click") {
    track("button_click", { button_id: button.id || undefined, button_label: safeLabel(button) });
  }
}

export default function GoogleAnalytics({ enabled }: { enabled: boolean }) {
  const pathname = usePathname();

  useEffect(() => {
    if (!enabled || !validMeasurementId) {
      window.__jrwAnalyticsGranted = false;
      updateGoogleConsent(false);
      return;
    }

    const gtag = getGtag();
    gtag("consent", "default", {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    gtag("consent", "update", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    gtag("js", new Date());

    if (window.__jrwAnalyticsConfiguredId !== validMeasurementId) {
      gtag("config", validMeasurementId, {
        send_page_view: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
      });
      window.__jrwAnalyticsConfiguredId = validMeasurementId;
    }

    window.__jrwAnalyticsGranted = true;
    if (!document.querySelector(`script[data-jrw-ga="${validMeasurementId}"]`)) {
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(validMeasurementId)}`;
      script.dataset.jrwGa = validMeasurementId;
      document.head.appendChild(script);
    }
  }, [enabled]);

  useEffect(() => {
    if (!enabled || !validMeasurementId) return;

    track("page_view", {
      page_location: safePageLocation(),
      page_referrer: safeReferrer(),
      page_title: document.title.slice(0, 120),
    });

    const startedForms = new WeakSet<HTMLFormElement>();
    const onFocus = (event: FocusEvent) => {
      if (!(event.target instanceof HTMLElement)) return;
      const form = event.target.closest<HTMLFormElement>("form");
      if (!form || startedForms.has(form) || !(event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement || event.target instanceof HTMLSelectElement)) return;
      startedForms.add(form);
      track("form_start", { form_id: form.dataset.analyticsForm || form.id || "form" });
    };
    const onSubmit = (event: Event) => {
      const form = event.target;
      if (!(form instanceof HTMLFormElement)) return;
      track("generate_lead", { form_id: form.dataset.analyticsForm || form.id || "form" });
    };
    const milestones = new Set<number>();
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        ticking = false;
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        if (scrollable <= 0) return;
        const depth = Math.floor((window.scrollY / scrollable) * 100);
        for (const milestone of [25, 50, 75, 90]) {
          if (depth >= milestone && !milestones.has(milestone)) {
            milestones.add(milestone);
            track("scroll_depth", { percent: milestone });
            if (milestone === 90 && window.location.pathname.includes("/blog/")) track("blog_read", { percent: 90 });
          }
        }
      });
    };

    document.addEventListener("click", onDocumentClick);
    document.addEventListener("focusin", onFocus);
    document.addEventListener("submit", onSubmit, true);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      document.removeEventListener("click", onDocumentClick);
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("submit", onSubmit, true);
      window.removeEventListener("scroll", onScroll);
    };
  }, [enabled, pathname]);

  return null;
}
