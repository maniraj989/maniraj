"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight, Download, Mail } from "lucide-react";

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

const exploreLinks = [
  { name: "Home", href: "/#hero" },
  { name: "Projects", href: "/#work" },
  { name: "About", href: "/#about" },
  { name: "Experience", href: "/#experience" },
  { name: "Technical Skills", href: "/#skills" },
];

export default function Footer() {
  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer className="py-10 sm:py-12 md:py-14 bg-theme-alt text-theme-text border-t border-theme-border">
      <div className="max-w-editorial mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        {/* Three-Column Desktop Footer */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 pb-8 md:pb-10 border-b border-theme-border">
          {/* Column 1: Personal Identity */}
          <div className="md:col-span-6 space-y-4">
            <Link
              href="/#hero"
              className="group inline-flex items-center gap-3 focus:outline-none"
            >
              <span
                className="w-9 h-9 rounded-md bg-theme-surface border border-theme-border group-hover:border-[var(--accent-color)]/60 flex items-center justify-center font-editorial-serif text-base tracking-tight text-theme-text transition-colors duration-200"
                aria-hidden="true"
              >
                MS
              </span>
              <span className="font-editorial-serif text-2xl font-normal tracking-tight text-theme-text group-hover:text-[var(--accent-color)] transition-colors duration-200">
                Maniraj Sharma
              </span>
            </Link>

            <p className="text-sm text-theme-secondary max-w-sm leading-relaxed">
              Full-Stack Developer &amp; Software Engineering Student
            </p>

            <div className="inline-flex items-center gap-2 text-xs font-mono text-theme-secondary">
              <span className="w-2 h-2 rounded-sm bg-emerald-500 shrink-0" aria-hidden="true" />
              <span>Available for engineering opportunities</span>
            </div>

            <div className="pt-1 flex items-center gap-2.5 text-theme-secondary">
              <a
                href="https://github.com/maniraj989"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-theme-surface border border-theme-border hover:border-[var(--accent-color)]/60 hover:text-[var(--accent-color)] transition-colors duration-200"
                aria-label="GitHub Profile"
              >
                <GitHubIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/maniraj-sharmma-221b69355/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-theme-surface border border-theme-border hover:border-[var(--accent-color)]/60 hover:text-[var(--accent-color)] transition-colors duration-200"
                aria-label="LinkedIn Profile"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>
              <a
                href="mailto:manirajsharma193@gmail.com"
                className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-theme-surface border border-theme-border hover:border-[var(--accent-color)]/60 hover:text-[var(--accent-color)] transition-colors duration-200"
                aria-label="Email Maniraj Sharma"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2 & 3: 2-Column Grid on Mobile, Separate Columns on Desktop */}
          <div className="grid grid-cols-2 gap-6 md:contents">
            {/* Column 2: Explore */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-mono font-semibold tracking-wider uppercase text-theme-muted mb-3">
                Explore
              </h3>
              <ul className="space-y-1.5 text-sm">
                {exploreLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="link-underline inline-flex items-center min-h-[34px] text-theme-secondary hover:text-[var(--accent-color)] transition-colors duration-150"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Connect */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-mono font-semibold tracking-wider uppercase text-theme-muted mb-3">
                Connect
              </h3>
              <ul className="space-y-1.5 text-sm">
                <li>
                  <a
                    href="https://github.com/maniraj989"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group link-underline inline-flex items-center gap-1.5 min-h-[34px] text-theme-secondary hover:text-[var(--accent-color)] transition-colors duration-150"
                  >
                    <span>GitHub profile</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/maniraj-sharmma-221b69355/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group link-underline inline-flex items-center gap-1.5 min-h-[34px] text-theme-secondary hover:text-[var(--accent-color)] transition-colors duration-150"
                  >
                    <span>LinkedIn profile</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </li>
                <li>
                  <a
                    href="/#contact"
                    className="link-underline inline-flex items-center min-h-[34px] text-theme-secondary hover:text-[var(--accent-color)] transition-colors duration-150"
                  >
                    Contact
                  </a>
                </li>
                <li className="pt-1.5">
                  <a
                    href="/resume/Maniraj-Sharma-Resume.pdf"
                    download="Maniraj-Sharma-Resume.pdf"
                    className="inline-flex items-center gap-2 px-3.5 min-h-[40px] rounded-md bg-theme-surface border border-theme-border hover:border-[var(--accent-color)]/60 hover:text-[var(--accent-color)] text-xs font-medium text-theme-text transition-colors duration-200"
                  >
                    <span>Download Resume</span>
                    <Download className="w-3.5 h-3.5 text-[var(--accent-color)]" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Footer Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-theme-muted">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono">
            <span>© 2026 Maniraj Sharma. All rights reserved.</span>
            <span className="hidden sm:inline text-theme-borderStrong">·</span>
            <span>Built with Next.js &amp; TypeScript.</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3 min-h-[40px] rounded-md bg-theme-surface border border-theme-border hover:border-[var(--accent-color)]/60 hover:text-theme-text hover:-translate-y-0.5 text-xs font-mono text-theme-secondary transition-all duration-200"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
