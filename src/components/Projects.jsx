"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { FaArrowRight, FaGithub } from "react-icons/fa";
import { allProjects, profile } from "./portfolioData";

const FILTERS = [
  { key: "all", label: "All Projects" },
  { key: "app", label: "Android Apps" },
  { key: "web", label: "Web & Systems" },
];

const ProjectCard = ({ project, index }) => (
  <motion.div
    layout
    initial={{ opacity: 0, y: 14 }}
    whileInView={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.16 } }}
    viewport={{ once: true, amount: 0.1 }}
    transition={{
      duration: 0.32,
      delay: Math.min(index * 0.03, 0.24),
      ease: "easeOut",
    }}
    whileHover={{ y: -4 }}
    className="h-full"
  >
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col justify-between rounded-xl border border-[#E4E0D8] bg-white p-4 transition-colors duration-200 hover:border-[#161615]"
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <div className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#E4E0D8] bg-[#FAF8F5] p-1.5">
            <img
              src={project.image || "/app-placeholder.svg"}
              alt={project.title}
              className="h-full w-full rounded object-contain transition-transform duration-200 group-hover:scale-105"
            />
          </div>

          <span
            className={`rounded px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wide ${
              project.type === "app"
                ? "bg-[#ECFDF5] text-[#15803D]"
                : "bg-[#F2EFE9] text-[#52524E]"
            }`}
          >
            {project.type === "app" ? "Android" : "Web"}
          </span>
        </div>

        <h3 className="mt-3.5 truncate text-sm sm:text-base font-bold text-[#161615] leading-snug">
          {project.title}
        </h3>
        <p className="mt-0.5 truncate font-mono text-[10px] uppercase tracking-wide text-[#787772]">
          {project.category}
        </p>
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#52524E]">
          {project.description}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-[#EFECE6] pt-2.5">
        <span className="font-mono text-[11px] font-medium text-[#787772]">
          {project.version || "V 1.0.0"}
        </span>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#161615] transition group-hover:text-[#C2410C]">
          Open
          <FaArrowRight className="text-[10px] transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  </motion.div>
);

const Projects = ({ projects, featuredProjects: propProjects }) => {
  const [activeFilter, setActiveFilter] = useState("all");
  const projectList = projects || propProjects || allProjects;

  const filteredProjects = projectList.filter((project) => {
    if (activeFilter === "all") return true;
    return project.type === activeFilter;
  });

  return (
    <section id="projects" className="section-shell">
      <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <p className="section-kicker">Selected &amp; Shipped ({projectList.length})</p>
          <h2 className="section-title">
            Apps &amp; websites built for real users.
          </h2>
        </div>

        <search className="flex flex-wrap gap-2" aria-label="Filter projects">
          {FILTERS.map((f) => {
            const count =
              f.key === "all"
                ? projectList.length
                : projectList.filter((p) => p.type === f.key).length;
            const isActive = activeFilter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(f.key)}
                className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition ${
                  isActive
                    ? "bg-[#161615] text-[#FAF8F5]"
                    : "border border-[#E4E0D8] bg-white text-[#52524E] hover:border-[#161615] hover:text-[#161615]"
                }`}
              >
                {f.label} ({count})
              </button>
            );
          })}
        </search>
      </div>

      <motion.div
        layout
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.slug || project.title}
              project={project}
              index={index}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-xl border border-[#E4E0D8] bg-white p-6 md:flex-row md:items-center">
        <div>
          <h3 className="text-lg font-bold text-[#161615]">
            Want the full breakdown &amp; release details?
          </h3>
          <p className="mt-1 text-sm text-[#52524E]">
            Browse the complete project archive with Google Play live data and source repositories.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-lg bg-[#161615] px-4 py-2.5 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#C2410C]"
          >
            All Projects
            <FaArrowRight className="text-xs" />
          </Link>
          <a
            href={`${profile.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-[#D8D3C8] bg-[#FAF8F5] px-4 py-2.5 text-sm font-semibold text-[#161615] transition hover:border-[#161615]"
          >
            <FaGithub />
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
