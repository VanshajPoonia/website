// Project enquiries. Delivered by email through Resend when the environment
// is configured; otherwise the visitor is told to email or call instead, so
// nothing is silently dropped. Each enquiry is also filed in the CRM
// (crm.kreativvantage.com) after the response is sent.

import { after } from "next/server";

const MAX = { name: 120, business: 160, email: 200, phone: 40, website: 300, budget: 60, message: 5000 };
const hits = new Map<string, number[]>();

function clean(v: unknown, max: number) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

// Single-line fields end up in the email subject, so drop line breaks and control characters.
function line(v: unknown, max: number) {
  return clean(v, max).replace(/[\u0000-\u001f\u007f]+/g, " ");
}

// Plain domains are kept. Links with a scheme other than http or https are dropped.
function link(v: unknown, max: number) {
  const raw = line(v, max);
  try {
    const url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(raw) ? raw : `https://${raw}`);
    return /^https?:$/.test(url.protocol) ? raw : "";
  } catch {
    return "";
  }
}

function esc(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 2000) {
    for (const [k, v] of hits) if (now - v[v.length - 1] >= 10 * 60_000) hits.delete(k);
  }
  return recent.length > 5;
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "The form data could not be read." }, { status: 400 });
  }

  // Bots fill the hidden field or submit instantly. Pretend success.
  if (clean(body.company_url, 200) || Number(body.elapsed) < 2500) {
    return Response.json({ ok: true });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) {
    return Response.json({ error: "Too many messages from this connection. Please wait a few minutes." }, { status: 429 });
  }

  const name = line(body.name, MAX.name);
  const email = line(body.email, MAX.email);
  const message = clean(body.message, MAX.message);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
    return Response.json({ error: "Please add your name, a valid email and a short message." }, { status: 422 });
  }
  const fields = {
    Name: name,
    Business: line(body.business, MAX.business),
    Email: email,
    Phone: line(body.phone, MAX.phone),
    Website: link(body.website, MAX.website),
    Needs: Array.isArray(body.needs) ? body.needs.map((n) => clean(n, 60)).filter(Boolean).join(", ") : "",
    Budget: clean(body.budget, MAX.budget),
  };

  // Best effort: a CRM outage must never cost us the enquiry email.
  const crmUrl = process.env.CRM_INBOUND_URL;
  const crmKey = process.env.CRM_INBOUND_KEY;
  if (crmUrl && crmKey) {
    after(async () => {
      try {
        await fetch(crmUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-crm-key": crmKey },
          body: JSON.stringify({
            name, email, message,
            business: fields.Business, phone: fields.Phone, website: fields.Website,
            needs: fields.Needs, budget: fields.Budget,
          }),
          signal: AbortSignal.timeout(8000),
        });
      } catch {}
    });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !to || !from) {
    return Response.json({ error: "Our form is not connected yet." }, { status: 503 });
  }

  const rows = Object.entries(fields)
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#626873">${k}</td><td style="padding:4px 0">${esc(v)}</td></tr>`)
    .join("");
  const html = `<table>${rows}</table><p style="white-space:pre-wrap;margin-top:16px">${esc(message)}</p>`;
  const text = `${Object.entries(fields)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n")}\n\n${message}`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `New project enquiry from ${name}${fields.Business ? `, ${fields.Business}` : ""}`,
      html,
      text,
    }),
  });
  if (!res.ok) {
    return Response.json({ error: "The message could not be delivered." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
