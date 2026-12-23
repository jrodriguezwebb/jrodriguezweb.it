"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Locale } from "@/app/i18n-config";
import { track, interactionContext } from "./analytics";
import { getMessages } from "./messages";

const subjectLimit = 200;
const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();

export default function ContactForm({ locale, initialSubject }: { locale: Locale; initialSubject?: string }) {
  const m = getMessages(locale).form;
  const subjectInput = useRef<HTMLInputElement>(null);
  const submitting = useRef(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  useEffect(() => {
    const key = locale === "es" ? "asunto" : "subject";
    const subject = initialSubject?.trim() || new URLSearchParams(location.search).get(key)?.trim();
    if (subject && subjectInput.current && !subjectInput.current.value) {
      subjectInput.current.value = subject.slice(0, subjectLimit);
    }
  }, [locale, initialSubject]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const context = interactionContext(form);

    if (!accessKey) {
      setStatus("error");
      return;
    }

    submitting.current = true;
    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          name: String(data.get("name") || "").trim(),
          email: String(data.get("email") || "").trim(),
          subject: String(data.get("subject") || "").trim(),
          message: String(data.get("message") || "").trim(),
          botcheck: data.get("botcheck") === "on",
          from_name: "jrodriguezweb.it",
        }),
      });
      const result = await response.json() as { success?: boolean };
      if (!response.ok || !result.success) throw new Error("Submission failed");
      form.reset();
      setStatus("sent");
      track("generate_lead", { ...context, form_id: "contact" });
    } catch {
      setStatus("error");
    } finally {
      submitting.current = false;
    }
  }

  return (
    <form className="new-contact-form" data-analytics-form="contact" action="https://api.web3forms.com/submit" method="POST" onSubmit={submit}>
      {accessKey && <input type="hidden" name="access_key" value={accessKey} />}
      <input type="hidden" name="from_name" value="jrodriguezweb.it" />
      <div className="contact-fields">
        <label>{m.name}<input name="name" autoComplete="name" required maxLength={150} /></label>
        <label>{m.email}<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
      </div>
      <label>{m.subject}<input ref={subjectInput} name="subject" required maxLength={subjectLimit} /></label>
      <label>{m.message}<textarea name="message" rows={7} required maxLength={10000} /></label>
      <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" />
      {!accessKey && <p>{m.unavailable}</p>}
      <button className="button button-primary" type="submit" disabled={!accessKey || status === "sending"}>
        {status === "sending" ? m.sending : m.send}
      </button>
      <p role="status" aria-live="polite">
        {status === "sent" ? m.sent : status === "error" ? m.error : ""}
      </p>
    </form>
  );
}
