"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Download, Menu, X } from "lucide-react";
import ThemeSwitcher from "./ThemeSwitcher";
import MagneticWrapper from "./MagneticButton";

const navLinks = [
  { name: "Work", href: "/#work" },
  { name: "About", href: "/#about" },
  { name: "Experience", href: "/#experience" },
  { name: "Skills", href: "/#skills" },
  { name: "Contact", href: "/#contact" },
];

const sectionIds = ["hero", "work", "about", "experience", "skills", "contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  return (
    <header
      className={`hero-nav-down fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,box-shadow] duration-200 ${
        scrolled
          ? "bg-theme-bg/95 border-b border-theme-border shadow-xs"
          : "bg-theme-bg/85 border-b border-transparent"
      }`}
    >
      <div className="max-w-editorial mx-auto px-4 sm:px-6 md:px-8 lg:px-12 h-16 flex items-center justify-between gap-2">
        {/* Left: Clean Typographic Wordmark */}
        <Link
          href="/#hero"
          className="font-sans font-semibold tracking-tight text-sm sm:text-[15px] text-theme-text hover:text-[var(--accent-color)] transition-colors duration-150 shrink-0 py-2"
        >
          Maniraj Sharma
        </Link>

        {/* Center: Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-5 xl:space-x-7" aria-label="Main Navigation">
          {navLinks.map((link) => {
            const sectionId = link.href.replace("/#", "");
            const isActive = activeSection === sectionId;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`text-[14px] font-medium transition-colors duration-150 py-2 relative ${
                  isActive
                    ? "text-[var(--accent-color)]"
                    : "text-theme-secondary hover:text-theme-text link-underline"
                }`}
              >
                {link.name}
                <span
                  className={`absolute bottom-0 left-0 right-0 h-[1.5px] bg-[var(--accent-color)] transition-transform duration-200 ease-out origin-left ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </nav>

        {/* Right: Appearance Control & Resume Button */}
        <div className="hidden lg:flex items-center gap-3">
          <ThemeSwitcher />

          <MagneticWrapper maxOffset={2.5}>
            <a
              href="/resume/Maniraj-Sharma-Resume.pdf"
              download="Maniraj-Sharma-Resume.pdf"
              className="group inline-flex items-center gap-2 px-3.5 h-9 rounded-md text-[14px] font-medium text-theme-text bg-theme-surface border border-theme-border hover:border-theme-borderStrong hover:bg-theme-elevated transition-all duration-150 active:scale-[0.98]"
              title="Download Resume (PDF)"
            >
              <span>Resume</span>
              <Download className="w-3.5 h-3.5 text-[var(--accent-color)] transition-transform duration-150 group-hover:translate-y-0.5" />
            </a>
          </MagneticWrapper>
        </div>

        {/* Mobile / Tablet Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <ThemeSwitcher />
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-10 h-10 rounded-md text-theme-text hover:bg-theme-surface border border-theme-border transition-colors"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden bg-theme-bg border-b border-theme-border px-4 sm:px-6 md:px-8 py-5 space-y-4 max-h-[calc(100dvh-4rem)] overflow-y-auto"
        >
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {navLinks.map((link) => {
              const sectionId = link.href.replace("/#", "");
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`min-h-[44px] px-2 rounded-md text-[15px] flex items-center justify-between transition-colors ${
                    isActive
                      ? "text-[var(--accent-color)] font-medium bg-theme-surface"
                      : "text-theme-text hover:bg-theme-surface"
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-sm bg-[var(--accent-color)]" aria-hidden="true" />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-theme-border flex items-center gap-3">
            <a
              href="/resume/Maniraj-Sharma-Resume.pdf"
              download="Maniraj-Sharma-Resume.pdf"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-md text-sm font-medium bg-theme-surface border border-theme-border text-theme-text hover:border-theme-borderStrong transition-colors"
            >
              <span>Download Resume</span>
              <Download className="w-4 h-4 text-[var(--accent-color)]" />
            </a>
            <Link
              href="/resume"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center px-4 min-h-[44px] rounded-md text-sm font-medium text-theme-secondary hover:text-theme-text transition-colors"
            >
              View Resume
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
