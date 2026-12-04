"use client";

import { useState, type FormEvent } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { SITE } from "@/lib/site";

type Status = "idle" | "sending" | "ok" | "error" | "invalid";

const field =
  "w-full border-0 border-b border-neutral-300 bg-transparent py-3 text-base text-black outline-none transition-colors focus:border-black";

export default function ContactForm({ locale, t }: { locale: Locale; t: Dictionary }) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      setStatus("invalid");
      return;
    }
    setStatus("sending");
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    // Static hosting (GitHub Pages) has no API route: fall back to the visitor's email client.
    if (process.env.NEXT_PUBLIC_STATIC_SITE === "true") {
      const subject = data.subject || "Contacto web";
      const body = `${data.message}

— ${data.name} <${data.email}>`;
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      form.reset();
      return setStatus("ok");
    }
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, locale }),
      });
      if (res.status === 400) return setStatus("invalid");
      if (!res.ok) return setStatus("error");
      form.reset();
      setStatus("ok");
    } catch {
      setStatus("error");
    }
  }

  const c = t.contact;
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-8" aria-describedby="form-status">
      <div className="grid gap-8 md:grid-cols-2">
        <label className="block text-xs uppercase tracking-[0.18em] text-neutral-500">
          {c.name}
          <input name="name" type="text" required maxLength={120} autoComplete="name" className={field} />
        </label>
        <label className="block text-xs uppercase tracking-[0.18em] text-neutral-500">
          {c.email}
          <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
        </label>
      </div>
      <label className="block text-xs uppercase tracking-[0.18em] text-neutral-500">
        {c.subject}
        <input name="subject" type="text" maxLength={160} className={field} />
      </label>
      <label className="block text-xs uppercase tracking-[0.18em] text-neutral-500">
        {c.message}
        <textarea name="message" required rows={6} maxLength={5000} className={field} />
      </label>

      {/* honeypot anti-spam: los humanos no lo ven */}
      <input
        name="website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      <div className="flex flex-wrap items-center gap-6">
        <button
          type="submit"
          disabled={status === "sending"}
          className="bg-black px-8 py-3 text-xs uppercase tracking-[0.18em] text-white transition-opacity hover:opacity-80 disabled:opacity-50"
        >
          {status === "sending" ? c.sending : c.send}
        </button>
        <p id="form-status" role="status" aria-live="polite" className="text-sm text-neutral-600">
          {status === "ok" && c.ok}
          {status === "error" && c.error}
          {status === "invalid" && c.invalid}
        </p>
      </div>
    </form>
  );
}
