import { experienceData } from "@/data/experience";
import { educationData } from "@/data/education";

export default function ExperienceEducation() {
  return (
    <section id="experience" className="py-20 md:py-28 bg-theme-bg border-b border-theme-border">
      <div className="max-w-editorial mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="mb-12 pb-6 border-b border-theme-border">
          <p className="text-xs font-medium tracking-wide uppercase text-[var(--accent-color)] mb-2">
            Background
          </p>
          <h2 className="font-editorial-serif text-[clamp(2.5rem,4.5vw,3.75rem)] font-normal tracking-tight text-theme-text leading-[1.05]">
            Experience &amp; Education
          </h2>
        </div>

        {/* Two-Column Desktop Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Work Experience */}
          <div className="lg:col-span-7">
            <h3 className="text-xs font-medium tracking-wide uppercase text-theme-muted mb-6">
              Work Experience
            </h3>

            <div className="divide-y divide-theme-border border-t border-theme-border">
              {experienceData.map((item) => (
                <div key={item.id} className="py-6 first:pt-6 last:pb-0">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1.5">
                    <h4 className="font-sans font-semibold text-lg sm:text-xl text-theme-text tracking-tight">
                      {item.role}
                    </h4>
                    <span className="text-xs font-mono text-theme-muted shrink-0">
                      {item.period}
                    </span>
                  </div>

                  <p className="text-sm font-medium text-[var(--accent-color)]">
                    {item.company}
                  </p>

                  {item.description && (
                    <p className="text-sm sm:text-[15px] text-theme-secondary mt-3 leading-relaxed max-w-xl">
                      {item.description}
                    </p>
                  )}

                  {item.technologies && item.technologies.length > 0 && (
                    <p className="mt-3 text-xs font-mono text-theme-muted">
                      {item.technologies.join(" · ")}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Education */}
          <div className="lg:col-span-5">
            <h3 className="text-xs font-medium tracking-wide uppercase text-theme-muted mb-6">
              Education
            </h3>

            <div className="divide-y divide-theme-border border-t border-theme-border">
              {educationData.map((item) => (
                <div key={item.id} className="py-6 first:pt-6 last:pb-0">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1.5">
                    <h4 className="font-sans font-semibold text-lg text-theme-text tracking-tight">
                      {item.degree}
                    </h4>
                    <span className="text-xs font-mono text-theme-muted shrink-0">
                      {item.period}
                    </span>
                  </div>

                  <p className="text-sm text-theme-secondary">
                    {item.field}
                  </p>

                  <p className="text-sm font-medium text-theme-text mt-2">
                    {item.institution}
                  </p>

                  <div className="flex items-center justify-between text-xs text-theme-muted mt-2">
                    <span>{item.location}</span>
                    <span className="font-mono text-[var(--accent-color)] font-medium">
                      {item.grade}
                    </span>
                  </div>

                  {item.coursework && item.coursework.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-theme-border/60">
                      <span className="text-xs font-medium text-theme-muted block mb-1.5">
                        Relevant coursework
                      </span>
                      <p className="text-xs text-theme-secondary leading-relaxed">
                        {item.coursework.join(" · ")}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
