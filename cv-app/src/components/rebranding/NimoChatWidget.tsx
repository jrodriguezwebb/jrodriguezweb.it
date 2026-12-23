"use client";

import { useEffect } from "react";
import type { Locale } from "@/app/i18n-config";
import { nimoChatAdapter } from "@/lib/nimo-chat-adapter";
import { useSitePreferences } from "./SitePreferences";

const NIMO_CHAT_SCRIPT = "https://nimobase.com/chat/v0.2.1/nimo-chat.js";
let nimoChatScript: Promise<void> | null = null;

function loadNimoChatScript() {
  if (customElements.get("nimo-chat")) return Promise.resolve();
  if (!nimoChatScript) {
    nimoChatScript = new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.type = "module";
      script.src = NIMO_CHAT_SCRIPT;
      script.addEventListener("load", () => resolve(), { once: true });
      script.addEventListener("error", () => reject(new Error("Nimo Chat failed to load")), { once: true });
      document.head.append(script);
    }).catch((error: unknown) => {
      nimoChatScript = null;
      throw error;
    });
  }
  return nimoChatScript;
}

export default function NimoChatWidget({ locale }: { locale: Locale }) {
  const { externalMedia } = useSitePreferences();

  useEffect(() => {
    if (!externalMedia) return;

    let cancelled = false;
    const widget = document.createElement("nimo-chat") as HTMLElement & { adapter: typeof nimoChatAdapter };
    const attributes: Record<string, string> = {
      endpoint: "/api/chat",
      name: "Nimo",
      lang: locale,
      welcome: locale === "es"
        ? "¡Hola! ¿Qué tal? Soy Nimo. ¿En qué puedo ayudarte?"
        : "Hi there! I'm Nimo. How can I help you today?",
      theme: "auto",
      position: "bottom-right",
    };
    for (const [name, value] of Object.entries(attributes)) widget.setAttribute(name, value);

    void loadNimoChatScript()
      .then(() => {
        if (cancelled) return;
        widget.adapter = nimoChatAdapter;
        document.body.append(widget);
      })
      .catch(() => {
        // Keep the site usable if the optional chat script is unavailable.
      });

    return () => {
      cancelled = true;
      widget.remove();
    };
  }, [externalMedia, locale]);

  return null;
}
