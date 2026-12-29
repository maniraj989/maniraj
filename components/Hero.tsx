import { ArrowDown, Mail } from "lucide-react";
import CodeVisual from "./CodeVisual";
import HeroSpotlight from "./HeroSpotlight";
import MagneticWrapper from "./MagneticButton";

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

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-24 pb-12 sm:pt-28 sm:pb-16 md:pt-32 md:pb-24 border-b border-theme-border"
    >
      <HeroSpotlight />

      <div className="relative max-w-editorial mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1.22fr_1fr] gap-10 md:gap-12 lg:gap-14 xl:gap-16 items-center">
          {/* Left Column (~55%): Editorial Typography & Actions */}
          <div className="flex flex-col justify-center min-w-0">
            <div
              className="hero-anim-fade inline-flex items-center gap-2 mb-6"
              style={{ animationDelay: "0ms" }}
            >
              <span className="w-2 h-2 rounded-sm bg-emerald-500 shrink-0" aria-hidden="true" />
              <span className="text-[11px] font-mono tracking-[0.18em] uppercase text-theme-secondary">
                AVAILABLE FOR ENGINEERING OPPORTUNITIES
              </span>
            </div>

            <h1 className="font-editorial-serif text-[clamp(3.35rem,9vw,8.75rem)] font-normal tracking-tight text-theme-text leading-[0.92]">
              <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                <span
                  className="hero-mask-up block"
                  style={{ animationDelay: "0ms" }}
                >
                  Maniraj
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em] pr-[0.04em]">
                <span
                  className="hero-mask-up inline-block italic"
                  style={{ animationDelay: "90ms" }}
                >
                  Sharma
                  <span
                    className="hero-period-pop inline-block not-italic text-[var(--accent-color)]"
                    style={{ animationDelay: "240ms" }}
                  >
                    .
                  </span>
                </span>
              </span>
            </h1>

            <p
              className="hero-anim-up mt-7 mb-4 text-xs font-mono font-semibold tracking-[0.2em] text-theme-secondary uppercase"
              style={{ animationDelay: "120ms" }}
            >
              FULL-STACK DEVELOPER · BACKEND &amp; SOFTWARE ENGINEERING
            </p>

            <p
              className="hero-anim-up text-theme-secondary text-base sm:text-[17px] leading-relaxed max-w-lg mb-8"
              style={{ animationDelay: "160ms" }}
            >
              Building practical web applications, business systems, and backend services with clean architecture, responsive interfaces, and reliable engineering.
            </p>

            <div
              className="hero-anim-up flex flex-wrap items-center gap-3.5 sm:gap-4"
              style={{ animationDelay: "220ms" }}
            >
              <MagneticWrapper maxOffset={3.5}>
                <a
                  href="#work"
                  className="group inline-flex items-center gap-2 px-5 min-h-[44px] rounded-md text-xs sm:text-sm font-semibold bg-[var(--accent-color)] hover:bg-[var(--accent-hover)] text-[#0C0D10] shadow-xs hover:shadow-sm transition-all duration-200 active:scale-[0.98]"
                >
                  <span>View Projects</span>
                  <ArrowDown className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
                </a>
              </MagneticWrapper>

              <MagneticWrapper maxOffset={3.5}>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 min-h-[44px] rounded-md text-xs sm:text-sm font-medium bg-theme-surface hover:bg-theme-elevated text-theme-text border border-theme-border hover:border-theme-borderStrong shadow-xs transition-all duration-200 active:scale-[0.98]"
                >
                  <span>Get in Touch</span>
                </a>
              </MagneticWrapper>

              <div className="flex items-center gap-1.5 pl-1 sm:pl-2">
                <a
                  href="https://github.com/maniraj989"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-md text-theme-secondary hover:text-[var(--accent-color)] hover:-translate-y-0.5 transition-all duration-150"
                  aria-label="GitHub Profile"
                >
                  <GitHubIcon className="w-[18px] h-[18px]" />
                </a>
                <a
                  href="https://www.linkedin.com/in/maniraj-sharmma-221b69355/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-md text-theme-secondary hover:text-[var(--accent-color)] hover:-translate-y-0.5 transition-all duration-150"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedInIcon className="w-[18px] h-[18px]" />
                </a>
                <a
                  href="mailto:manirajsharma193@gmail.com"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-md text-theme-secondary hover:text-[var(--accent-color)] hover:-translate-y-0.5 transition-all duration-150"
                  aria-label="Email Maniraj Sharma"
                >
                  <Mail className="w-[18px] h-[18px]" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column (~45%): Interactive 3D Developer Code Editor */}
          <div
            className="hero-anim-right w-full min-w-0"
            style={{ animationDelay: "200ms" }}
          >
            <CodeVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
