"use client";

import { motion } from "framer-motion";
import { education } from "./portfolioData";

const Education = () => {
  return (
    <section id="education" className="section-shell">
      <div className="mb-8">
        <p className="section-kicker">Education</p>
        <h2 className="section-title">Academic foundation with steady project practice.</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {education.map((item, index) => (
          <motion.article
            key={item.degree}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: index * 0.06 }}
            className="rounded-xl border border-[#E4E0D8] bg-white p-6 transition hover:border-[#161615]"
          >
            <p className="font-mono text-xs font-semibold text-[#C2410C]">{item.duration}</p>
            <h3 className="mt-3 text-lg font-bold text-[#161615] sm:text-xl">{item.degree}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#52524E]">{item.institution}</p>
            <p className="mt-4 inline-flex rounded border border-[#E4E0D8] bg-[#FAF8F5] px-3 py-1.5 font-mono text-xs font-semibold text-[#161615]">
              {item.detail}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default Education;
