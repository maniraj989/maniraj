"use client";

import { useState, useRef, useEffect } from "react";
import { useTheme } from "./ThemeContext";
import { ACCENT_THEMES } from "@/lib/themes";
import { Sun, Moon, SlidersHorizontal } from "lucide-react";

export default function ThemeSwitcher() {
  const { mode, accent, setAccent, toggleMode } = useTheme();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative flex items-center gap-2">
      {/* Discreet Appearance / Accent Color Control */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-theme-surface border border-theme-border text-theme-secondary hover:text-theme-text hover:border-theme-borderStrong transition-colors duration-150"
        aria-label="Appearance settings"
        aria-expanded={open}
        aria-haspopup="true"
        title="Accent color"
      >
        <SlidersHorizontal className="w-4 h-4" />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Accent color settings"
          className="absolute right-0 top-12 z-50 w-44 max-w-[calc(100vw-2rem)] p-3 rounded-lg bg-theme-surface border border-theme-border shadow-md"
        >
          <p className="text-[11px] font-medium text-theme-muted mb-2">
            Accent color
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            {ACCENT_THEMES.map((item) => {
              const isSelected = accent === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setAccent(item.id);
                    setOpen(false);
                  }}
                  className={`flex items-center gap-2 px-2 py-1.5 rounded text-xs transition-colors ${isSelected
                    ? "bg-theme-elevated text-theme-text font-medium border border-theme-borderStrong"
                    : "text-theme-secondary hover:bg-theme-elevated hover:text-theme-text border border-transparent"
                    }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-sm shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Dark / Light Mode Toggle */}
      <button
        type="button"
        onClick={toggleMode}
        className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-theme-surface border border-theme-border text-theme-secondary hover:text-theme-text hover:border-theme-borderStrong transition-colors duration-150"
        aria-label={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}
        title={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}
      >
        {mode === "dark" ? (
          <Sun className="w-4 h-4" />
        ) : (
          <Moon className="w-4 h-4" />
        )}
      </button>
    </div>
  );
}
