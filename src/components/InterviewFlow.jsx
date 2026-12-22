"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { interviewHighlights } from "./portfolioData";

const highlightRoutes = ["/about", "/skills", "/projects", "/education"];

const InterviewFlow = () => {
  return (
    <section className="section-shell">
      <div className="rounded-xl border border-[#E4E0D8] bg-white p-6 sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <div>
            <p className="section-kicker">For HR &amp; Interviewers</p>
            <h2 className="text-2xl font-bold tracking-tight text-[#161615] sm:text-3xl">
              A quick path through my work.
            </h2>
            <p className="mt-3 max-w-[44ch] text-sm leading-relaxed text-[#52524E]">
              Each section has its own dedicated page so you can jump straight to
              how I work, the tools I use, live apps on Google Play, or my degree record.
            </p>
            <Link
              href="/projects"
              className="group mt-6 inline-flex items-center gap-2 rounded-lg border border-[#161615] bg-[#161615] px-4 py-2.5 text-xs font-semibold text-[#FAF8F5] transition hover:bg-[#C2410C] hover:border-[#C2410C]"
            >
              Inspect all projects
              <FaArrowRight className="text-[10px] transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {interviewHighlights.map((item, index) => {
              const targetHref = highlightRoutes[index] || "/projects";
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                >
                  <Link
                    href={targetHref}
                    className="group flex h-full flex-col justify-between rounded-lg border border-[#E4E0D8] bg-[#FAF8F5] p-4 transition hover:border-[#161615] hover:bg-white"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-semibold text-[#C2410C]">
                          {item.label}
                        </span>
                        <FaArrowRight className="text-[10px] text-[#787772] transition-transform group-hover:translate-x-1 group-hover:text-[#161615]" />
                      </div>
                      <h3 className="mt-2.5 text-base font-bold text-[#161615]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#52524E]">
                        {item.text}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InterviewFlow;
