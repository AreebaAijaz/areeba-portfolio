import { NextResponse } from "next/server";

export const runtime = "nodejs";

type Payload = {
  name: string;
  email: string;
  company?: string;
  service?: string;
  budget?: string;
  timeline?: string;
  message: string;
  website?: string; // honeypot
};

const hits = new Map<string, number[]>();
function rateLimited(ip: string, limit = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(ip, list);
  return list.length > limit;
}

const esc = (s = "") =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Bots fill hidden fields — pretend success, send nothing.
  if (body.website) return NextResponse.json({ ok: true });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "Too many messages. Please try again later." }, { status: 429 });
  }

  const name = (body.name || "").trim().slice(0, 100);
  const email = (body.email || "").trim().slice(0, 200);
  const message = (body.message || "").trim().slice(0, 5000);
  const data = {
    name,
    email,
    company: (body.company || "").trim().slice(0, 150),
    service: (body.service || "").slice(0, 80),
    budget: (body.budget || "").slice(0, 50),
    timeline: (body.timeline || "").slice(0, 50),
    message,
    submittedAt: new Date().toISOString(),
    source: "portfolio-contact-form",
  };

  if (name.length < 2) return NextResponse.json({ ok: false, error: "Please enter your name." }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return NextResponse.json({ ok: false, error: "Please enter a valid email." }, { status: 400 });
  if (message.length < 10)
    return NextResponse.json({ ok: false, error: "Please tell me a little more (10+ characters)." }, { status: 400 });

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || "areebaaijaz.dev@gmail.com";
  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

  if (!webhook && !resendKey) {
    console.error("[contact] No delivery configured. Set RESEND_API_KEY and/or CONTACT_WEBHOOK_URL.", data);
    return NextResponse.json(
      { ok: false, error: "The form isn't connected yet. Please email areebaaijaz.dev@gmail.com directly." },
      { status: 503 }
    );
  }

  const tasks: Promise<Response>[] = [];

  // Option A: n8n / Zapier / Make webhook (e.g. → Gmail + Google Sheets + Slack)
  if (webhook) {
    tasks.push(
      fetch(webhook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) })
    );
  }

  // Option B: email via Resend
  if (resendKey) {
    const rows = [
      ["Name", data.name],
      ["Email", data.email],
      ["Company", data.company],
      ["Service", data.service],
      ["Budget", data.budget],
      ["Timeline", data.timeline],
    ]
      .filter(([, v]) => v)
      .map(([k, v]) => `<tr><td style="padding:6px 12px;color:#5b5b6e">${k}</td><td style="padding:6px 12px"><b>${esc(v)}</b></td></tr>`)
      .join("");
    tasks.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: data.email,
          subject: `New project inquiry from ${data.name}${data.service ? ` — ${data.service}` : ""}`,
          html: `<div style="font-family:system-ui,sans-serif;max-width:560px">
            <h2 style="color:#6d4aff">New message from your portfolio</h2>
            <table style="border-collapse:collapse">${rows}</table>
            <p style="white-space:pre-wrap;background:#f6f5fb;padding:16px;border-radius:12px">${esc(data.message)}</p>
            <p style="color:#5b5b6e;font-size:12px">Reply to this email to answer ${esc(data.name)} directly.</p>
          </div>`,
        }),
      })
    );
  }

  const results = await Promise.allSettled(tasks);
  const delivered = results.some((r) => r.status === "fulfilled" && r.value.ok);
  if (!delivered) {
    for (const r of results) {
      if (r.status === "fulfilled") console.error("[contact] delivery failed", r.value.status, await r.value.text().catch(() => ""));
      else console.error("[contact] delivery error", r.reason);
    }
    return NextResponse.json(
      { ok: false, error: "Couldn't send right now. Please email areebaaijaz.dev@gmail.com." },
      { status: 502 }
    );
  }
  return NextResponse.json({ ok: true });
}
