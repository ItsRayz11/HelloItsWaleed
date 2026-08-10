import { NextRequest, NextResponse } from "next/server";
import { CONTACT } from "@/data/site-config";

type ContactPayload = {
  name: string;
  email: string;
  company?: string;
  projectType?: string;
  budget?: string;
  message: string;
  website?: string; // honeypot — real users never fill this in
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Inbox the enquiry lands in. Defaults to the address published on the site. */
const TO_EMAIL = process.env.CONTACT_TO_EMAIL || CONTACT.email;

/**
 * Sender address. Resend only accepts a domain you've verified with them; until
 * helloitswaleed.com is verified, their shared onboarding@resend.dev works and
 * delivers to the account owner's own address.
 */
const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(req: NextRequest) {
  let body: ContactPayload;

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot: bots fill every field, humans never see this one.
  if (body.website) {
    return NextResponse.json({ ok: true });
  }

  const errors: Record<string, string> = {};
  if (!body.name || body.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!body.email || !EMAIL_RE.test(body.email)) errors.email = "Please enter a valid email.";
  if (!body.message || body.message.trim().length < 10)
    errors.message = "Please add a few more details about your project.";

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ errors }, { status: 422 });
  }

  const name = body.name.trim();
  const email = body.email.trim();
  const company = body.company?.trim() || "Not provided";
  const projectType = body.projectType?.trim() || "Not specified";
  const budget = body.budget?.trim() || "Not specified";
  const message = body.message.trim();

  const apiKey = process.env.RESEND_API_KEY;

  // Without a key nothing can be delivered. Fail loudly rather than showing the
  // sender a "Message sent" screen for an enquiry that went nowhere.
  if (!apiKey) {
    console.error(
      "RESEND_API_KEY is not set — contact form submission was NOT delivered:",
      { name, email, company, projectType, budget, message }
    );
    return NextResponse.json(
      { error: "The contact form isn't configured to send mail yet." },
      { status: 503 }
    );
  }

  const rows: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Company", company],
    ["Project Type", projectType],
    ["Budget", budget],
  ];

  const text = [
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    "Message:",
    message,
  ].join("\n");

  const html = `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;line-height:1.6;color:#111;max-width:600px">
      <h2 style="margin:0 0 4px;font-size:20px">New enquiry from ${escapeHtml(name)}</h2>
      <p style="margin:0 0 24px;color:#666;font-size:14px">Sent from the helloitswaleed.com contact form</p>
      <table cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;font-size:14px">
        ${rows
          .map(
            ([label, value]) => `
        <tr>
          <td style="padding:8px 16px 8px 0;color:#666;white-space:nowrap;vertical-align:top;border-bottom:1px solid #eee">${label}</td>
          <td style="padding:8px 0;border-bottom:1px solid #eee">${escapeHtml(value)}</td>
        </tr>`
          )
          .join("")}
      </table>
      <p style="margin:24px 0 8px;color:#666;font-size:14px">Message</p>
      <div style="white-space:pre-wrap;padding:16px;background:#f7f7f7;border-radius:8px;font-size:14px">${escapeHtml(message)}</div>
      <p style="margin:24px 0 0;color:#666;font-size:13px">Reply to this email to respond to ${escapeHtml(name)} directly.</p>
    </div>
  `;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: [TO_EMAIL],
        // Hitting reply in the inbox goes straight back to the person who wrote in.
        reply_to: email,
        subject: `New enquiry from ${name}${company !== "Not provided" ? ` (${company})` : ""}`,
        text,
        html,
      }),
    });

    if (!res.ok) {
      const detail = await res.text();
      console.error("Resend rejected the contact email:", res.status, detail);
      return NextResponse.json(
        { error: "Couldn't send your message right now." },
        { status: 502 }
      );
    }
  } catch (err) {
    console.error("Failed to reach the email provider:", err);
    return NextResponse.json(
      { error: "Couldn't send your message right now." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
