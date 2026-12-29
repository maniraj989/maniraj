"use client";

import { useEffect, useRef, useState } from "react";
import { Briefcase, GraduationCap } from "lucide-react";
import { experienceData } from "@/data/experience";
import { educationData } from "@/data/education";
import SectionReveal from "./SectionReveal";

function getMonogram(name: string): string {
  const words = name.trim().split(/\s+/);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

export default function ExperienceEducation() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [lineDrawn, setLineDrawn] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      setLineDrawn(true);
      return;
    }

    const el = timelineRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLineDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" className="py-20 md:py-28 bg-theme-alt border-b border-theme-border">
      <div className="max-w-editorial mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <SectionReveal className="mb-12 pb-6 border-b border-theme-border">
          <p className="text-xs font-mono font-medium tracking-[0.18em] uppercase text-[var(--accent-color)] mb-2">
            Background
          </p>
          <h2 className="font-editorial-serif text-[clamp(2.5rem,4.5vw,3.75rem)] font-normal tracking-tight text-theme-text leading-[1.05]">
            Experience &amp; Education
          </h2>
        </SectionReveal>

        {/* Two-Column Desktop Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          {/* Left Column: Work Experience Timeline */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 mb-8">
              <Briefcase className="w-4 h-4 text-[var(--accent-color)]" aria-hidden="true" />
              <h3 className="text-xs font-mono font-semibold tracking-[0.18em] uppercase text-theme-secondary">
                Work Experience
              </h3>
            </div>

            <div ref={timelineRef} className="relative ml-3 pl-7 sm:pl-9 space-y-8">
              {/* Progressively Revealed Vertical Timeline Line */}
              <div
                aria-hidden="true"
                className={`absolute left-0 top-0 bottom-0 w-[1px] bg-theme-border origin-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  lineDrawn ? "scale-y-100" : "scale-y-0"
                }`}
              />

              {experienceData.map((item, idx) => (
                <SectionReveal key={item.id} delay={idx * 80} className="relative group">
                  {/* Orange Timeline Marker */}
                  <span
                    className={`absolute -left-[33px] sm:-left-[41px] top-6 w-2.5 h-2.5 rounded-sm transition-transform duration-200 group-hover:scale-125 ${
                      item.current
                        ? "bg-[var(--accent-color)]"
                        : "bg-theme-surface border-2 border-[var(--accent-color)]"
                    }`}
                    aria-hidden="true"
                  />

                  <div className="p-5 sm:p-6 rounded-xl bg-theme-surface border border-theme-border hover:border-theme-borderStrong shadow-xs hover:shadow-sm transition-all duration-200">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div
                          className="w-10 h-10 rounded-lg bg-theme-elevated border border-theme-border flex items-center justify-center text-xs font-mono font-semibold text-theme-text shrink-0"
                          aria-hidden="true"
                        >
                          {getMonogram(item.company)}
                        </div>
                        <div>
                          <h4 className="font-sans font-semibold text-lg text-theme-text tracking-tight">
                            {item.role}
                          </h4>
                          <p className="text-sm font-medium text-[var(--accent-color)]">
                            {item.company}
                          </p>
                        </div>
                      </div>

                      <span className="text-xs font-mono text-theme-secondary shrink-0 pt-0.5">
                        {item.period}
                      </span>
                    </div>

                    {item.description && (
                      <p className="text-sm sm:text-[15px] text-theme-secondary mt-4 leading-relaxed">
                        {item.description}
                      </p>
                    )}

                    {item.technologies && item.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-4 pt-3.5 border-t border-theme-border/60">
                        {item.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 text-xs font-mono text-theme-secondary bg-theme-elevated rounded border border-theme-border"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>

          {/* Right Column: Education */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 mb-8">
              <GraduationCap className="w-4 h-4 text-[var(--accent-color)]" aria-hidden="true" />
              <h3 className="text-xs font-mono font-semibold tracking-[0.18em] uppercase text-theme-secondary">
                Education
              </h3>
            </div>

            <div className="space-y-6">
              {educationData.map((item, idx) => (
                <SectionReveal key={item.id} delay={idx * 90}>
                  <div className="p-5 sm:p-6 rounded-xl bg-theme-surface border border-theme-border hover:border-theme-borderStrong shadow-xs hover:shadow-sm transition-all duration-200">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <div
                          className="w-10 h-10 rounded-lg bg-theme-elevated border border-theme-border flex items-center justify-center text-xs font-mono font-semibold text-theme-text shrink-0"
                          aria-hidden="true"
                        >
                          {item.id === "srm-ist" ? "SRM" : "XIC"}
                        </div>
                        <div>
                          <h4 className="font-sans font-semibold text-lg text-theme-text tracking-tight">
                            {item.degree}
                          </h4>
                          <p className="text-sm text-theme-secondary">
                            {item.field}
                          </p>
                        </div>
                      </div>

                      <span className="text-xs font-mono text-theme-secondary shrink-0 pt-0.5">
                        {item.period}
                      </span>
                    </div>

                    <p className="text-sm font-medium text-theme-text mt-4">
                      {item.institution}
                    </p>

                    <div className="flex items-center justify-between text-xs text-theme-secondary mt-2 pb-3 border-b border-theme-border/60">
                      <span>{item.location}</span>
                      <span className="font-mono text-[var(--accent-color)] font-semibold">
                        {item.grade}
                      </span>
                    </div>

                    {item.coursework && item.coursework.length > 0 && (
                      <div className="mt-3.5">
                        <span className="text-xs font-medium text-theme-muted block mb-2">
                          Relevant coursework
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {item.coursework.map((course) => (
                            <span
                              key={course}
                              className="px-2 py-0.5 text-[11px] font-mono text-theme-secondary bg-theme-elevated rounded border border-theme-border"
                            >
                              {course}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
