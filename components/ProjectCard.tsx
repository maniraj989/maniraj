"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Eye } from "lucide-react";
import { Project } from "@/data/projects";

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

export default function ProjectCard({
  project,
  onPreview,
}: {
  project: Project;
  index?: number;
  onPreview?: (project: Project) => void;
}) {
  const cardRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (prefersReducedMotion || !isFinePointer) return;

    const card = cardRef.current;
    if (!card) return;

    let rafId: number | null = null;
    let rotX = 0;
    let rotY = 0;

    const applyTilt = () => {
      rafId = null;
      card.style.transform = `perspective(900px) translate3d(0, -4px, 0) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      rotY = x * 6;
      rotX = -y * 6;
      if (rafId === null) {
        rafId = requestAnimationFrame(applyTilt);
      }
    };

    const handleMouseLeave = () => {
      rotX = 0;
      rotY = 0;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      card.style.transform = "perspective(900px) translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg)";
    };

    card.addEventListener("mousemove", handleMouseMove, { passive: true });
    card.addEventListener("mouseleave", handleMouseLeave, { passive: true });

    return () => {
      card.removeEventListener("mousemove", handleMouseMove);
      card.removeEventListener("mouseleave", handleMouseLeave);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const imageNode = (
    <div className="relative aspect-[16/10] w-full overflow-hidden">
      <Image
        src={project.image}
        alt={`${project.title} application screenshot`}
        fill
        sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 420px"
        className="object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
      />
    </div>
  );

  return (
    <article
      ref={cardRef}
      className="group flex flex-col justify-between h-full rounded-xl border border-theme-border hover:border-theme-borderStrong bg-theme-surface shadow-sm hover:shadow-md overflow-hidden transition-[border-color,box-shadow,transform] duration-250 ease-out will-change-transform"
    >
      <div>
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block border-b border-theme-border bg-theme-elevated overflow-hidden"
          >
            {imageNode}
          </a>
        ) : (
          <button
            type="button"
            onClick={() => onPreview?.(project)}
            className="block w-full text-left border-b border-theme-border bg-theme-elevated overflow-hidden focus:outline-none"
            aria-label={`Preview ${project.title} screenshot`}
          >
            {imageNode}
          </button>
        )}

        <div className="p-6">
          <p className="text-[11px] font-mono uppercase tracking-wider text-[var(--accent-color)] mb-1">
            {project.category}
          </p>
          <h3 className="font-sans font-semibold text-xl sm:text-[22px] text-theme-text tracking-tight group-hover:text-[var(--accent-color)] transition-colors duration-200">
            {project.title}
          </h3>

          <p className="mt-2.5 text-sm sm:text-[15px] text-theme-secondary leading-relaxed">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mt-4">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-0.5 text-xs font-mono text-theme-secondary bg-theme-elevated rounded border border-theme-border"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="px-6 pb-5 pt-3.5 border-t border-theme-border/70 flex items-center gap-6">
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link link-underline inline-flex items-center gap-1.5 min-h-[36px] text-sm font-medium text-theme-text hover:text-[var(--accent-color)] transition-colors duration-150"
          >
            <span>Live Demo</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
          </a>
        ) : (
          <button
            type="button"
            onClick={() => onPreview?.(project)}
            className="link-underline inline-flex items-center gap-1.5 min-h-[36px] text-sm font-medium text-theme-text hover:text-[var(--accent-color)] transition-colors duration-150"
          >
            <Eye className="w-4 h-4" />
            <span>View preview</span>
          </button>
        )}

        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline inline-flex items-center gap-1.5 min-h-[36px] text-sm font-medium text-theme-secondary hover:text-theme-text transition-colors duration-150"
          >
            <GitHubIcon className="w-4 h-4" />
            <span>GitHub</span>
          </a>
        )}
      </div>
    </article>
  );
}
