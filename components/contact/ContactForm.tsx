"use client";

import { useState, type FormEvent } from "react";
import { Mail, Copy, Check, AlertCircle, Send } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/wisdom-data";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("General Inquiry");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedPreview, setValidatedPreview] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!subject.trim()) {
      next.subject = "Please choose a subject.";
    }
    if (message.trim().length < 15) {
      next.message = "Please write a message of at least 15 characters.";
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setValidatedPreview(true);
    } else {
      setValidatedPreview(false);
    }
  };

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `[Wisdomly] ${subject} — ${name.trim()}`
  )}&body=${encodeURIComponent(
    `From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`
  )}`;

  const handleCopyDraft = async () => {
    const draft = `To: ${CONTACT_EMAIL}\nSubject: [Wisdomly] ${subject}\nFrom: ${name.trim()} (${email.trim()})\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-ivory-50 border border-ivory-300 rounded-lg p-7 md:p-10">
      <div className="mb-8">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-600 font-semibold block mb-2">
          Compose Message
        </span>
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-espresso-950">
          Write to the Wisdomly team
        </h2>
        <p className="text-sm text-espresso-600 mt-2 leading-relaxed">
          This frontend form validates your message locally and prepares an
          email draft for{" "}
          <strong className="text-espresso-950">{CONTACT_EMAIL}</strong> — no
          form data is stored on any server.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="contact-name"
              className="block font-mono text-[11px] uppercase tracking-[0.16em] text-espresso-700 mb-2"
            >
              Your Name
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Ada Lovelace"
              className="w-full px-4 py-3 bg-ivory-100 border border-ivory-400 rounded-md text-sm text-espresso-950 placeholder:text-espresso-400 focus:outline-none focus:border-ink-800"
            />
            {errors.name && (
              <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                <AlertCircle size={12} />
                <span>{errors.name}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block font-mono text-[11px] uppercase tracking-[0.16em] text-espresso-700 mb-2"
            >
              Email Address
            </label>
            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-3 bg-ivory-100 border border-ivory-400 rounded-md text-sm text-espresso-950 placeholder:text-espresso-400 focus:outline-none focus:border-ink-800"
            />
            {errors.email && (
              <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                <AlertCircle size={12} />
                <span>{errors.email}</span>
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block font-mono text-[11px] uppercase tracking-[0.16em] text-espresso-700 mb-2"
          >
            Topic
          </label>
          <select
            id="contact-subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full px-4 py-3 bg-ivory-100 border border-ivory-400 rounded-md text-sm text-espresso-950 focus:outline-none focus:border-ink-800"
          >
            <option value="General Inquiry">General Inquiry</option>
            <option value="App Support & Feedback">
              App Support &amp; Feedback
            </option>
            <option value="Editorial & Quotation Suggestion">
              Editorial &amp; Quotation Suggestion
            </option>
            <option value="Press & Partnership">Press &amp; Partnership</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block font-mono text-[11px] uppercase tracking-[0.16em] text-espresso-700 mb-2"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your question, feedback, or suggestion..."
            className="w-full px-4 py-3 bg-ivory-100 border border-ivory-400 rounded-md text-sm text-espresso-950 placeholder:text-espresso-400 focus:outline-none focus:border-ink-800"
          />
          {errors.message && (
            <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle size={12} />
              <span>{errors.message}</span>
            </p>
          )}
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] bg-ink-800 text-ivory-100 hover:bg-espresso-950 rounded-md transition-colors"
        >
          <Send size={14} className="text-brand-400" />
          <span>Validate &amp; Prepare Email</span>
        </button>
      </form>

      {validatedPreview && (
        <div className="mt-6 p-6 bg-ivory-200 border border-brand-500/50 rounded-md space-y-4">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-700 font-semibold block mb-1">
              Ready to Send (Frontend Preview)
            </span>
            <p className="text-sm text-espresso-800 leading-relaxed">
              Your message passed validation. Because Wisdomly’s website is
              frontend-only with no backend mail server, click below to open
              this pre-filled message in your email client or copy it to send to{" "}
              <strong>{CONTACT_EMAIL}</strong>.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] bg-ink-800 text-ivory-100 hover:bg-espresso-950 rounded-md transition-colors"
            >
              <Mail size={14} className="text-brand-400" />
              <span>Open in Email App</span>
            </a>

            <button
              type="button"
              onClick={handleCopyDraft}
              className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] bg-ivory-100 border border-ivory-400 text-espresso-950 hover:bg-ivory-300 rounded-md transition-colors"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? "Draft Copied" : "Copy Draft"}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
