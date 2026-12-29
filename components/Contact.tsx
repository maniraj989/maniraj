"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";
import SectionReveal from "./SectionReveal";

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

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.success) {
        throw new Error(
          result?.error || "Failed to send message. Please email manirajsharma193@gmail.com directly."
        );
      }

      setIsSent(true);
      setFormData({ name: "", email: "", message: "" });
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : "Failed to send message. Please email manirajsharma193@gmail.com directly.";
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-theme-bg">
      <SectionReveal className="max-w-editorial mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Heading & Contrasting Form Card */}
          <div className="lg:col-span-7">
            <p className="text-xs font-mono font-medium tracking-[0.18em] uppercase text-[var(--accent-color)] mb-2">
              Contact
            </p>
            <h2 className="font-editorial-serif text-[clamp(2.5rem,4.5vw,3.75rem)] font-normal tracking-tight text-theme-text leading-[1.05]">
              Let&apos;s work together.
            </h2>
            <p className="mt-4 text-base sm:text-[17px] text-theme-secondary leading-relaxed max-w-xl mb-8">
              I&apos;m open to software engineering internships, development opportunities, and freelance projects.
            </p>

            <div className="p-6 sm:p-8 rounded-xl bg-theme-surface border border-theme-border shadow-sm max-w-xl">
              {isSent ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-start gap-3"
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
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-mono uppercase tracking-wider text-theme-secondary mb-2">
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
                        className="w-full px-4 min-h-[48px] rounded-md border border-theme-border bg-theme-elevated text-[15px] text-theme-text placeholder:text-theme-muted focus:outline-none focus:border-[var(--accent-color)] focus:ring-2 focus:ring-[var(--accent-color)]/20 transition-all duration-150"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-mono uppercase tracking-wider text-theme-secondary mb-2">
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
                        className="w-full px-4 min-h-[48px] rounded-md border border-theme-border bg-theme-elevated text-[15px] text-theme-text placeholder:text-theme-muted focus:outline-none focus:border-[var(--accent-color)] focus:ring-2 focus:ring-[var(--accent-color)]/20 transition-all duration-150"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-mono uppercase tracking-wider text-theme-secondary mb-2">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about the role, project, or question..."
                      className="w-full px-4 py-3 rounded-md border border-theme-border bg-theme-elevated text-[15px] text-theme-text placeholder:text-theme-muted focus:outline-none focus:border-[var(--accent-color)] focus:ring-2 focus:ring-[var(--accent-color)]/20 resize-y transition-all duration-150"
                    />
                  </div>

                  {errorMessage && (
                    <div
                      role="alert"
                      aria-live="polite"
                      className="p-3.5 rounded-md bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs"
                    >
                      {errorMessage}
                    </div>
                  )}

                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 px-6 min-h-[48px] rounded-md text-sm font-semibold bg-[var(--accent-color)] hover:bg-[var(--accent-hover)] text-white shadow-sm hover:shadow transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <span>{isSubmitting ? "Sending..." : "Send message"}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Direct Channels */}
          <div className="lg:col-span-5 lg:pt-20 space-y-6">
            <div className="p-6 rounded-xl bg-theme-surface border border-theme-border shadow-xs">
              <h3 className="text-xs font-mono font-semibold tracking-wider uppercase text-theme-muted mb-3">
                Direct Email
              </h3>
              <a
                href="mailto:manirajsharma193@gmail.com"
                className="link-underline inline-flex items-center gap-2.5 text-base font-medium text-theme-text hover:text-[var(--accent-color)] transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[var(--accent-color)] shrink-0" />
                <span>manirajsharma193@gmail.com</span>
              </a>
            </div>

            <div className="p-6 rounded-xl bg-theme-surface border border-theme-border shadow-xs">
              <h3 className="text-xs font-mono font-semibold tracking-wider uppercase text-theme-muted mb-4">
                Profiles
              </h3>
              <div className="flex flex-col space-y-2">
                <a
                  href="https://github.com/maniraj989"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 min-h-[40px] text-sm font-medium text-theme-secondary hover:text-[var(--accent-color)] transition-colors"
                >
                  <GitHubIcon className="w-4 h-4 shrink-0" />
                  <span>github.com/maniraj989</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/maniraj-sharmma-221b69355/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 min-h-[40px] text-sm font-medium text-theme-secondary hover:text-[var(--accent-color)] transition-colors"
                >
                  <LinkedInIcon className="w-4 h-4 shrink-0" />
                  <span>linkedin.com/in/maniraj-sharmma</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
