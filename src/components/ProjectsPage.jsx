"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import {
  FaAndroid,
  FaArrowLeft,
  FaArrowRight,
  FaGithub,
  FaGlobe,
} from "react-icons/fa";
import { additionalProjects, featuredProjects } from "./portfolioData";

/* ─── flagship project card ─── */
const FullCard = ({ project, index }) => (
  <motion.div
    layout
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.16 } }}
    viewport={{ once: true, amount: 0.1 }}
    transition={{
      duration: 0.34,
      delay: Math.min(index * 0.04, 0.24),
      ease: "easeOut",
    }}
    whileHover={{ y: -4 }}
    className="h-full"
  >
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col justify-between rounded-xl border border-[#E4E0D8] bg-white p-5 sm:p-6 transition-colors duration-200 hover:border-[#161615]"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#E4E0D8] bg-[#FAF8F5] p-2">
            <img
              src={project.image || "/app-placeholder.svg"}
              alt={project.title}
              className="h-full w-full rounded-md object-contain transition-transform duration-200 group-hover:scale-105"
            />
          </div>

          <div className="flex flex-col items-end gap-1.5">
            {project.type === "app" ? (
              <span className="inline-flex items-center gap-1 rounded bg-[#ECFDF5] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-[#15803D]">
                <FaAndroid className="text-[10px]" /> Android
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded bg-[#F2EFE9] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-[#52524E]">
                <FaGlobe className="text-[10px]" /> Web
              </span>
            )}
            <span className="font-mono text-xs font-medium text-[#C2410C]">
              {project.version || "V 1.0.0"}
            </span>
          </div>
        </div>

        <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-[#787772]">
          {project.category}
        </p>
        <h3 className="mt-1 truncate text-lg sm:text-xl font-bold text-[#161615] leading-snug">
          {project.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-xs sm:text-sm leading-relaxed text-[#52524E]">
          {project.description}
        </p>

        {project.tech && project.tech.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tech.slice(0, 3).map((t) => (
              <span
                key={t}
                className="rounded border border-[#E4E0D8] bg-[#FAF8F5] px-2 py-0.5 font-mono text-[11px] text-[#52524E]"
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[#EFECE6] pt-3.5">
        <span className="truncate pr-2 text-xs font-medium text-[#787772]">
          {project.downloads || "View details"}
        </span>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-[#161615] px-3 py-1.5 text-xs font-semibold text-[#FAF8F5] transition group-hover:bg-[#C2410C]">
          Open
          <FaArrowRight className="text-[10px] transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  </motion.div>
);

/* ─── card for additional projects ─── */
const SmallCard = ({ project, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 14 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.1 }}
    transition={{
      duration: 0.32,
      delay: Math.min(index * 0.04, 0.24),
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

          <span className="rounded bg-[#F2EFE9] px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wide text-[#52524E]">
            Web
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

const FILTERS = ["All", "Android App", "Live Website"];

const ProjectsPage = ({ featuredProjects: propProjects = featuredProjects }) => {
  const [filter, setFilter] = useState("All");

  const allFeatured = propProjects.filter((p) => {
    if (filter === "All") return true;
    if (filter === "Android App") return p.type === "app";
    if (filter === "Live Website") return p.type === "web";
    return true;
  });

  const androidAppsCount = propProjects.filter((p) => p.type === "app").length;
  const liveWebCount = propProjects.filter((p) => p.type === "web").length;

  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#161615]">
      <div className="mx-auto max-w-[76rem] px-5 pb-20 pt-10 md:px-8 md:pt-14">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#52524E] transition hover:text-[#161615]"
        >
          <FaArrowLeft className="text-xs" />
          Back to Home
        </Link>

        <div className="mt-8">
          <p className="section-kicker">Complete Archive</p>
          <h1 className="section-title">
            Every app &amp; website I&apos;ve shipped.
          </h1>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#52524E]">
            From Android apps published on Google Play Store and Uptodown to live
            websites and internal business systems.
          </p>
        </div>

        {/* Hairline summary strip */}
        <div className="mt-10 grid grid-cols-2 divide-y divide-[#E4E0D8] border-y border-[#E4E0D8] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {[
            { value: String(androidAppsCount), label: "Android Apps" },
            { value: `${liveWebCount}+`, label: "Live Websites" },
            { value: "6+", label: "Platforms" },
            { value: "2026", label: "Latest Release" },
          ].map((stat, i) => (
            <div key={i} className="px-4 py-4 first:pl-0 sm:px-6">
              <p className="font-mono text-2xl font-bold text-[#161615]">{stat.value}</p>
              <p className="mt-0.5 text-xs text-[#52524E]">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* ── FLAGSHIP PROJECTS ── */}
        <section className="mt-14">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-kicker">Flagship Work</p>
              <h2 className="text-2xl font-bold tracking-tight text-[#161615] sm:text-3xl">
                Apps &amp; Live Web Platforms
              </h2>
            </div>

            <search className="flex flex-wrap gap-2" aria-label="Filter flagship projects">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  aria-pressed={filter === f}
                  onClick={() => setFilter(f)}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition ${
                    filter === f
                      ? "bg-[#161615] text-[#FAF8F5]"
                      : "border border-[#E4E0D8] bg-white text-[#52524E] hover:border-[#161615] hover:text-[#161615]"
                  }`}
                >
                  {f}
                </button>
              ))}
            </search>
          </div>

          <motion.div
            layout
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5"
          >
            <AnimatePresence mode="popLayout">
              {allFeatured.map((project, index) => (
                <FullCard key={project.slug || project.title} project={project} index={index} />
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* ── ADDITIONAL PROJECTS ── */}
        <section className="mt-20">
          <p className="section-kicker">More Work</p>
          <h2 className="text-2xl font-bold tracking-tight text-[#161615] sm:text-3xl">
            Additional Projects
          </h2>
          <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-[#52524E]">
            Web platforms, admin systems, e-commerce storefronts, and education tools.
          </p>
          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {additionalProjects.map((project, index) => (
              <SmallCard key={project.slug || project.title} project={project} index={index} />
            ))}
          </div>
        </section>

        {/* ── CTA ── */}
        <div className="mt-20 flex flex-col items-start justify-between gap-5 rounded-xl border border-[#E4E0D8] bg-white p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className="text-xl font-bold text-[#161615]">Want to work together?</h3>
            <p className="mt-1 text-sm text-[#52524E]">
              I&apos;m open to full-time engineering roles, freelance projects, and collaborations.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[#161615] px-5 py-2.5 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#C2410C]"
            >
              Get in touch
            </Link>
            <a
              href="https://github.com/Muqaddas12?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#D8D3C8] bg-[#FAF8F5] px-5 py-2.5 text-sm font-semibold text-[#161615] transition hover:border-[#161615]"
            >
              <FaGithub />
              View GitHub
            </a>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProjectsPage;
