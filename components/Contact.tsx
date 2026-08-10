"use client";

import { FormEvent, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CONTACT, SITE } from "@/data/site-config";
import SocialIcons from "./SocialIcons";

type Status = "idle" | "loading" | "success" | "error";

const PROJECT_TYPES = ["Community & Ambassador Program", "Social Media & Content", "Events & Partnerships", "Other"];
const BUDGETS = ["Under $1,000", "$1,000 – $5,000", "$5,000 – $15,000", "Let's discuss"];

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setFieldErrors({});
    setFormError("");

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      company: String(data.get("company") || ""),
      projectType: String(data.get("projectType") || ""),
      budget: String(data.get("budget") || ""),
      message: String(data.get("message") || ""),
      website: String(data.get("website") || ""), // honeypot
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json().catch(() => ({}));

      if (!res.ok) {
        if (result.errors) {
          setFieldErrors(result.errors);
          setStatus("idle");
        } else {
          setFormError(
            `${result.error || "Something went wrong."} Please email ${CONTACT.email} directly.`
          );
          setStatus("error");
        }
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setFormError(
        `Something went wrong sending your message. Please email ${CONTACT.email} directly.`
      );
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow mb-5">Contact</p>
          <h2 className="section-heading">
            Have a project in mind? Let&apos;s build something great.
          </h2>
          <p className="mt-6 text-lg text-ink-secondary leading-relaxed max-w-md">
            Tell me a bit about your brand and what you&apos;re trying to grow. I&apos;ll get back
            to you personally.
          </p>

          <SocialIcons className="mt-10" iconClassName="h-5 w-5" />

          <div className="mt-8 space-y-4 text-sm">
            <a href={`mailto:${CONTACT.email}`} className="link-underline flex items-center gap-3 text-ink">
              <span className="text-muted">Email</span> {CONTACT.email}
            </a>
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline flex items-center gap-3 text-ink"
            >
              <span className="text-muted">LinkedIn</span> Connect on LinkedIn
            </a>
            <a
              href={CONTACT.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline flex items-center gap-3 text-ink"
            >
              <span className="text-muted">X / Twitter</span> Follow along
            </a>
            <a
              href={CONTACT.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline flex items-center gap-3 text-ink"
            >
              <span className="text-muted">Telegram</span> Message on Telegram
            </a>
            <p className="flex items-center gap-3 text-ink">
              <span className="text-muted">Location</span> {SITE.location}
            </p>
            <p className="flex items-center gap-3 text-ink">
              <span className="h-2 w-2 rounded-full bg-emerald-500" /> {SITE.availability}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="rounded-2xl border border-border bg-surface p-10 text-center"
              >
                <h3 className="font-display text-2xl font-semibold text-ink">Message sent.</h3>
                <p className="mt-3 text-ink-secondary">
                  Thanks for reaching out. I&apos;ll get back to you as soon as possible.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="btn-secondary mt-6"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                noValidate
                className="space-y-6"
              >
                {/* Honeypot field — hidden from real users, visible to bots */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <Field label="Name" name="name" required error={fieldErrors.name} />
                  <Field label="Email" name="email" type="email" required error={fieldErrors.email} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <Field label="Company" name="company" />
                  <SelectField label="Project Type" name="projectType" options={PROJECT_TYPES} />
                </div>

                <SelectField label="Budget (optional)" name="budget" options={BUDGETS} />

                <div>
                  <label htmlFor="message" className="text-sm font-medium text-ink">
                    Message <span className="text-accent">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={fieldErrors.message ? "message-error" : undefined}
                    className="mt-2 w-full rounded-xl border border-border bg-bg px-4 py-3 text-ink placeholder:text-muted focus:border-ink transition-colors"
                    placeholder="Tell me about your project, goals, and timeline..."
                  />
                  {fieldErrors.message && (
                    <p id="message-error" className="mt-2 text-sm text-red-600">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                {formError && <p className="text-sm text-red-600">{formError}</p>}

                <button type="submit" disabled={status === "loading"} className="btn-primary w-full sm:w-auto">
                  {status === "loading" ? "Sending..." : "Start a Conversation →"}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  error,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  error?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-medium text-ink">
        {label} {required && <span className="text-accent">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className="mt-2 w-full rounded-xl border border-border bg-bg px-4 py-3 text-ink placeholder:text-muted focus:border-ink transition-colors"
      />
      {error && (
        <p id={`${name}-error`} className="mt-2 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

function SelectField({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-medium text-ink">
        {label}
      </label>
      <select
        id={name}
        name={name}
        defaultValue=""
        className="mt-2 w-full rounded-xl border border-border bg-bg px-4 py-3 text-ink focus:border-ink transition-colors"
      >
        <option value="" disabled>
          Select an option
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}
