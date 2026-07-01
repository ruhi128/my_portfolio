"use client";
import { useState } from "react";
import { projects } from "@/data/Projects";
import ProjectCard from "@/components/ProjectCard";

const allTech = ["all", ...Array.from(new Set(projects.flatMap((p) => p.tech)))];

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? projects : projects.filter((p) => p.tech.includes(filter));

  return (
    <section id="projects" className="py-24 px-6 bg-[var(--card)] border-y border-[var(--hairline)]">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-baseline gap-3 mb-14">
          <span className="font-mono text-sm text-[var(--pine)]">~/projects</span>
          <div className="flex-1 h-px bg-[var(--hairline)]" />
        </div>

        <h2 className="text-2xl font-bold text-[var(--ink)] mb-2">Things I&apos;ve built</h2>
        <p className="text-[var(--ink-soft)] mb-8">Full-stack web apps and one Android app, end to end.</p>

        <div className="flex flex-wrap gap-2 mb-10">
          {allTech.map((tech) => (
            <button
              key={tech}
              onClick={() => setFilter(tech)}
              className={`font-mono text-xs px-3 py-1.5 border transition-colors ${
                filter === tech
                  ? "bg-[var(--ink)] text-[var(--paper)] border-[var(--ink)]"
                  : "border-[var(--hairline)] text-[var(--ink-soft)] hover:border-[var(--ink)]"
              }`}
            >
              {tech}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {filtered.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center text-[var(--caption)] py-16 font-mono text-sm">
            no projects match this filter.
          </div>
        )}

        <div className="text-center mt-12">
          <a
            href="https://github.com/ruhi128"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-sm text-[var(--ink-soft)] hover:text-[var(--pine)] border-b border-dashed border-[var(--hairline)] hover:border-[var(--pine)] pb-0.5 transition-colors"
          >
            see more on github →
          </a>
        </div>
      </div>
    </section>
  );
}