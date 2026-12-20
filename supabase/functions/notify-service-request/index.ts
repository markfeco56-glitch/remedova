/**
 * REMEDOVA Supabase Edge Function (Deno): notify-service-request
 *
 * External reference artifact for Supabase deployment. Validates incoming
 * service request notification payloads and dispatches an email alert when
 * RESEND_API_KEY and COMPANY_EMAIL secrets are configured in Supabase Vault/Env.
 */
import { serve } from "https://deno.land/std@0.224.0/http/server.ts";

const VALID_SERVICES = new Set([
  "sports-events",
  "hotel-tourism",
  "clinic-management",
  "construction",
  "oil-gas",
  "consultation"
]);

function clip(value: unknown, maxLen: number): string {
  return String(value ?? "").trim().slice(0, maxLen);
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

serve(async (req) => {
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ ok: false, error: "Method not allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json" }
    });
  }

  const contentLength = Number(req.headers.get("content-length") || 0);
  if (contentLength > 32768) {
    return new Response(JSON.stringify({ ok: false, error: "Payload too large" }), {
      status: 413,
      headers: { "Content-Type": "application/json" }
    });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ ok: false, error: "Invalid JSON payload" }), {
      status: 400,
      headers: { "Content-Type": "application/json" }
    });
  }

  const referenceId = clip(body.referenceId, 32);
  const fullName = clip(body.fullName, 120);
  const organization = clip(body.organization, 160);
  const email = clip(body.email, 160);
  const phone = clip(body.phone, 40);
  const service = clip(body.service, 40);
  const requirements = clip(body.requirements, 5000);
  const emailValid = email === "" || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

  if (
    !/^REM-[0-9]{8}-[A-F0-9]{6}$/.test(referenceId) ||
    fullName.length < 2 ||
    !emailValid ||
    phone.length < 6 ||
    !VALID_SERVICES.has(service) ||
    requirements.length < 5
  ) {
    return new Response(JSON.stringify({ ok: false, error: "Invalid request fields" }), {
      status: 400,
      headers: { "Content-Type": "application/json" }
    });
  }

  const resendApiKey = Deno.env.get("RESEND_API_KEY") || "";
  const companyEmail = Deno.env.get("COMPANY_EMAIL") || "";
  const fromEmail = Deno.env.get("NOTIFY_FROM_EMAIL") || "notifications@remedova.example";

  if (!resendApiKey || !companyEmail) {
    return new Response(
      JSON.stringify({
        ok: true,
        emailed: false,
        note: "Set RESEND_API_KEY and COMPANY_EMAIL secrets in Supabase to enable outbound alerts."
      }),
      { status: 202, headers: { "Content-Type": "application/json" } }
    );
  }

  const html = `
    <h2>New REMEDOVA Service Request (${escapeHtml(referenceId)})</h2>
    <p><strong>Name:</strong> ${escapeHtml(fullName)}</p>
    <p><strong>Organization:</strong> ${escapeHtml(organization || "—")}</p>
    <p><strong>Email:</strong> ${escapeHtml(email || "—")}</p>
    <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
    <p><strong>Service:</strong> ${escapeHtml(service)}</p>
    <p><strong>Requirements:</strong><br/>${escapeHtml(requirements).replaceAll("\n", "<br/>")}</p>
  `;

  const safeSubject = `REMEDOVA Request ${referenceId} — ${service}`.replace(/[\r\n]+/g, " ");
  let emailRes: Response;
  try {
    emailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [companyEmail],
        subject: safeSubject,
        html
      }),
      signal: AbortSignal.timeout(8000)
    });
  } catch {
    return new Response(JSON.stringify({ ok: false, error: "Notification provider unavailable" }), {
      status: 502,
      headers: { "Content-Type": "application/json" }
    });
  }

  if (!emailRes.ok) {
    return new Response(JSON.stringify({ ok: false, error: "Notification provider rejected request" }), {
      status: 502,
      headers: { "Content-Type": "application/json" }
    });
  }

  return new Response(JSON.stringify({ ok: true, emailed: true, referenceId }), {
    status: 200,
    headers: { "Content-Type": "application/json" }
  });
});
