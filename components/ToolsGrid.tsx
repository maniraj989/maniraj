import SectionReveal from "./SectionReveal";
import { SkillIcon } from "./SkillIcon";
import TechnologyOrbit from "./TechnologyOrbit";

interface SkillItem {
  name: string;
}

interface SkillGroup {
  title: string;
  isLearning?: boolean;
  items: SkillItem[];
}

const skillGroups: SkillGroup[] = [
  {
    title: "Programming languages",
    items: [{ name: "Java" }, { name: "JavaScript" }, { name: "TypeScript" }],
  },
  {
    title: "Frontend",
    items: [
      { name: "React" },
      { name: "Next.js" },
      { name: "HTML" },
      { name: "CSS" },
      { name: "Tailwind CSS" },
    ],
  },
  {
    title: "Backend",
    items: [{ name: "Node.js" }, { name: "Express.js" }],
  },
  {
    title: "Databases & backend services",
    items: [
      { name: "PostgreSQL" },
      { name: "Supabase" },
      { name: "MongoDB" },
      { name: "MySQL" },
    ],
  },
  {
    title: "Development & deployment tools",
    items: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Docker" },
      { name: "Vercel" },
      { name: "Figma" },
    ],
  },
  {
    title: "Currently learning",
    isLearning: true,
    items: [{ name: "Spring Boot" }, { name: "Data Structures & Algorithms" }],
  },
];

export default function ToolsGrid() {
  return (
    <section id="skills" className="py-20 md:py-28 bg-theme-bg border-b border-theme-border">
      <div className="max-w-editorial mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1fr] gap-10 lg:gap-12 items-center">
          {/* Left Column (~45%): Heading, Supporting Copy & Categorized Skills */}
          <div>
            <SectionReveal className="mb-8">
              <p className="text-xs font-mono font-medium tracking-[0.18em] uppercase text-[var(--accent-color)] mb-2">
                Capabilities
              </p>
              <h2 className="font-editorial-serif text-[clamp(2.5rem,4.5vw,3.75rem)] font-normal tracking-tight text-theme-text leading-[1.05]">
                Technical Skills
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] text-theme-secondary leading-relaxed max-w-lg">
                Technologies I use to build full-stack web applications, backend APIs, and relational databases, alongside core software engineering concepts I am actively studying.
              </p>
            </SectionReveal>

            <div className="space-y-4">
              {skillGroups.map((group, idx) => (
                <SectionReveal key={group.title} delay={idx * 50}>
                  <div className="p-4 rounded-xl bg-theme-surface border border-theme-border hover:border-theme-borderStrong transition-colors duration-200">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <h3 className="text-[11px] font-mono font-semibold tracking-wider uppercase text-theme-secondary">
                        {group.title}
                      </h3>
                      {group.isLearning && (
                        <span className="text-[11px] font-mono font-medium text-[var(--accent-color)]">
                          In progress
                        </span>
                      )}
                    </div>

                    <ul className="flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <li
                          key={item.name}
                          className={`group/skill inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs sm:text-[13px] border transition-all duration-150 hover:-translate-y-0.5 ${
                            group.isLearning
                              ? "bg-theme-elevated/60 border-dashed border-theme-borderStrong text-theme-secondary hover:border-[var(--accent-color)]/60"
                              : "bg-theme-elevated border-theme-border text-theme-text hover:border-[var(--accent-color)]/60"
                          }`}
                        >
                          <SkillIcon
                            name={item.name}
                            className="w-3.5 h-3.5 shrink-0 transition-transform duration-150 group-hover/skill:scale-110"
                          />
                          <span>{item.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>

          {/* Right Column (~55%): Interactive 3D Technology Orbit */}
          <SectionReveal delay={120} className="w-full">
            <TechnologyOrbit />
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
