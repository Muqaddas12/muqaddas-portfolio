"use client";

import { motion } from "framer-motion";
import { skillGroups } from "./portfolioData";

const Skills = () => {
  return (
    <section id="skills" className="section-shell">
      <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="section-kicker">Capabilities</p>
          <h2 className="section-title">Tools I use to move from idea to shipped product.</h2>
        </div>
        <p className="max-w-lg text-sm leading-relaxed text-[#52524E]">
          The stack is intentionally practical: modern frontend foundations,
          backend basics, deployment-ready workflows, and enough mobile tooling
          to ship useful apps on Google Play.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {skillGroups.map((group, index) => (
          <motion.article
            key={group.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: index * 0.05 }}
            className="rounded-xl border border-[#E4E0D8] bg-white p-5 transition hover:border-[#161615] sm:p-6"
          >
            <h3 className="text-base font-bold text-[#161615]">{group.title}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-[#E4E0D8] bg-[#FAF8F5] px-2.5 py-1.5 font-mono text-xs text-[#161615]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default Skills;
