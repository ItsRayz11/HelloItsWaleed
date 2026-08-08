import { NextRequest, NextResponse } from "next/server";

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

  // TODO: wire up real delivery once you have a provider (e.g. Resend, Postmark, SMTP).
  // Example with Resend:
  //   await fetch("https://api.resend.com/emails", {
  //     method: "POST",
  //     headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
  //     body: JSON.stringify({ from: "site@yourdomain.com", to: CONTACT.email, subject: `New inquiry from ${body.name}`, text: body.message }),
  //   });
  console.log("New contact form submission:", {
    name: body.name,
    email: body.email,
    company: body.company,
    projectType: body.projectType,
    budget: body.budget,
    message: body.message,
  });

  return NextResponse.json({ ok: true });
}
