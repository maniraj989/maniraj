import dynamic from "next/dynamic";
import SectionReveal from "./SectionReveal";
import { SkillIcon } from "./SkillIcon";

const TechnologyOrbit = dynamic(() => import("./TechnologyOrbit"), {
  loading: () => (
    <div
      className="w-full h-[290px] sm:h-[360px] lg:h-[440px] rounded-xl border border-theme-border bg-theme-surface"
      aria-hidden="true"
    />
  ),
});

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
    title: "Databases & services",
    items: [
      { name: "PostgreSQL" },
      { name: "Supabase" },
      { name: "MongoDB" },
      { name: "MySQL" },
    ],
  },
  {
    title: "Tools & deployment",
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
    <section id="skills" className="cv-auto py-12 sm:py-16 md:py-20 bg-theme-bg border-b border-theme-border">
      <div className="max-w-editorial mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* Left Column (6 cols): Heading + Compact 2-Column Categorized Skills */}
          <div className="lg:col-span-6 min-w-0">
            <SectionReveal className="mb-7">
              <p className="text-xs font-mono font-medium tracking-[0.18em] uppercase text-[var(--accent-color)] mb-1.5">
                Capabilities
              </p>
              <h2 className="font-editorial-serif text-[clamp(2.25rem,4vw,3.25rem)] font-normal tracking-tight text-theme-text leading-[1.05]">
                Technical Skills
              </h2>
              <p className="mt-2.5 text-sm sm:text-[15px] text-theme-secondary leading-relaxed max-w-lg">
                Technologies I use across full-stack web applications, backend APIs, and databases, alongside core software engineering concepts I am actively studying.
              </p>
            </SectionReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
              {skillGroups.map((group, idx) => (
                <SectionReveal
                  key={group.title}
                  delay={idx * 45}
                  className="pb-4 border-b border-theme-border/70"
                >
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <h3 className="text-[11px] font-mono font-semibold tracking-wider uppercase text-theme-secondary">
                      {group.title}
                    </h3>
                    {group.isLearning && (
                      <span className="text-[10px] font-mono font-medium text-[var(--accent-color)]">
                        In progress
                      </span>
                    )}
                  </div>

                  <ul className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        className={`group/skill inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[13px] border transition-all duration-150 hover:-translate-y-0.5 ${
                          group.isLearning
                            ? "bg-theme-surface/70 border-dashed border-theme-borderStrong text-theme-secondary hover:border-[var(--accent-color)]/60 hover:text-theme-text"
                            : "bg-theme-surface border-theme-border text-theme-text hover:border-[var(--accent-color)]/60"
                        }`}
                      >
                        <SkillIcon
                          name={item.name}
                          className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover/skill:scale-110"
                        />
                        <span>{item.name}</span>
                      </li>
                    ))}
                  </ul>
                </SectionReveal>
              ))}
            </div>
          </div>

          {/* Right Column (6 cols): Enlarged Interactive 3D Technology Orbit */}
          <SectionReveal delay={100} className="lg:col-span-6 w-full min-w-0">
            <TechnologyOrbit />
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
