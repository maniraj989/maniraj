import { Briefcase, GraduationCap } from "lucide-react";
import { experienceData } from "@/data/experience";
import { educationData } from "@/data/education";

function getMonogram(name: string): string {
  const words = name.trim().split(/\s+/);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

export default function ExperienceEducation() {
  return (
    <section id="experience" className="cv-auto py-12 sm:py-16 md:py-20 bg-theme-alt border-b border-theme-border">
      <div className="max-w-editorial mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-10 pb-5 border-b border-theme-border">
          <p className="text-xs font-mono font-medium tracking-[0.18em] uppercase text-[var(--accent-color)] mb-1.5">
            Background
          </p>
          <h2 className="font-editorial-serif text-[clamp(2.25rem,4.2vw,3.4rem)] font-normal tracking-tight text-theme-text leading-[1.05]">
            Experience &amp; Education
          </h2>
        </div>

        {/* Two-Column Split (~55% Work Experience / ~45% Education) */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.22fr_1fr] gap-10 lg:gap-12 items-start">
          {/* Left Column (~55%): Work Experience Timeline */}
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-6">
              <Briefcase className="w-4 h-4 text-[var(--accent-color)]" aria-hidden="true" />
              <h3 className="text-xs font-mono font-semibold tracking-[0.18em] uppercase text-theme-secondary">
                Work Experience
              </h3>
            </div>

            <div className="relative border-l border-theme-border ml-2.5 pl-6 sm:pl-8 space-y-5">
              {experienceData.map((item) => (
                <div key={item.id} className="relative group/card">
                  {/* Timeline Marker */}
                  <span
                    className={`absolute -left-[29px] sm:-left-[37px] top-6 w-2.5 h-2.5 rounded-sm transition-transform duration-200 group-hover/card:scale-110 ${
                      item.current
                        ? "bg-[var(--accent-color)]"
                        : "bg-theme-surface border-2 border-[var(--accent-color)]"
                    }`}
                    aria-hidden="true"
                  />

                  <article className="p-5 sm:p-6 rounded-[10px] bg-theme-surface hover:bg-theme-elevated/40 border border-theme-border hover:border-[var(--accent-color)]/50 shadow-xs hover:shadow-sm transition-all duration-200 ease-out hover:-translate-y-0.5">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-4">
                      <div className="flex items-center gap-3.5">
                        <div
                          className="w-10 h-10 rounded-lg bg-theme-elevated border border-theme-border flex items-center justify-center text-xs font-mono font-semibold tracking-wider text-theme-text shrink-0 transition-transform duration-200 group-hover/card:scale-105"
                          aria-hidden="true"
                        >
                          {getMonogram(item.company)}
                        </div>
                        <div>
                          <h4 className="font-sans font-semibold text-lg sm:text-[19px] text-theme-text tracking-tight leading-snug">
                            {item.role}
                          </h4>
                          <p className="text-sm font-semibold text-[var(--accent-color)] mt-0.5">
                            {item.company}
                          </p>
                        </div>
                      </div>

                      <span className="text-xs font-mono text-theme-secondary shrink-0 sm:pt-1">
                        {item.period}
                      </span>
                    </div>

                    {item.description && (
                      <p className="text-sm sm:text-[15px] text-theme-secondary mt-3.5 leading-relaxed">
                        {item.description}
                      </p>
                    )}

                    {item.technologies && item.technologies.length > 0 && (
                      <p className="mt-4 pt-3 border-t border-theme-border/40 text-xs font-mono text-theme-muted leading-relaxed">
                        {item.technologies.join(" · ")}
                      </p>
                    )}
                  </article>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column (~45%): Education */}
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-6">
              <GraduationCap className="w-4 h-4 text-[var(--accent-color)]" aria-hidden="true" />
              <h3 className="text-xs font-mono font-semibold tracking-[0.18em] uppercase text-theme-secondary">
                Education
              </h3>
            </div>

            <div className="space-y-5">
              {educationData.map((item) => (
                <article
                  key={item.id}
                  className="group/card p-5 sm:p-6 rounded-[10px] bg-theme-surface hover:bg-theme-elevated/40 border border-theme-border hover:border-[var(--accent-color)]/50 shadow-xs hover:shadow-sm transition-all duration-200 ease-out hover:-translate-y-0.5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-3">
                    <div className="flex items-center gap-3.5">
                      <div
                        className="w-10 h-10 rounded-lg bg-theme-elevated border border-theme-border flex items-center justify-center text-xs font-mono font-semibold tracking-wider text-theme-text shrink-0 transition-transform duration-200 group-hover/card:scale-105"
                        aria-hidden="true"
                      >
                        {item.id === "srm-ist" ? "SRM" : "XIC"}
                      </div>
                      <div>
                        <h4 className="font-sans font-semibold text-lg text-theme-text tracking-tight leading-snug">
                          {item.degree}
                        </h4>
                        <p className="text-sm text-theme-secondary mt-0.5">
                          {item.field}
                        </p>
                      </div>
                    </div>

                    <span className="text-xs font-mono text-theme-secondary shrink-0 sm:pt-1">
                      {item.period}
                    </span>
                  </div>

                  <p className="text-sm font-semibold text-theme-text mt-4">
                    {item.institution}
                  </p>

                  <div className="flex items-center justify-between gap-2 text-xs text-theme-secondary mt-1.5 pb-3 border-b border-theme-border/40">
                    <span>{item.location}</span>
                    <span className="text-[13px] font-mono font-semibold text-[var(--accent-color)]">
                      {item.grade}
                    </span>
                  </div>

                  {item.coursework && item.coursework.length > 0 && (
                    <div className="mt-3">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-theme-muted block mb-1.5">
                        Relevant coursework
                      </span>
                      <p className="text-xs text-theme-secondary leading-relaxed">
                        {item.coursework.join(" · ")}
                      </p>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
