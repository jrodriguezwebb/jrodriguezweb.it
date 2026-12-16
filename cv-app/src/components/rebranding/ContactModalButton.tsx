"use client";

import { useId, useState } from "react";
import type { Locale } from "@/app/i18n-config";
import ContactForm from "./ContactForm";
import Icon from "./Icon";
import Modal from "./Modal";
import { getMessages } from "./messages";

export default function ContactModalButton({ locale, className }: { locale: Locale; className: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const m = getMessages(locale);

  return (
    <>
      <button type="button" className={className} aria-haspopup="dialog" aria-expanded={open}
        aria-controls={`contact-dialog-${id}`} onClick={() => setOpen(true)}>
        <Icon name="send" />{m.talk}
      </button>
      <Modal id={`contact-dialog-${id}`} open={open} onClose={() => setOpen(false)}
        labelledBy={`contact-dialog-title-${id}`} className="topic-dialog contact-dialog">
        <button type="button" className="dialog-close" onClick={() => setOpen(false)}
          aria-label={locale === "es" ? "Cerrar formulario" : "Close contact form"}>
          <Icon name="close" />
        </button>
        <h2 id={`contact-dialog-title-${id}`}>{m.talk}</h2>
        {open && <ContactForm locale={locale} />}
      </Modal>
    </>
  );
}
