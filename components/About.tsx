import SectionReveal from "./SectionReveal";

export default function About() {
  return (
    <section id="about" className="cv-auto py-12 sm:py-16 md:py-24 bg-theme-bg border-b border-theme-border">
      <div className="max-w-editorial mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-16 items-start">
          {/* Left Column: Label, Serif Statement & Subtle Accent Line */}
          <SectionReveal className="lg:col-span-5">
            <p className="text-xs font-mono font-medium tracking-[0.18em] uppercase text-[var(--accent-color)] mb-3">
              About me
            </p>
            <h2 className="font-editorial-serif text-[clamp(2.25rem,4.2vw,3.5rem)] font-normal tracking-tight text-theme-text leading-[1.06]">
              Building software with clarity and engineering discipline.
            </h2>
            <div className="mt-6 w-12 h-[2px] bg-[var(--accent-color)]" aria-hidden="true" />
          </SectionReveal>

          {/* Right Column: Biography, Education & Focus */}
          <div className="lg:col-span-7 space-y-8">
            <SectionReveal delay={80} className="space-y-4 text-base sm:text-[17px] text-theme-secondary leading-relaxed">
              <p>
                I am a Computer Science and Engineering undergraduate at SRM Institute of Science and Technology in Bengaluru, India, and a full-stack developer focused on building reliable web applications, business management systems, and backend APIs.
              </p>
              <p>
                Across my agency, freelance, and personal projects, I have worked across the stack from responsive React and Next.js interfaces to Node.js, Express, PostgreSQL, and Supabase backends. I care about clean data modeling, predictable API design, and software that solves real operational problems.
              </p>
              <p>
                Alongside full-stack product work, I am deepening my foundations in Java, Data Structures and Algorithms, Spring Boot, and core computer science principles.
              </p>
            </SectionReveal>

            <SectionReveal
              delay={160}
              className="pt-6 border-t border-theme-border grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-theme-muted mb-1.5">
                  Primary Engineering Focus
                </p>
                <p className="text-sm font-medium text-theme-text">
                  Full-Stack Web Applications &amp; Backend Systems
                </p>
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-theme-muted mb-1.5">
                  Education
                </p>
                <p className="text-sm font-medium text-theme-text">
                  B.Tech CSE, SRM IST · Bengaluru (CGPA 8.7 / 10.0)
                </p>
              </div>
            </SectionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
