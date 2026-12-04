import { NextResponse } from "next/server";
import { SITE } from "@/lib/site";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Payload = {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
};

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = (await req.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  // Honeypot: si un bot lo completa, respondemos OK sin enviar nada.
  if (str(body.website, 50)) return NextResponse.json({ ok: true });

  const name = str(body.name, 120);
  const email = str(body.email, 200);
  const subject = str(body.subject, 160) || "Contacto web";
  const message = str(body.message, 5000);

  if (!name || !message || !EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // Sin proveedor configurado: queda registrado en el log del servidor (dev).
    console.warn("[contact] RESEND_API_KEY no configurada. Mensaje:", { name, email, subject, message });
    return NextResponse.json({ ok: true });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? "Web <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO ?? SITE.email],
      reply_to: email,
      subject: `[${SITE.name}] ${subject}`,
      text: `De: ${name} <${email}>\n\n${message}`,
    }),
  });

  if (!res.ok) return NextResponse.json({ ok: false }, { status: 502 });
  return NextResponse.json({ ok: true });
}
