"use client";

import { useEffect, useId, useState } from "react";
import type { Locale } from "@/app/i18n-config";
import Icon, { type IconName } from "./Icon";
import { getMessages } from "./messages";

type Destination = { label: string; icon: IconName; href: string };

export default function PostShare({ locale, canonicalUrl, title, copyDestinations }: {
  locale: Locale;
  canonicalUrl: string;
  title: string;
  copyDestinations: Destination[];
}) {
  const { postShare: m, newTab } = getMessages(locale);
  const headingId = useId();
  const [nativeShareAvailable, setNativeShareAvailable] = useState(false);
  const [notice, setNotice] = useState<"copied" | "copyFailed" | "nativeFailed" | null>(null);

  useEffect(() => {
    setNativeShareAvailable(typeof navigator.share === "function");
  }, []);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(canonicalUrl);
      setNotice("copied");
    } catch {
      setNotice("copyFailed");
    }
  }

  async function openShareMenu() {
    try {
      await navigator.share({ title, url: canonicalUrl });
      setNotice(null);
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        setNotice("nativeFailed");
      }
    }
  }

  const encodedUrl = encodeURIComponent(canonicalUrl);
  const shareDestinations: Destination[] = [
    { label: "Facebook", icon: "facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}` },
    { label: "LinkedIn", icon: "linkedin", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}` },
  ];

  return (
    <section className="post-share" aria-labelledby={headingId}>
      <h2 id={headingId}>{m.heading}</h2>
      <div className="post-share-actions">
        {shareDestinations.map(({ label, icon, href }) => (
          <a className="post-share-action" key={label} href={href} target="_blank" rel="noopener noreferrer"
            aria-label={`${m.shareOn} ${label} (${newTab})`}>
            <Icon name={icon} />{label}
          </a>
        ))}
        <button className="post-share-action" type="button" onClick={copyLink}>
          <Icon name="link" />{m.copy}
        </button>
        {nativeShareAvailable && (
          <button className="post-share-action" type="button" onClick={openShareMenu}>
            <Icon name="share" />{m.native}
          </button>
        )}
      </div>
      <div className="post-share-secondary">
        <h3>{m.networkHeading}</h3>
        <div className="post-share-actions">
          {copyDestinations.map(({ label, icon, href }) => (
            <a className="post-share-action" key={label} href={href} target="_blank" rel="noopener noreferrer"
              onClick={copyLink} aria-label={`${m.copyAndOpen} ${label} (${newTab})`}>
              <Icon name={icon} />{label}
            </a>
          ))}
        </div>
      </div>
      <p className="post-share-status" role="status">{notice && m[notice]}</p>
      {notice === "copyFailed" && (
        <input className="post-share-url" type="text" aria-label={m.url} value={canonicalUrl} readOnly
          onFocus={(event) => event.currentTarget.select()} />
      )}
    </section>
  );
}
