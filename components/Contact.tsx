"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, CheckCircle2, Copy, Mail } from "lucide-react";

const EMAIL_ADDRESS = "manirajsharma193@gmail.com";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  );
}

const INQUIRY_OPTIONS = [
  "General inquiry",
  "Internship opportunity",
  "Job opportunity",
  "Freelance project",
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "General inquiry",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API fallback ignored if unavailable
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    const trimmedMessage = formData.message.trim();
    const composedMessage =
      formData.subject && formData.subject !== "General inquiry"
        ? `[${formData.subject}]\n\n${trimmedMessage}`
        : trimmedMessage;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: composedMessage,
        }),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.success) {
        throw new Error(
          result?.error || `Failed to send message. Please email ${EMAIL_ADDRESS} directly.`
        );
      }

      setIsSent(true);
      setFormData({
        name: "",
        email: "",
        subject: "General inquiry",
        message: "",
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : `Failed to send message. Please email ${EMAIL_ADDRESS} directly.`;
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="cv-auto py-12 sm:py-16 md:py-20 bg-theme-bg">
      <div className="max-w-editorial mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.22fr] gap-8 sm:gap-10 lg:gap-14 items-center">
          {/* Left Column (~45%): Editorial Contact Details */}
          <div className="min-w-0">
            <p className="text-xs font-mono font-medium tracking-[0.18em] uppercase text-[var(--accent-color)] mb-2">
              Contact
            </p>
            <h2 className="font-editorial-serif text-[clamp(2.4rem,4.5vw,3.6rem)] font-normal tracking-tight text-theme-text leading-[1.04]">
              Let&apos;s build something together.
            </h2>

            <p className="mt-4 text-base text-theme-secondary leading-relaxed max-w-md">
              I&apos;m open to software engineering internships, development opportunities, and freelance projects.
            </p>

            <div className="mt-4 inline-flex items-center gap-2 text-xs font-mono text-theme-secondary">
              <span className="w-2 h-2 rounded-sm bg-emerald-500 shrink-0" aria-hidden="true" />
              <span>Available for engineering opportunities</span>
            </div>

            {/* Clean Editorial Contact List */}
            <div className="mt-8 border-t border-b border-theme-border divide-y divide-theme-border">
              {/* Direct Email + Copy Button */}
              <div className="py-3.5 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="group inline-flex items-center gap-3 min-w-0 text-sm font-medium text-theme-text hover:text-[var(--accent-color)] transition-colors duration-150"
                >
                  <Mail
                    className="w-4 h-4 text-theme-muted group-hover:text-[var(--accent-color)] transition-colors duration-150 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="truncate">{EMAIL_ADDRESS}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-[6px] border border-theme-border bg-theme-surface hover:border-theme-borderStrong text-xs font-mono text-theme-secondary hover:text-theme-text transition-colors duration-150 shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                      <span className="text-emerald-500">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* GitHub */}
              <a
                href="https://github.com/maniraj989"
                target="_blank"
                rel="noopener noreferrer"
                className="group py-3.5 flex items-center justify-between gap-3 text-sm text-theme-text hover:text-[var(--accent-color)] transition-colors duration-150"
              >
                <span className="inline-flex items-center gap-3 min-w-0">
                  <GitHubIcon className="w-4 h-4 text-theme-muted group-hover:text-[var(--accent-color)] transition-colors duration-150 shrink-0" />
                  <span className="font-medium">GitHub</span>
                  <span className="text-xs font-mono text-theme-muted truncate">
                    github.com/maniraj989
                  </span>
                </span>
                <ArrowUpRight
                  className="w-4 h-4 text-theme-muted group-hover:text-[var(--accent-color)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                  aria-hidden="true"
                />
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/maniraj-sharmma-221b69355/"
                target="_blank"
                rel="noopener noreferrer"
                className="group py-3.5 flex items-center justify-between gap-3 text-sm text-theme-text hover:text-[var(--accent-color)] transition-colors duration-150"
              >
                <span className="inline-flex items-center gap-3 min-w-0">
                  <LinkedInIcon className="w-4 h-4 text-theme-muted group-hover:text-[var(--accent-color)] transition-colors duration-150 shrink-0" />
                  <span className="font-medium">LinkedIn</span>
                  <span className="text-xs font-mono text-theme-muted truncate">
                    linkedin.com/in/maniraj-sharmma
                  </span>
                </span>
                <ArrowUpRight
                  className="w-4 h-4 text-theme-muted group-hover:text-[var(--accent-color)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right Column (~55%): Single Refined Form Container */}
          <div className="min-w-0 p-5 sm:p-7 rounded-[10px] bg-theme-surface border border-theme-border shadow-sm">
            <h3 className="text-lg font-semibold text-theme-text tracking-tight mb-5">
              Send a message
            </h3>

            {isSent ? (
              <div
                role="status"
                aria-live="polite"
                className="p-5 rounded-[8px] bg-emerald-500/10 border border-emerald-500/30 flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm text-theme-text">Message sent</p>
                  <p className="text-sm text-theme-secondary mt-1">
                    Thank you for reaching out. I will reply to your email shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsSent(false)}
                    className="mt-3 text-xs font-medium text-[var(--accent-color)] hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-theme-secondary mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-3.5 h-[48px] rounded-[8px] border border-theme-border hover:border-theme-borderStrong bg-theme-bg text-base sm:text-[15px] text-theme-text placeholder:text-theme-muted focus:outline-none focus:border-[var(--accent-color)] focus:ring-2 focus:ring-[var(--accent-color)]/20 transition-colors duration-150"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-theme-secondary mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-3.5 h-[48px] rounded-[8px] border border-theme-border hover:border-theme-borderStrong bg-theme-bg text-base sm:text-[15px] text-theme-text placeholder:text-theme-muted focus:outline-none focus:border-[var(--accent-color)] focus:ring-2 focus:ring-[var(--accent-color)]/20 transition-colors duration-150"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-theme-secondary mb-1.5"
                  >
                    Inquiry type <span className="text-theme-muted font-normal">(optional)</span>
                  </label>
                  <select
                    id="contact-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3.5 h-[48px] rounded-[8px] border border-theme-border hover:border-theme-borderStrong bg-theme-bg text-base sm:text-[15px] text-theme-text focus:outline-none focus:border-[var(--accent-color)] focus:ring-2 focus:ring-[var(--accent-color)]/20 transition-colors duration-150"
                  >
                    {INQUIRY_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-theme-secondary mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about the role, project, or question..."
                    className="w-full px-3.5 py-3 rounded-[8px] border border-theme-border hover:border-theme-borderStrong bg-theme-bg text-base sm:text-[15px] text-theme-text leading-relaxed placeholder:text-theme-muted focus:outline-none focus:border-[var(--accent-color)] focus:ring-2 focus:ring-[var(--accent-color)]/20 resize-y transition-colors duration-150"
                  />
                </div>

                {errorMessage && (
                  <div
                    role="alert"
                    aria-live="polite"
                    className="p-3 rounded-[8px] bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs"
                  >
                    {errorMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group w-full inline-flex items-center justify-center gap-2 px-5 h-[48px] rounded-[8px] text-sm font-semibold bg-[var(--accent-color)] hover:bg-[var(--accent-hover)] text-[#0C0D10] shadow-xs transition-all duration-150 active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span>{isSubmitting ? "Sending..." : "Send message"}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
