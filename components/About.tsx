export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-theme-bg border-b border-theme-border">
      <div className="max-w-editorial mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          {/* Left Column: Section Heading */}
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-wide uppercase text-[var(--accent-color)] mb-2">
              Background
            </p>
            <h2 className="font-editorial-serif text-[clamp(2.5rem,4.5vw,3.75rem)] font-normal tracking-tight text-theme-text leading-[1.05]">
              About me
            </h2>
          </div>

          {/* Right Column: Concise, Authentic Introduction */}
          <div className="lg:col-span-8 space-y-5 text-base sm:text-[17px] text-theme-secondary leading-relaxed max-w-2xl">
            <p>
              I am a Computer Science and Engineering undergraduate at SRM Institute of Science and Technology in Bengaluru, India, and a full-stack developer focused on building reliable web applications, business management systems, and backend APIs.
            </p>
            <p>
              Across my agency, freelance, and personal projects, I have worked across the stack from responsive React and Next.js interfaces to Node.js, Express, PostgreSQL, and Supabase backends. I care about clean data modeling, predictable API design, and software that solves real operational problems.
            </p>
            <p>
              Alongside full-stack product work, I am deepening my foundations in Java, Data Structures and Algorithms, Spring Boot, and core computer science principles.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
