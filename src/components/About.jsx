"use client";

import { motion } from "framer-motion";
import { FaCode, FaMobileAlt, FaShieldAlt } from "react-icons/fa";

const focusAreas = [
  {
    icon: <FaCode />,
    title: "Full-stack builds",
    text: "React and Next.js frontends connected with Node.js, Firebase, MySQL, and practical APIs.",
  },
  {
    icon: <FaMobileAlt />,
    title: "Mobile utilities",
    text: "Android and React Native app ideas such as scanners, result apps, downloaders, and media tools.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Security mindset",
    text: "Hands-on TryHackMe and HackTheBox practice that improves how products are tested and shipped.",
  },
];

const About = () => {
  return (
    <section id="about" className="section-shell">
      <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr]">
        <div>
          <p className="section-kicker">About Muqaddas Malik</p>
          <h2 className="section-title">
            A developer who cares about useful products and clear interfaces.
          </h2>
        </div>

        <div className="max-w-[65ch] space-y-5 text-base leading-relaxed text-[#52524E]">
          <p>
            I build web and mobile projects with a practical mindset: fast to
            understand, responsive on every screen, and clear enough for real
            users. My work spans portfolios, service websites, admin systems,
            education tools, document scanners, and business websites.
          </p>
          <p>
            I completed my MCA with 8.19 CGPA and keep improving through
            freelance work, public GitHub projects, UI/UX learning, and
            cybersecurity labs. The common thread is simple: make software that
            feels trustworthy, focused, and easy to use.
          </p>
        </div>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {focusAreas.map((area, index) => (
          <motion.article
            key={area.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: index * 0.06 }}
            className="rounded-xl border border-[#E4E0D8] bg-white p-6 transition hover:border-[#161615]"
          >
            <div className="mb-4 grid h-10 w-10 place-items-center rounded-lg border border-[#E4E0D8] bg-[#FAF8F5] text-[#C2410C]">
              {area.icon}
            </div>
            <h3 className="text-lg font-bold text-[#161615]">{area.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#52524E]">{area.text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default About;
