"use client";

import { useState } from "react";
import { content } from "@/data/content";
import { site } from "@/data/site";
import { IconMail, IconMessageCircle } from "@/components/icons";
import { useT } from "@/components/LanguageProvider";

const copy = content.feedback;

export function Feedback({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const t = useT();
  const FeedbackHeading = headingLevel === 2 ? "h2" : "h3";
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  function send(channel: "whatsapp" | "email") {
    const lines = [
      t(...copy.messageIntro),
      ...(name.trim() ? [`${t(...copy.nameLabel)}: ${name.trim()}`] : []),
      "",
      message.trim(),
    ];
    const body = lines.join("\n");

    if (channel === "whatsapp") {
      const digits = site.whatsappNumber.replace(/\D/g, "");
      const intlNumber = digits.startsWith("0") ? `62${digits.slice(1)}` : digits;
      const url = `https://wa.me/${intlNumber}?text=${encodeURIComponent(body)}`;
      window.open(url, "_blank", "noopener,noreferrer");
      setStatus(t(...copy.whatsappReady));
      return;
    }

    if (!site.email) {
      setStatus(t(...copy.emailNotConfigured));
      return;
    }

    const subject = encodeURIComponent(t(...copy.emailSubject));
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${encodeURIComponent(body)}`;
    setStatus(t(...copy.emailReady));
  }

  return (
    <section
      aria-labelledby="feedback-title"
      className="rounded-2xl border border-line/70 bg-ink/50 p-5 sm:p-7"
    >
      <FeedbackHeading id="feedback-title" className="text-xl font-semibold text-fg">
        {t(...copy.title)}
      </FeedbackHeading>
      <p className="mt-2 text-sm text-muted">{t(...copy.description)}</p>

      <form className="mt-5 grid gap-3" onSubmit={(event) => event.preventDefault()}>
        <label className="grid gap-1.5 text-sm text-fg">
          {t(...copy.nameLabel)}
          <span className="text-xs text-muted">{t(...copy.optional)}</span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={40}
            autoComplete="name"
            className="rounded-lg border border-line bg-surface/40 px-3 py-2.5 outline-none focus:border-accent"
            placeholder={t(...copy.namePlaceholder)}
          />
        </label>

        <label className="grid gap-1.5 text-sm text-fg">
          {t(...copy.messageLabel)}
          <textarea
            required
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            maxLength={1000}
            rows={4}
            className="resize-y rounded-lg border border-line bg-surface/40 px-3 py-2.5 outline-none focus:border-accent"
            placeholder={t(...copy.messagePlaceholder)}
          />
        </label>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={!message.trim()}
            onClick={(event) => {
              const form = event.currentTarget.form;
              if (form?.reportValidity()) {
                send("whatsapp");
              }
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-accent-soft disabled:cursor-not-allowed disabled:opacity-50"
          >
            <IconMessageCircle className="h-4 w-4" aria-hidden="true" />
            {t(...copy.whatsappCta)}
          </button>
          <button
            type="button"
            disabled={!message.trim()}
            onClick={(event) => {
              const form = event.currentTarget.form;
              if (form?.reportValidity()) {
                send("email");
              }
            }}
            className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-surface/50 px-4 py-2.5 text-sm font-medium text-fg transition-colors hover:border-accent/40 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <IconMail className="h-4 w-4 text-accent" aria-hidden="true" />
            {t(...copy.emailCta)}
          </button>
          {status ? (
            <p role="status" className="text-sm text-muted">
              {status}
            </p>
          ) : null}
        </div>
      </form>
    </section>
  );
}
