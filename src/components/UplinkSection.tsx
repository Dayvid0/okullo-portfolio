"use client";

import React, { useState } from "react";
import {
  Mail,
  Phone,
  Copy,
  Check,
  Send,
  Link2,
  ExternalLink,
  MapPin,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Info,
} from "lucide-react";
import { PROFILE } from "@/content/profile";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; note: string }
  | { status: "pending-config"; note: string }
  | { status: "error"; note: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function UplinkSection() {
  const { identity, socials } = PROFILE;
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: "idle",
  });

  const isEndpointPlaceholder =
    !identity.formspreeEndpoint ||
    identity.formspreeEndpoint.includes("YOUR_FORMSPREE_ID");

  const copyValue = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const buildMailtoHref = () => {
    const finalSubject =
      subject.trim() ||
      `Portfolio Inquiry from ${senderName.trim() || "Visitor"}`;
    const bodyLines = [
      senderName.trim() ? `From: ${senderName.trim()}` : null,
      senderEmail.trim() ? `Reply-To: ${senderEmail.trim()}` : null,
      "",
      message.trim(),
    ]
      .filter((line) => line !== null)
      .join(String.fromCharCode(10));

    const params = new URLSearchParams({
      subject: finalSubject,
      body: bodyLines,
    });
    return `mailto:${identity.email}?${params.toString()}`;
  };

  const handleCopyPayload = async () => {
    const payload = [
      `To: ${identity.name} <${identity.email}>`,
      `From: ${senderName.trim() || "[Your Name]"}${senderEmail.trim() ? ` <${senderEmail.trim()}>` : ""}`,
      `Subject: ${subject.trim() || "Engineering Inquiry"}`,
      "",
      message.trim() || "[Message body]",
    ].join(String.fromCharCode(10));
    await copyValue("payload", payload);
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!senderName.trim()) {
      next.name = "Please enter your name.";
    }
    if (!senderEmail.trim()) {
      next.email = "Please enter your email address.";
    } else if (!EMAIL_PATTERN.test(senderEmail.trim())) {
      next.email = "Please enter a valid email address (e.g. you@example.com).";
    }
    if (!message.trim()) {
      next.message = "Please enter a message.";
    } else if (message.trim().length < 10) {
      next.message = "Please write at least 10 characters so I have context.";
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Silently ignore bot submissions that fill the hidden honeypot field
    if (honeypot.trim().length > 0) {
      setSubmitState({
        status: "success",
        note: "Message received. Thank you for reaching out.",
      });
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setSubmitState({ status: "idle" });
      return;
    }

    if (isEndpointPlaceholder) {
      setSubmitState({
        status: "pending-config",
        note: "Direct form delivery is pending Formspree endpoint configuration. Copy your message below or send it directly via email so nothing is lost.",
      });
      return;
    }

    setSubmitState({ status: "submitting" });
    try {
      const formData = new FormData();
      formData.append("name", senderName.trim());
      formData.append("email", senderEmail.trim());
      formData.append(
        "subject",
        subject.trim() || `Portfolio Inquiry from ${senderName.trim()}`,
      );
      formData.append("message", message.trim());
      formData.append("_gotcha", honeypot);

      const response = await fetch(identity.formspreeEndpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });

      if (response.ok) {
        setSubmitState({
          status: "success",
          note: `Message sent to ${identity.name}. Thank you — I'll respond shortly.`,
        });
        setSenderName("");
        setSenderEmail("");
        setSubject("");
        setMessage("");
        setErrors({});
      } else {
        const data = (await response.json().catch(() => null)) as {
          errors?: Array<{ message?: string }>;
        } | null;
        const serverError = data?.errors
          ?.map((item) => item.message)
          .filter(Boolean)
          .join(" ");
        setSubmitState({
          status: "error",
          note:
            serverError ||
            "Could not deliver your message right now. You can copy your message or email me directly below.",
        });
      }
    } catch {
      setSubmitState({
        status: "error",
        note: "Network error while sending your message. Please copy your message or email me directly below.",
      });
    }
  };

  return (
    <section id="uplink" className="relative px-4 pb-20 pt-24 sm:px-6">
      <div className="mx-auto max-w-[1160px]">
        <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs tracking-widest text-[#00E5FF]">
              05 // ESTABLISH.UPLINK
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Contact &amp; Links
            </h2>
          </div>
          <p className="inline-flex items-center gap-1.5 font-mono text-xs text-[#CBD5E1]">
            <MapPin className="h-3.5 w-3.5 text-[#D8B4FE]" />
            <span>{identity.location.toUpperCase()}</span>
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Direct Verified Channels + Social Profiles */}
          <div className="space-y-5 lg:col-span-5">
            {/* Email Card */}
            <div className="rounded-2xl border border-[rgba(56,189,248,0.24)] bg-[rgba(10,15,32,0.78)] p-6 backdrop-blur-xl sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 font-mono text-xs text-[#00E5FF]">
                  <Mail className="h-4 w-4" />
                  PRIMARY_EMAIL
                </span>
                <button
                  type="button"
                  onClick={() => copyValue("email", identity.email)}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 rounded border border-[rgba(0,229,255,0.3)] bg-[rgba(0,229,255,0.1)] px-2.5 py-1 font-mono text-xs text-[#00E5FF] transition-colors hover:bg-[rgba(0,229,255,0.2)]"
                >
                  {copiedField === "email" ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>COPY EMAIL</span>
                    </>
                  )}
                </button>
              </div>
              <a
                href={`mailto:${identity.email}`}
                className="mt-3 block break-all font-mono text-[15px] text-[#F8FAFC] transition-colors hover:text-[#00E5FF] sm:text-base"
              >
                {identity.email}
              </a>
              <p className="mt-3 inline-flex items-center gap-2 font-sans text-sm text-[#A8B8CE]">
                <Phone className="h-3.5 w-3.5 text-[#D8B4FE]" />
                <span>{identity.phoneNote}</span>
              </p>
            </div>

            {/* Verified Social Links */}
            <div className="rounded-2xl border border-[rgba(56,189,248,0.24)] bg-[rgba(10,15,32,0.78)] p-6 backdrop-blur-xl sm:p-7">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs text-[#CBD5E1]">
                <Link2 className="h-4 w-4 text-[#60A5FA]" />
                <span>EXTERNAL_NODES</span>
              </div>
              <div className="space-y-2.5">
                {socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl border border-[rgba(56,189,248,0.22)] bg-[rgba(4,6,14,0.72)] px-4 py-3 font-mono text-xs text-[#F8FAFC] transition-colors hover:border-[#C084FC] hover:text-[#00E5FF]"
                  >
                    <span>{social.label}</span>
                    <span className="inline-flex items-center gap-1.5 text-[#CBD5E1]">
                      <span>{social.handle}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Accessible Formspree Contact Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-[rgba(56,189,248,0.24)] bg-[rgba(10,15,32,0.78)] p-6 backdrop-blur-xl sm:p-7 lg:col-span-7"
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(56,189,248,0.16)] pb-3 font-mono text-xs">
              <span className="text-[#00E5FF]">SEND A MESSAGE</span>
              <span className="text-[#A8B8CE]">TRANSMISSION_COMPOSER</span>
            </div>

            {/* Honeypot spam trap (visually hidden from humans & screen readers) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
            >
              <label htmlFor="contact-gotcha">Leave this field empty</label>
              <input
                id="contact-gotcha"
                type="text"
                name="_gotcha"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="flex items-baseline justify-between gap-2"
                >
                  <span className="font-sans text-sm font-medium text-[#F8FAFC]">
                    Name <span className="text-[#00E5FF]">*</span>
                  </span>
                  <span className="font-mono text-xs tracking-wider text-[#A8B8CE]">
                    SENDER.ID
                  </span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  value={senderName}
                  onChange={(e) => {
                    setSenderName(e.target.value);
                    if (errors.name) {
                      setErrors((prev) => ({ ...prev, name: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={
                    errors.name ? "contact-name-error" : undefined
                  }
                  placeholder="Your name or organization"
                  className={`mt-1.5 w-full rounded-lg border bg-[rgba(4,6,14,0.85)] px-3.5 py-2.5 font-sans text-[15px] text-[#F8FAFC] placeholder-[#A8B8CE] focus:border-[#00E5FF] focus:outline-none ${
                    errors.name
                      ? "border-[#F87171]"
                      : "border-[rgba(56,189,248,0.24)]"
                  }`}
                />
                {errors.name && (
                  <p
                    id="contact-name-error"
                    role="alert"
                    className="mt-1.5 font-sans text-xs text-[#FCA5A5]"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="flex items-baseline justify-between gap-2"
                >
                  <span className="font-sans text-sm font-medium text-[#F8FAFC]">
                    Email <span className="text-[#00E5FF]">*</span>
                  </span>
                  <span className="font-mono text-xs tracking-wider text-[#A8B8CE]">
                    RETURN.ADDR
                  </span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  value={senderEmail}
                  onChange={(e) => {
                    setSenderEmail(e.target.value);
                    if (errors.email) {
                      setErrors((prev) => ({ ...prev, email: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? "contact-email-error" : undefined
                  }
                  placeholder="you@example.com"
                  className={`mt-1.5 w-full rounded-lg border bg-[rgba(4,6,14,0.85)] px-3.5 py-2.5 font-sans text-[15px] text-[#F8FAFC] placeholder-[#A8B8CE] focus:border-[#00E5FF] focus:outline-none ${
                    errors.email
                      ? "border-[#F87171]"
                      : "border-[rgba(56,189,248,0.24)]"
                  }`}
                />
                {errors.email && (
                  <p
                    id="contact-email-error"
                    role="alert"
                    className="mt-1.5 font-sans text-xs text-[#FCA5A5]"
                  >
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-subject"
                className="flex items-baseline justify-between gap-2"
              >
                <span className="font-sans text-sm font-medium text-[#F8FAFC]">
                  Subject
                </span>
                <span className="font-mono text-xs tracking-wider text-[#A8B8CE]">
                  PACKET.SUBJECT
                </span>
              </label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Role, collaboration, or project inquiry"
                className="mt-1.5 w-full rounded-lg border border-[rgba(56,189,248,0.24)] bg-[rgba(4,6,14,0.85)] px-3.5 py-2.5 font-sans text-[15px] text-[#F8FAFC] placeholder-[#A8B8CE] focus:border-[#00E5FF] focus:outline-none"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="flex items-baseline justify-between gap-2"
              >
                <span className="font-sans text-sm font-medium text-[#F8FAFC]">
                  Message <span className="text-[#00E5FF]">*</span>
                </span>
                <span className="font-mono text-xs tracking-wider text-[#A8B8CE]">
                  PAYLOAD
                </span>
              </label>
              <textarea
                id="contact-message"
                rows={5}
                name="message"
                required
                minLength={10}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) {
                    setErrors((prev) => ({ ...prev, message: undefined }));
                  }
                }}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message ? "contact-message-error" : undefined
                }
                placeholder={`Write your message to ${identity.name}...`}
                className={`mt-1.5 w-full resize-y rounded-lg border bg-[rgba(4,6,14,0.85)] px-3.5 py-2.5 font-sans text-[15px] leading-[1.6] text-[#F8FAFC] placeholder-[#A8B8CE] focus:border-[#00E5FF] focus:outline-none ${
                  errors.message
                    ? "border-[#F87171]"
                    : "border-[rgba(56,189,248,0.24)]"
                }`}
              />
              {errors.message && (
                <p
                  id="contact-message-error"
                  role="alert"
                  className="mt-1.5 font-sans text-xs text-[#FCA5A5]"
                >
                  {errors.message}
                </p>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={submitState.status === "submitting"}
                className="inline-flex items-center gap-2 rounded-lg border border-[#3B82F6] bg-gradient-to-r from-[rgba(37,99,235,0.34)] to-[rgba(168,85,247,0.3)] px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-[#F8FAFC] transition-all hover:border-[#00E5FF] hover:shadow-[0_0_24px_rgba(0,229,255,0.25)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitState.status === "submitting" ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-[#00E5FF]" />
                    <span>SENDING...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5 text-[#00E5FF]" />
                    <span>SEND MESSAGE</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleCopyPayload}
                className="inline-flex items-center gap-2 rounded-lg border border-[rgba(168,85,247,0.4)] bg-[rgba(168,85,247,0.14)] px-4 py-2.5 font-mono text-xs tracking-wider text-[#F3E8FF] transition-colors hover:bg-[rgba(168,85,247,0.24)]"
              >
                {copiedField === "payload" ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>MESSAGE COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>COPY MESSAGE</span>
                  </>
                )}
              </button>
            </div>

            {submitState.status === "success" && (
              <div
                role="status"
                className="mt-4 flex items-start gap-2.5 rounded-xl border border-[rgba(52,211,153,0.4)] bg-[rgba(16,185,129,0.12)] px-4 py-3 font-sans text-sm text-[#A7F3D0]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#34D399]" />
                <span>{submitState.note}</span>
              </div>
            )}

            {submitState.status === "pending-config" && (
              <div
                role="status"
                className="mt-4 rounded-xl border border-[rgba(0,229,255,0.36)] bg-[rgba(0,229,255,0.08)] px-4 py-3.5 font-sans text-sm text-[#E0F2FE]"
              >
                <div className="flex items-start gap-2.5">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#00E5FF]" />
                  <div>
                    <p>{submitState.note}</p>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={handleCopyPayload}
                        className="inline-flex items-center gap-1.5 rounded-md border border-[rgba(0,229,255,0.38)] bg-[rgba(0,229,255,0.14)] px-3 py-1.5 font-mono text-xs text-[#00E5FF] transition-colors hover:bg-[rgba(0,229,255,0.22)]"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        <span>
                          {copiedField === "payload"
                            ? "COPIED"
                            : "COPY MESSAGE"}
                        </span>
                      </button>
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-1.5 rounded-md border border-[rgba(168,85,247,0.42)] bg-[rgba(168,85,247,0.16)] px-3 py-1.5 font-mono text-xs text-[#F3E8FF] transition-colors hover:bg-[rgba(168,85,247,0.26)]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>EMAIL {identity.email}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {submitState.status === "error" && (
              <div
                role="alert"
                className="mt-4 rounded-xl border border-[rgba(248,113,113,0.45)] bg-[rgba(239,68,68,0.12)] px-4 py-3.5 font-sans text-sm text-[#FECACA]"
              >
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#F87171]" />
                  <div>
                    <p>{submitState.note}</p>
                    <a
                      href={buildMailtoHref()}
                      className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-[#F8FAFC] underline underline-offset-4 hover:text-[#00E5FF]"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Open email to {identity.email}</span>
                    </a>
                  </div>
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Clean Footer Bar */}
        <footer className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-[rgba(56,189,248,0.18)] pt-6 font-mono text-xs text-[#CBD5E1] sm:flex-row">
          <span>
            [ {identity.name.toUpperCase()} ] · {identity.location.toUpperCase()}
          </span>
          <div className="flex flex-wrap items-center gap-5">
            {socials.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="text-[#CBD5E1] transition-colors hover:text-[#00E5FF]"
              >
                {social.label}
              </a>
            ))}
          </div>
        </footer>
      </div>
    </section>
  );
}
