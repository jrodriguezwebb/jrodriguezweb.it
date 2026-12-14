"use client";

import { useEffect, useRef, type FormEvent } from "react";
import type { Locale } from "@/app/i18n-config";
import { getMessages } from "./messages";

const subjectLimit = 200;

export default function ContactForm({ locale }: { locale: Locale }) {
  const m = getMessages(locale).form;
  const subjectInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const key = locale === "es" ? "asunto" : "subject";
    const subject = new URLSearchParams(location.search).get(key)?.trim();
    if (subject && subjectInput.current && !subjectInput.current.value) {
      subjectInput.current.value = subject.slice(0, subjectLimit);
    }
  }, [locale]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = `${m.name}: ${String(data.get("name") || "")}\n${m.email}: ${String(data.get("email") || "")}\n\n${String(data.get("message") || "")}`;
    const subject = encodeURIComponent(String(data.get("subject") || ""));
    window.location.href = `mailto:jrodriguezweb.it@gmail.com?subject=${subject}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="new-contact-form" data-analytics-form="contact" onSubmit={submit}>
      <div className="contact-fields">
        <label>{m.name}<input name="name" autoComplete="name" required maxLength={150} /></label>
        <label>{m.email}<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
      </div>
      <label>{m.subject}<input ref={subjectInput} name="subject" required maxLength={subjectLimit} /></label>
      <label>{m.message}<textarea name="message" rows={7} required maxLength={10000} /></label>
      <p>{m.help}</p>
      <button className="button button-primary" type="submit">{m.send}</button>
    </form>
  );
}
