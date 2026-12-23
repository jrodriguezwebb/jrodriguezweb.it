"use client";

import { useEffect } from "react";
import { interactionContext, normalizeVideoTitle, observeHomeImpressions, track } from "./analytics";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __jrwAnalyticsGranted?: boolean;
  }
}

const containerId = process.env.NEXT_PUBLIC_GTM_CONTAINER_ID?.trim() ?? "";
const validContainerId = /^GTM-[A-Z0-9]+$/i.test(containerId) ? containerId : "";
const measurementId = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID?.trim() ?? "";
const validMeasurementId = /^G-[A-Z0-9]+$/i.test(measurementId) ? measurementId : "";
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
  window.gtag = window.gtag ?? function gtag() {
    window.dataLayer?.push(arguments);
  };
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

  const context = interactionContext(target);
  const click = (name: string, parameters: Record<string, string | undefined> = {}) =>
    track(name, { ...context, ...parameters });
  const custom = target.closest<HTMLElement>("[data-analytics-event]");
  if (custom) {
    const { analyticsEvent, videoId, videoTitle, videoCategory, currency, direction, filterName } = custom.dataset;
    switch (analyticsEvent) {
      case "service_offer_open":
      case "service_quote_click": {
        const anchor = custom.closest<HTMLAnchorElement>("a[href]");
        const destination = anchor && linkTarget(anchor);
        return click(analyticsEvent, { link_path: destination?.type === "internal" ? destination.path : undefined });
      }
      case "service_package_select":
      case "service_checkout_start":
      case "service_details_open":
      case "project_open":
        return click(analyticsEvent);
      case "contact_open":
        return click(context.service_id ? "service_quote_click" : "contact_open");
      case "video_open":
        return click(analyticsEvent, { video_id: videoId, video_title: normalizeVideoTitle(videoTitle), video_category: videoCategory });
      case "video_carousel":
        return click(analyticsEvent, { direction });
      case "project_filter":
        return click(analyticsEvent, { filter_name: filterName });
      case "currency_toggle":
        return click(analyticsEvent, { currency: currency === "EUR" ? "USD" : "EUR" });
    }
  }

  const anchor = target.closest<HTMLAnchorElement>("a[href]");
  if (anchor) {
    const destination = linkTarget(anchor);
    const label = safeLabel(anchor);
    const locale = window.location.pathname.split("/")[1];
    if (destination.type === "email" || destination.type === "phone" || destination.type === "whatsapp") {
      click("contact_click", { method: destination.type, link_label: label });
      return;
    }
    if (destination.type === "external") {
      click("outbound_click", { link_domain: destination.domain, link_label: label });
      return;
    }
    if (destination.type === "internal" && destination.path) {
      const targetLocale = destination.path.split("/")[1];
      if ((targetLocale === "es" || targetLocale === "en") && (locale === "es" || locale === "en") && targetLocale !== locale) {
        click("language_switch", { from_locale: locale, to_locale: targetLocale });
        return;
      }
      const extension = destination.path.split(".").pop()?.toLowerCase();
      if (extension && fileExtensions.has(extension)) {
        click("file_download", { file_extension: extension, link_path: destination.path });
        return;
      }
      const section = anchor.hash.replace(/^#/, "");
      if (section && /^[a-z0-9-]{1,40}$/i.test(section)) {
        click("section_navigation", { section_id: section });
        return;
      }
      click("link_click", { link_path: destination.path, link_label: label });
      return;
    }
  }

  const button = target.closest<HTMLButtonElement>("button,[role='button']");
  if (button && !button.closest("form")) {
    click("button_click", { button_id: button.id || undefined, button_label: safeLabel(button) });
  }
}

export default function GoogleAnalytics({ enabled }: { enabled: boolean }) {
  const pathname = usePathname();

  useEffect(() => {
    if (!enabled || (!validContainerId && !validMeasurementId)) {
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
    window.__jrwAnalyticsGranted = true;
    if (validMeasurementId && !document.querySelector(`script[data-jrw-ga4="${validMeasurementId}"]`)) {
      gtag("js", new Date());
      gtag("config", validMeasurementId, {
        send_page_view: false,
        debug_mode: window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1",
      });
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(validMeasurementId)}`;
      script.dataset.jrwGa4 = validMeasurementId;
      document.head.appendChild(script);
    }
    if (!document.querySelector(`script[data-jrw-gtm="${validContainerId}"]`)) {
      window.dataLayer?.push({ "gtm.start": Date.now(), event: "gtm.js" });
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(validContainerId)}`;
      script.dataset.jrwGtm = validContainerId;
      document.head.appendChild(script);
    }
  }, [enabled]);

  useEffect(() => {
    if (!enabled || (!validContainerId && !validMeasurementId)) return;

    track("page_view", {
      page_location: safePageLocation(),
      page_referrer: safeReferrer(),
      page_title: document.title.slice(0, 120),
    });

    const startedForms = new WeakSet<HTMLFormElement>();
    const onFocus = (event: FocusEvent) => {
      if (!(event.target instanceof HTMLElement)) return;
      const form = event.target.closest<HTMLFormElement>("form");
      if (!form || form.dataset.analyticsForm !== "contact" || startedForms.has(form)) return;
      if (!event.target.matches("input,textarea,select")) return;
      startedForms.add(form);
      track("form_start", { ...interactionContext(form), form_id: "contact" });
    };
    const stopImpressions = /^\/(es|en)\/?$/.test(pathname) ? observeHomeImpressions() : undefined;
    const milestones = new Set<number>();
    let frame: number | undefined;
    const onScroll = () => {
      if (frame !== undefined) return;
      frame = window.requestAnimationFrame(() => {
        frame = undefined;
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

    document.addEventListener("click", onDocumentClick, true);
    document.addEventListener("focusin", onFocus);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      document.removeEventListener("click", onDocumentClick, true);
      document.removeEventListener("focusin", onFocus);
      stopImpressions?.();
      if (frame !== undefined) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [enabled, pathname]);

  return null;
}
