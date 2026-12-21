"use client";

import { useState } from "react";
import { content } from "@/data/content";
import { site, whatsappUrl } from "@/data/site";
import { IconCopy, IconMail, IconMessageCircle } from "@/components/icons";
import { useT } from "@/components/LanguageProvider";

const copy = content.feedback;

export function Feedback({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const t = useT();
  const FeedbackHeading = headingLevel === 2 ? "h2" : "h3";
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "whatsappReady" | "emailReady" | "copied" | "manualCopy" | null
  >(null);

  const body = [
    t(...copy.messageIntro),
    ...(name.trim() ? [`${t(...copy.nameLabel)}: ${name.trim()}`] : []),
    "",
    message.trim(),
  ].join("\r\n");
  const empty = !message.trim();

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(body);
      setStatus("copied");
    } catch {
      setStatus("manualCopy");
    }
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

      <form
        className="mt-5 grid grid-cols-1 gap-4"
        onChange={() => setStatus(null)}
        onSubmit={(event) => {
          event.preventDefault();
          if (empty) return;
          const button = (event.nativeEvent as SubmitEvent).submitter;
          const channel = button?.getAttribute("value");
          const text = encodeURIComponent(body);
          if (channel === "whatsapp") {
            window.open(`${whatsappUrl}?text=${text}`, "_blank", "noopener,noreferrer");
            setStatus("whatsappReady");
          } else if (channel === "email" && site.email) {
            const subject = encodeURIComponent(t(...copy.emailSubject));
            window.location.href = `mailto:${site.email}?subject=${subject}&body=${text}`;
            setStatus("emailReady");
          }
        }}
      >
        <label className="grid min-w-0 grid-cols-1 gap-1.5 text-sm text-fg">
          <span>
            {t(...copy.nameLabel)} <span className="text-xs text-muted">({t(...copy.optional)})</span>
          </span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={40}
            autoComplete="name"
            className="min-w-0 rounded-lg border border-line-strong/70 bg-surface/60 px-3 py-2.5 text-base placeholder:text-muted focus:border-accent sm:text-sm"
            placeholder={t(...copy.namePlaceholder)}
          />
        </label>

        <label className="grid min-w-0 grid-cols-1 gap-1.5 text-sm text-fg">
          <span className="flex justify-between gap-2">
            {t(...copy.messageLabel)}
            <span aria-hidden="true" className="text-xs tabular-nums text-muted">{message.length}/1000</span>
          </span>
          <textarea
            required
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            maxLength={1000}
            rows={4}
            className="resize-y min-w-0 rounded-lg border border-line-strong/70 bg-surface/60 px-3 py-2.5 text-base placeholder:text-muted focus:border-accent sm:text-sm"
            placeholder={t(...copy.messagePlaceholder)}
          />
        </label>

        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
          <button
            type="submit"
            value="whatsapp"
            disabled={empty}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-accent px-3 text-sm font-semibold text-ink transition-colors hover:bg-accent-soft disabled:cursor-not-allowed disabled:opacity-60 sm:px-4"
          >
            <IconMessageCircle className="h-4 w-4" />
            {t(...copy.whatsappCta)}
            <span className="sr-only">{t(...content.common.newTab)}</span>
          </button>
          {site.email && (
            <button
              type="submit"
              value="email"
              disabled={empty}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line-strong bg-surface/50 px-3 text-sm font-medium text-fg transition-colors hover:border-accent disabled:cursor-not-allowed disabled:opacity-60 sm:px-4"
            >
              <IconMail className="h-4 w-4 text-accent" />
              {t(...copy.emailCta)}
            </button>
          )}
          <button
            type="button"
            disabled={empty}
            onClick={copyMessage}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-3 text-sm font-medium text-muted hover:text-accent disabled:cursor-not-allowed disabled:opacity-60"
          >
            <IconCopy className="h-4 w-4" />
            {t(...copy.copyMessage)}
          </button>
        </div>
        <p role="status" className="text-sm text-muted empty:hidden">
          {status && t(...copy[status])}
        </p>
        {status === "manualCopy" && (
          <textarea
            readOnly
            rows={5}
            aria-label={t(...copy.copyMessage)}
            className="min-w-0 rounded-lg border border-line bg-surface p-3 text-base text-fg"
            value={body}
            onFocus={(event) => event.currentTarget.select()}
          />
        )}
      </form>
    </section>
  );
}
