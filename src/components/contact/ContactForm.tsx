"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Mail, Send, AlertCircle } from "lucide-react";
import { PROFILE } from "@/content/profile";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<
    "idle" | "submitting" | "sent" | "fallback" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");
  const [mailtoUrl, setMailtoUrl] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");
    setMailtoUrl(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, website }),
      });

      const data = await res.json();

      if (res.ok && data.delivered) {
        setStatus("sent");
        setFeedback(data.message || "Message sent successfully.");
        setName("");
        setEmail("");
        setMessage("");
        return;
      }

      if (data.deliveryUnconfigured && data.mailtoUrl) {
        setStatus("fallback");
        setFeedback(data.error);
        setMailtoUrl(data.mailtoUrl);
        return;
      }

      setStatus("error");
      setFeedback(
        data.error || "Something went wrong. Please email Shivam directly."
      );
    } catch {
      setStatus("error");
      setFeedback(
        "Unable to reach the contact endpoint. Please use the direct email link below."
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {/* Hidden anti-spam honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div>
        <label
          htmlFor="contact-name"
          className="block font-mono-exp text-[10px] tracking-[0.2em] text-glacier-slate uppercase"
        >
          Your Name
        </label>
        <input
          id="contact-name"
          type="text"
          required
          minLength={2}
          maxLength={120}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
          className="mt-1.5 w-full rounded-sm border border-midnight-alpine/20 bg-white px-4 py-3 font-sans text-sm text-midnight-alpine placeholder:text-glacier-slate/60 focus:border-summit-orange focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="block font-mono-exp text-[10px] tracking-[0.2em] text-glacier-slate uppercase"
        >
          Email Address
        </label>
        <input
          id="contact-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          className="mt-1.5 w-full rounded-sm border border-midnight-alpine/20 bg-white px-4 py-3 font-sans text-sm text-midnight-alpine placeholder:text-glacier-slate/60 focus:border-summit-orange focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block font-mono-exp text-[10px] tracking-[0.2em] text-glacier-slate uppercase"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          minLength={10}
          maxLength={3000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about the role, problem, or idea you'd like to discuss..."
          className="mt-1.5 w-full rounded-sm border border-midnight-alpine/20 bg-white px-4 py-3 font-sans text-sm text-midnight-alpine placeholder:text-glacier-slate/60 focus:border-summit-orange focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center gap-2 rounded-sm bg-midnight-alpine px-6 py-3 font-display text-xs font-bold tracking-[0.16em] text-snow-white uppercase transition-colors hover:bg-summit-orange disabled:opacity-60"
      >
        <Send className="h-3.5 w-3.5" />
        {status === "submitting" ? "Validating..." : "Send Note"}
      </button>

      {status === "sent" && (
        <div className="flex items-start gap-2.5 rounded-sm border border-emerald-700/25 bg-emerald-50 p-4 text-sm text-emerald-950">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
          <p>{feedback}</p>
        </div>
      )}

      {status === "fallback" && (
        <div className="space-y-3 rounded-sm border border-summit-orange/35 bg-alpine-ivory/60 p-4 text-sm text-midnight-alpine">
          <div className="flex items-start gap-2.5">
            <Mail className="mt-0.5 h-4 w-4 shrink-0 text-summit-orange" />
            <p>{feedback}</p>
          </div>
          {mailtoUrl && (
            <a
              href={mailtoUrl}
              className="inline-flex items-center gap-1.5 rounded-sm bg-summit-orange px-4 py-2 font-display text-[11px] font-bold tracking-[0.14em] text-snow-white uppercase hover:bg-midnight-alpine"
            >
              Open Pre-Filled Email to {PROFILE.email}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      )}

      {status === "error" && (
        <div className="flex items-start gap-2.5 rounded-sm border border-red-800/25 bg-red-50 p-4 text-sm text-red-950">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
          <p>{feedback}</p>
        </div>
      )}
    </form>
  );
}
