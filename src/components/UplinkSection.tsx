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
} from "lucide-react";
import { PROFILE } from "@/content/profile";

export function UplinkSection() {
  const { identity, socials } = PROFILE;
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [senderName, setSenderName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [composedStatus, setComposedStatus] = useState<string | null>(null);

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
      `Portfolio Uplink from ${senderName.trim() || "Visitor"}`;
    const bodyLines = [
      senderName.trim() ? `From: ${senderName.trim()}` : null,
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

  const handleOpenMailClient = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = buildMailtoHref();
    setComposedStatus(
      "Opened default mail client with pre-filled transmission.",
    );
  };

  const handleCopyPayload = async () => {
    const payload = [
      `To: ${identity.name} <${identity.email}>`,
      `From: ${senderName.trim() || "[Your Name]"}`,
      `Subject: ${subject.trim() || "Engineering Inquiry"}`,
      "",
      message.trim() || "[Message body]",
    ].join(String.fromCharCode(10));
    await copyValue("payload", payload);
    setComposedStatus("Transmission payload copied to clipboard.");
  };

  return (
    <section id="uplink" className="relative px-4 pb-20 pt-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs tracking-widest text-[#00FFA3]">
              05 // UPLINK
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#E2F8FF] sm:text-4xl">
              Establish Uplink
            </h2>
          </div>
          <p className="inline-flex items-center gap-1.5 font-mono text-xs text-[#8FB4C2]">
            <MapPin className="h-3.5 w-3.5 text-[#00FFA3]" />
            <span>{identity.location.toUpperCase()}</span>
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Direct Verified Channels + Social Profiles */}
          <div className="space-y-5 lg:col-span-5">
            {/* Email Card */}
            <div className="rounded-2xl border border-[rgba(0,255,163,0.22)] bg-[rgba(7,13,18,0.78)] p-5 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-mono text-xs text-[#00FFA3]">
                  <Mail className="h-4 w-4" />
                  PRIMARY_EMAIL
                </span>
                <button
                  type="button"
                  onClick={() => copyValue("email", identity.email)}
                  className="inline-flex items-center gap-1.5 rounded border border-[rgba(0,255,163,0.25)] bg-[rgba(0,255,163,0.08)] px-2.5 py-1 font-mono text-[11px] text-[#00FFA3] transition-colors hover:bg-[rgba(0,255,163,0.18)]"
                >
                  {copiedField === "email" ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>COPY</span>
                    </>
                  )}
                </button>
              </div>
              <a
                href={`mailto:${identity.email}`}
                className="mt-3 block break-all font-mono text-sm text-[#E2F8FF] transition-colors hover:text-[#00FFA3] sm:text-base"
              >
                {identity.email}
              </a>
            </div>

            {/* Phone Card */}
            <div className="rounded-2xl border border-[rgba(0,255,163,0.22)] bg-[rgba(7,13,18,0.78)] p-5 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-mono text-xs text-[#00F0FF]">
                  <Phone className="h-4 w-4" />
                  DIRECT_VOICE
                </span>
                <button
                  type="button"
                  onClick={() => copyValue("phone", identity.phone)}
                  className="inline-flex items-center gap-1.5 rounded border border-[rgba(0,240,255,0.25)] bg-[rgba(0,240,255,0.08)] px-2.5 py-1 font-mono text-[11px] text-[#00F0FF] transition-colors hover:bg-[rgba(0,240,255,0.18)]"
                >
                  {copiedField === "phone" ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>COPY</span>
                    </>
                  )}
                </button>
              </div>
              <a
                href={`tel:${identity.phone.replace(/\s+/g, "")}`}
                className="mt-3 block font-mono text-sm text-[#E2F8FF] transition-colors hover:text-[#00F0FF] sm:text-base"
              >
                {identity.phone}
              </a>
            </div>

            {/* Verified Social Links */}
            <div className="rounded-2xl border border-[rgba(0,255,163,0.18)] bg-[rgba(7,13,18,0.78)] p-5 backdrop-blur-md">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs text-[#8FB4C2]">
                <Link2 className="h-4 w-4 text-[#00FFA3]" />
                <span>EXTERNAL_NODES</span>
              </div>
              <div className="space-y-2.5">
                {socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl border border-[rgba(0,255,163,0.18)] bg-[rgba(3,5,7,0.65)] px-3.5 py-2.5 font-mono text-xs text-[#E2F8FF] transition-colors hover:border-[#00FFA3] hover:text-[#00FFA3]"
                  >
                    <span>{social.label}</span>
                    <span className="inline-flex items-center gap-1.5 text-[#8FB4C2]">
                      <span>{social.handle}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Static-friendly Mailto / Copy Message Composer */}
          <form
            onSubmit={handleOpenMailClient}
            className="rounded-2xl border border-[rgba(0,255,163,0.22)] bg-[rgba(7,13,18,0.78)] p-6 backdrop-blur-md sm:p-7 lg:col-span-7"
          >
            <div className="mb-5 flex items-center justify-between border-b border-[rgba(0,255,163,0.14)] pb-3 font-mono text-xs">
              <span className="text-[#00FFA3]">TRANSMISSION_COMPOSER</span>
              <span className="text-[#8FB4C2]">DIRECT MAILTO DISPATCH</span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="font-mono text-[11px] tracking-wider text-[#8FB4C2]">
                  SENDER_ID
                </span>
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Your name or organization"
                  className="mt-1.5 w-full rounded-lg border border-[rgba(0,255,163,0.2)] bg-[rgba(3,5,7,0.8)] px-3.5 py-2.5 text-sm text-[#E2F8FF] placeholder-[#5B7A88] focus:border-[#00FFA3] focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="font-mono text-[11px] tracking-wider text-[#8FB4C2]">
                  SUBJECT
                </span>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Role, collaboration, or project inquiry"
                  className="mt-1.5 w-full rounded-lg border border-[rgba(0,255,163,0.2)] bg-[rgba(3,5,7,0.8)] px-3.5 py-2.5 text-sm text-[#E2F8FF] placeholder-[#5B7A88] focus:border-[#00FFA3] focus:outline-none"
                />
              </label>
            </div>

            <label className="mt-4 block">
              <span className="font-mono text-[11px] tracking-wider text-[#8FB4C2]">
                MESSAGE_PAYLOAD
              </span>
              <textarea
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={`Write your message to ${identity.name}...`}
                className="mt-1.5 w-full resize-y rounded-lg border border-[rgba(0,255,163,0.2)] bg-[rgba(3,5,7,0.8)] px-3.5 py-2.5 text-sm text-[#E2F8FF] placeholder-[#5B7A88] focus:border-[#00FFA3] focus:outline-none"
              />
            </label>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg border border-[#00FFA3] bg-[rgba(0,255,163,0.14)] px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-[#00FFA3] transition-all hover:bg-[#00FFA3] hover:text-[#030507]"
              >
                <Send className="h-3.5 w-3.5" />
                <span>DISPATCH VIA MAIL CLIENT</span>
              </button>

              <button
                type="button"
                onClick={handleCopyPayload}
                className="inline-flex items-center gap-2 rounded-lg border border-[rgba(0,240,255,0.3)] bg-[rgba(0,240,255,0.08)] px-4 py-2.5 font-mono text-xs tracking-wider text-[#00F0FF] transition-colors hover:bg-[rgba(0,240,255,0.18)]"
              >
                {copiedField === "payload" ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>PAYLOAD COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>COPY MESSAGE</span>
                  </>
                )}
              </button>
            </div>

            {composedStatus && (
              <p className="mt-4 font-mono text-xs text-[#00FFA3]">
                &gt; {composedStatus}
              </p>
            )}
          </form>
        </div>

        {/* Clean Footer Bar */}
        <footer className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-[rgba(0,255,163,0.14)] pt-6 font-mono text-xs text-[#6F8E9B] sm:flex-row">
          <span>
            {identity.name.toUpperCase()} · {identity.location.toUpperCase()}
          </span>
          <div className="flex flex-wrap items-center gap-5">
            {socials.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="text-[#8FB4C2] transition-colors hover:text-[#00FFA3]"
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
