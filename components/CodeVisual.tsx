"use client";

import { useState } from "react";

export default function CodeVisual() {
  const [activeTab, setActiveTab] = useState<"dev" | "arch">("dev");

  return (
    <div className="w-full max-w-[540px] mx-auto lg:mx-0 lg:ml-auto">
      <div className="rounded-lg overflow-hidden bg-theme-surface border border-theme-border shadow-sm">
        {/* Window Chrome */}
        <div className="grid grid-cols-3 items-center px-4 py-2.5 bg-theme-elevated border-b border-theme-border">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]/85" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]/85" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]/85" />
          </div>

          <div className="justify-self-center px-3 py-0.5 rounded bg-theme-surface border border-theme-border text-[11px] font-mono text-theme-text truncate max-w-full">
            manirajsharma.com.np
          </div>

          <div />
        </div>

        {/* File Tabs */}
        <div
          role="tablist"
          aria-label="Developer profile files"
          className="flex items-center border-b border-theme-border bg-theme-surface text-xs font-mono"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "dev"}
            onClick={() => setActiveTab("dev")}
            className={`px-4 py-2 border-r border-theme-border transition-colors duration-150 ${
              activeTab === "dev"
                ? "bg-theme-elevated text-theme-text font-medium border-t-2 border-t-[var(--accent-color)]"
                : "text-theme-secondary hover:text-theme-text border-t-2 border-t-transparent"
            }`}
          >
            developer.ts
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "arch"}
            onClick={() => setActiveTab("arch")}
            className={`px-4 py-2 border-r border-theme-border transition-colors duration-150 ${
              activeTab === "arch"
                ? "bg-theme-elevated text-theme-text font-medium border-t-2 border-t-[var(--accent-color)]"
                : "text-theme-secondary hover:text-theme-text border-t-2 border-t-transparent"
            }`}
          >
            architecture.json
          </button>
        </div>

        {/* Code Content */}
        <div
          role="tabpanel"
          className="p-4 sm:p-5 font-mono text-xs leading-relaxed text-theme-text select-text overflow-x-auto no-scrollbar"
        >
          {activeTab === "dev" ? (
            <div className="space-y-1.5 min-w-[400px]">
              <div className="flex gap-4">
                <span className="text-theme-muted/60 select-none w-4 text-right shrink-0">1</span>
                <span>
                  <span className="text-[var(--accent-color)]">interface</span>{" "}
                  <span className="text-emerald-600 dark:text-emerald-400">SoftwareDeveloper</span> &#123;
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-theme-muted/60 select-none w-4 text-right shrink-0">2</span>
                <span className="pl-4">
                  name: <span className="text-amber-600 dark:text-amber-400">&quot;Maniraj Sharma&quot;</span>;
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-theme-muted/60 select-none w-4 text-right shrink-0">3</span>
                <span className="pl-4">
                  location: <span className="text-amber-600 dark:text-amber-400">&quot;India&quot;</span>;
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-theme-muted/60 select-none w-4 text-right shrink-0">4</span>
                <span className="pl-4">
                  focus: <span className="text-amber-600 dark:text-amber-400">&quot;Full-stack applications &amp; business systems&quot;</span>;
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-theme-muted/60 select-none w-4 text-right shrink-0">5</span>
                <span className="pl-4">
                  frontend: [<span className="text-emerald-600 dark:text-emerald-400">&quot;React&quot;</span>,{" "}
                  <span className="text-emerald-600 dark:text-emerald-400">&quot;Next.js&quot;</span>,{" "}
                  <span className="text-emerald-600 dark:text-emerald-400">&quot;TypeScript&quot;</span>];
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-theme-muted/60 select-none w-4 text-right shrink-0">6</span>
                <span className="pl-4">
                  backend: [<span className="text-emerald-600 dark:text-emerald-400">&quot;Node.js&quot;</span>,{" "}
                  <span className="text-emerald-600 dark:text-emerald-400">&quot;Express&quot;</span>,{" "}
                  <span className="text-emerald-600 dark:text-emerald-400">&quot;Java&quot;</span>,{" "}
                  <span className="text-emerald-600 dark:text-emerald-400">&quot;Spring Boot&quot;</span>];
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-theme-muted/60 select-none w-4 text-right shrink-0">7</span>
                <span className="pl-4">
                  databases: [<span className="text-emerald-600 dark:text-emerald-400">&quot;PostgreSQL&quot;</span>,{" "}
                  <span className="text-emerald-600 dark:text-emerald-400">&quot;Supabase&quot;</span>,{" "}
                  <span className="text-emerald-600 dark:text-emerald-400">&quot;MongoDB&quot;</span>];
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-theme-muted/60 select-none w-4 text-right shrink-0">8</span>
                <span className="pl-4">
                  available: <span className="text-[var(--accent-color)] font-semibold">true</span>;
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-theme-muted/60 select-none w-4 text-right shrink-0">9</span>
                <span>&#125;</span>
              </div>
              <div className="flex gap-4 pt-1">
                <span className="text-theme-muted/60 select-none w-4 text-right shrink-0">10</span>
                <span>
                  <span className="text-[var(--accent-color)]">export default</span>{" "}
                  <span className="text-emerald-600 dark:text-emerald-400">ManirajSharma</span>;
                </span>
              </div>
            </div>
          ) : (
            <div className="space-y-1.5 min-w-[400px]">
              <div className="flex gap-4">
                <span className="text-theme-muted/60 select-none w-4 text-right shrink-0">1</span>
                <span>&#123;</span>
              </div>
              <div className="flex gap-4">
                <span className="text-theme-muted/60 select-none w-4 text-right shrink-0">2</span>
                <span className="pl-4">
                  <span className="text-[var(--accent-color)]">&quot;frontend&quot;</span>: [
                  <span className="text-amber-600 dark:text-amber-400">&quot;React&quot;</span>,{" "}
                  <span className="text-amber-600 dark:text-amber-400">&quot;Next.js&quot;</span>,{" "}
                  <span className="text-amber-600 dark:text-amber-400">&quot;TypeScript&quot;</span>,{" "}
                  <span className="text-amber-600 dark:text-amber-400">&quot;Tailwind CSS&quot;</span>],
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-theme-muted/60 select-none w-4 text-right shrink-0">3</span>
                <span className="pl-4">
                  <span className="text-[var(--accent-color)]">&quot;backend&quot;</span>: [
                  <span className="text-amber-600 dark:text-amber-400">&quot;Node.js&quot;</span>,{" "}
                  <span className="text-amber-600 dark:text-amber-400">&quot;Express.js&quot;</span>,{" "}
                  <span className="text-amber-600 dark:text-amber-400">&quot;Java&quot;</span>,{" "}
                  <span className="text-amber-600 dark:text-amber-400">&quot;Spring Boot&quot;</span>],
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-theme-muted/60 select-none w-4 text-right shrink-0">4</span>
                <span className="pl-4">
                  <span className="text-[var(--accent-color)]">&quot;databases&quot;</span>: [
                  <span className="text-amber-600 dark:text-amber-400">&quot;PostgreSQL&quot;</span>,{" "}
                  <span className="text-amber-600 dark:text-amber-400">&quot;Supabase&quot;</span>,{" "}
                  <span className="text-amber-600 dark:text-amber-400">&quot;MongoDB&quot;</span>],
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-theme-muted/60 select-none w-4 text-right shrink-0">5</span>
                <span className="pl-4">
                  <span className="text-[var(--accent-color)]">&quot;tooling&quot;</span>: [
                  <span className="text-amber-600 dark:text-amber-400">&quot;Git&quot;</span>,{" "}
                  <span className="text-amber-600 dark:text-amber-400">&quot;GitHub&quot;</span>,{" "}
                  <span className="text-amber-600 dark:text-amber-400">&quot;Docker&quot;</span>,{" "}
                  <span className="text-amber-600 dark:text-amber-400">&quot;Vercel&quot;</span>]
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-theme-muted/60 select-none w-4 text-right shrink-0">6</span>
                <span>&#125;</span>
              </div>
            </div>
          )}
        </div>

        {/* Minimal Status Bar */}
        <div className="px-4 py-2 bg-theme-elevated border-t border-theme-border flex items-center justify-between text-[11px] font-mono text-theme-secondary gap-2">
          <div className="flex items-center gap-3 shrink-0">
            <span>UTF-8</span>
            <span>{activeTab === "dev" ? "TypeScript" : "JSON"}</span>
          </div>
          <span className="text-theme-text truncate">Ready for production</span>
        </div>
      </div>
    </div>
  );
}
