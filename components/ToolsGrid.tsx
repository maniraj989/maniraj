import SectionReveal from "./SectionReveal";

interface SkillItem {
  name: string;
}

interface SkillGroup {
  title: string;
  isLearning?: boolean;
  items: SkillItem[];
}

function SkillIcon({ name }: { name: string }) {
  const cls = "w-4 h-4 shrink-0 transition-transform duration-150 group-hover/skill:scale-110";
  switch (name) {
    case "Java":
      return (
        <svg className={`${cls} text-[#EA2D2E]`} viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
          <path d="M11.8 24.1s-1.8.2-1.2 1.4c.7 1.4 3.7 1.5 4.3 1.5 3.3 0 6.4-.8 9.5-.8 1.8 0 2.8.5 2.8.5s-.8-.7-2.3-.9c-2.4-.3-5.2.2-7.6.2-2.3 0-4.3-.8-5.5-1.9zm-1.1-3.6s-1.9.3-1.1 1.6c.9 1.4 3.4 1.4 4.8 1.4 3.8.1 7.7-.6 11.4-.7 1.7 0 3.3.4 3.3.4s-1.1-.7-3.1-.9c-3.1-.3-6.5.2-9.6.2-2.5 0-4.4-.7-5.7-2zm8.7-8.3c1.3 1.3.8 2.8.8 2.8s2.7-1.4 1.4-3.6c-1.2-2-3.8-3.1-3.8-3.1s1.3 1.2 1.6 3.9zm-4.7-6.2c.9 1.1 2.2 2.7 1 5.3-1.4 3.1-4.7 4.6-4.7 4.6s3.1-.7 4.8-3.9c1.4-2.7.2-4.8-.4-5.6-.6-.7-.7-.4-.7-.4z" />
        </svg>
      );
    case "JavaScript":
      return (
        <span className="w-4 h-4 rounded-[2px] bg-[#F7DF1E] text-black font-mono font-bold text-[9px] inline-flex items-center justify-center shrink-0 transition-transform duration-150 group-hover/skill:scale-110" aria-hidden="true">
          JS
        </span>
      );
    case "TypeScript":
      return (
        <span className="w-4 h-4 rounded-[2px] bg-[#3178C6] text-white font-mono font-bold text-[9px] inline-flex items-center justify-center shrink-0 transition-transform duration-150 group-hover/skill:scale-110" aria-hidden="true">
          TS
        </span>
      );
    case "React":
      return (
        <svg className={`${cls} text-[#61DAFB]`} viewBox="-11.5 -10.23174 23 20.46348" fill="currentColor" aria-hidden="true">
          <circle cx="0" cy="0" r="2.05" />
          <g stroke="currentColor" strokeWidth="1.2" fill="none">
            <ellipse rx="11" ry="4.2" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
          </g>
        </svg>
      );
    case "Next.js":
      return (
        <svg className={`${cls} text-theme-text`} viewBox="0 0 180 180" fill="none" aria-hidden="true">
          <circle cx="90" cy="90" r="90" fill="currentColor" />
          <path
            d="M149.508 157.438L69.1478 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.137 149.508 157.438Z"
            fill="var(--bg-main)"
          />
          <path d="M115 54H127V126H115V54Z" fill="var(--bg-main)" />
        </svg>
      );
    case "HTML":
      return (
        <span className="w-4 h-4 rounded-[2px] bg-[#E34F26] text-white font-mono font-bold text-[8px] inline-flex items-center justify-center shrink-0 transition-transform duration-150 group-hover/skill:scale-110" aria-hidden="true">
          H5
        </span>
      );
    case "CSS":
      return (
        <span className="w-4 h-4 rounded-[2px] bg-[#1572B6] text-white font-mono font-bold text-[8px] inline-flex items-center justify-center shrink-0 transition-transform duration-150 group-hover/skill:scale-110" aria-hidden="true">
          C3
        </span>
      );
    case "Tailwind CSS":
      return (
        <svg className={`${cls} text-[#06B6D4]`} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
        </svg>
      );
    case "Node.js":
      return (
        <svg className={`${cls} text-[#339933]`} viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
          <path d="M16 2.5L2.8 10.1v11.8L16 29.5l13.2-7.6V10.1L16 2.5zm10.7 17.8L16 26.5 5.3 20.3V11.7L16 5.5l10.7 6.2v8.6z" />
        </svg>
      );
    case "Express.js":
      return (
        <span className="w-4 h-4 rounded-[2px] bg-theme-surface border border-theme-border text-theme-text font-mono font-bold text-[9px] inline-flex items-center justify-center shrink-0 transition-transform duration-150 group-hover/skill:scale-110" aria-hidden="true">
          ex
        </span>
      );
    case "PostgreSQL":
      return (
        <svg className={`${cls} text-[#4169E1]`} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M11.97 0c-4.47 0-8.1 3.63-8.1 8.1 0 3.36 2.05 6.24 4.98 7.42v3.48c0 1.66 1.34 3 3 3h.24c1.66 0 3-1.34 3-3v-3.48c2.93-1.18 4.98-4.06 4.98-7.42 0-4.47-3.63-8.1-8.1-8.1zm0 2.4c3.15 0 5.7 2.55 5.7 5.7 0 2.4-1.48 4.45-3.58 5.29-.44.18-.72.61-.72 1.08v3.53h-2.8v-3.53c0-.47-.28-.9-.72-1.08-2.1-.84-3.58-2.89-3.58-5.29 0-3.15 2.55-5.7 5.7-5.7z" />
        </svg>
      );
    case "Supabase":
      return (
        <svg className={`${cls} text-[#3ECF8E]`} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M11.905 0C5.556 0 .408 4.945.037 11.206c-.023.395.275.733.67.733h9.617l-6.84 10.978c-.28.45.15 1.01.636.83l16.14-11.45c.42-.298.24-.962-.27-.962H11.53l6.57-10.45C18.39.42 17.96 0 17.47 0h-5.565z" />
        </svg>
      );
    case "MongoDB":
      return (
        <svg className={`${cls} text-[#47A248]`} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 0C11.66 0 11.38.16 11.21.43 10.5 1.57 6 9.4 6 14.5c0 3.59 2.69 6.5 6 6.5s6-2.91 6-6.5C18 9.4 13.5 1.57 12.79.43 12.62.16 12.34 0 12 0zm0 2.2c.4 1 4.5 7.6 4.5 12.3 0 2.4-1.9 4.3-4.5 4.5V2.2z" />
        </svg>
      );
    case "MySQL":
      return (
        <svg className={`${cls} text-[#00758F]`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        </svg>
      );
    case "Git":
      return (
        <svg className={`${cls} text-[#F05032]`} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M21.62 10.45l-8.07-8.07a2.29 2.29 0 0 0-3.24 0L8.46 4.23l4.08 4.08c.5-.16 1.09-.04 1.48.36.4.4.52.99.36 1.48l3.93 3.93c.5-.16 1.08-.04 1.48.36a1.62 1.62 0 0 1 0 2.29 1.62 1.62 0 0 1-2.29 0c-.43-.43-.53-1.07-.3-1.58l-3.66-3.66v5.27c.18.15.34.33.45.54a1.62 1.62 0 0 1-.84 2.14 1.62 1.62 0 0 1-2.14-.84 1.62 1.62 0 0 1 .4-1.84c.2-.2.43-.33.68-.41V9.9c-.25-.08-.48-.21-.68-.41a1.63 1.63 0 0 1-.36-1.51L5.95 4.31.81 9.45a2.29 2.29 0 0 0 0 3.24l8.07 8.07c.9.9 2.34.9 3.24 0l9.5-9.5a2.29 2.29 0 0 0 0-3.24v.43z" />
        </svg>
      );
    case "GitHub":
      return (
        <svg className={`${cls} text-theme-text`} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
            clipRule="evenodd"
          />
        </svg>
      );
    case "Docker":
      return (
        <svg className={`${cls} text-[#2496ED]`} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.186v1.887c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.186.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.186.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.186.186.186m5.893 2.714h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.186v1.887c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.186v1.887c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.185-.186H5.136a.186.186 0 00-.186.186v1.887c0 .102.084.185.186.185m-2.928 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.185-.186H2.208a.186.186 0 00-.186.186v1.887c0 .102.084.185.186.185m21.71 1.954c-.347-.207-.942-.315-1.574-.09-.168.06-.328.143-.474.248-.44-.316-.94-.482-1.464-.482h-1.042c-.22 0-.414.135-.494.343l-.47 1.222a.49.49 0 01-.46.312H.498a.5.5 0 00-.498.513c.094 2.87 1.157 5.488 3.09 7.421 2.227 2.228 5.253 3.473 8.442 3.473 7.828 0 12.44-5.328 12.44-11.458 0-.46-.037-.915-.1-1.36-.015-.098-.05-.192-.1-.274-.216-.36-.612-.668-1.285-.928" />
        </svg>
      );
    case "Vercel":
      return (
        <svg className={`${cls} text-theme-text`} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2L24 22H0L12 2Z" />
        </svg>
      );
    case "Figma":
      return (
        <svg className={cls} viewBox="0 0 38 57" fill="none" aria-hidden="true">
          <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE" />
          <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83" />
          <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262" />
          <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E" />
          <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF" />
        </svg>
      );
    case "Spring Boot":
      return (
        <svg className={`${cls} text-[#6DB33F]`} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.48 2 12c0 4.14 2.53 7.69 6.13 9.17l3.87-3.87a4.996 4.996 0 0 1-1.07-2.97c0-2.76 2.24-5 5-5 .87 0 1.68.22 2.39.61l3.55-3.55A9.97 9.97 0 0 0 12 2z" />
        </svg>
      );
    case "Data Structures & Algorithms":
      return (
        <svg className={`${cls} text-[var(--accent-color)]`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
    default:
      return null;
  }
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
        {/* Section Header */}
        <SectionReveal className="mb-12 pb-6 border-b border-theme-border">
          <p className="text-xs font-mono font-medium tracking-[0.18em] uppercase text-[var(--accent-color)] mb-2">
            Capabilities
          </p>
          <h2 className="font-editorial-serif text-[clamp(2.5rem,4.5vw,3.75rem)] font-normal tracking-tight text-theme-text leading-[1.05]">
            Technical Skills
          </h2>
        </SectionReveal>

        {/* Staggered Grouped Skill Containers */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, idx) => (
            <SectionReveal key={group.title} delay={idx * 60}>
              <div className="h-full p-6 rounded-xl bg-theme-surface border border-theme-border hover:border-theme-borderStrong shadow-xs transition-all duration-200">
                <div className="flex items-center justify-between gap-2 mb-5 pb-3 border-b border-theme-border/70">
                  <h3 className="text-xs font-mono font-semibold tracking-wider uppercase text-theme-secondary">
                    {group.title}
                  </h3>
                  {group.isLearning && (
                    <span className="text-[11px] font-mono font-medium text-[var(--accent-color)]">
                      In progress
                    </span>
                  )}
                </div>

                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className={`group/skill inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-sm border transition-all duration-150 hover:-translate-y-0.5 ${
                        group.isLearning
                          ? "bg-theme-elevated/60 border-dashed border-theme-borderStrong text-theme-secondary hover:border-[var(--accent-color)]/60"
                          : "bg-theme-elevated border-theme-border text-theme-text hover:border-[var(--accent-color)]/60"
                      }`}
                    >
                      <SkillIcon name={item.name} />
                      <span>{item.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
