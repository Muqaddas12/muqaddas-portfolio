"use client";

import { motion } from "framer-motion";
import { certifications } from "./portfolioData";

const Achievements = () => {
  return (
    <section id="achievements" className="section-shell">
      <div className="grid gap-8 rounded-xl border border-[#E4E0D8] bg-white p-6 md:grid-cols-[0.78fr_1.22fr] md:p-8">
        <div>
          <p className="section-kicker">Proof of Learning</p>
          <h2 className="text-2xl font-bold tracking-tight text-[#161615] sm:text-3xl">
            Certifications and practice areas.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#52524E]">
            Structured coursework and hands-on security labs completed alongside building live apps.
          </p>
        </div>

        <ul className="divide-y divide-[#EFECE6] border-y border-[#EFECE6]">
          {certifications.map((cert, index) => (
            <motion.li
              key={cert}
              initial={{ opacity: 0, x: 10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
              className="flex items-center gap-3 py-3.5 text-sm font-medium text-[#161615]"
            >
              <span className="font-mono text-xs text-[#C2410C]">
                0{index + 1}
              </span>
              <span>{cert}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Achievements;
