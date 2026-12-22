"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FaArrowRight, FaEnvelope, FaGithub, FaLinkedinIn } from "react-icons/fa";
import { profile, stats } from "./portfolioData";

const socialLinks = [
  { label: "GitHub", icon: <FaGithub />, url: profile.github },
  { label: "LinkedIn", icon: <FaLinkedinIn />, url: profile.linkedin },
  { label: "Email", icon: <FaEnvelope />, url: `mailto:${profile.email}` },
];

const Hero = () => {
  return (
    <section
      id="hero"
      className="mx-auto max-w-[76rem] px-5 pb-12 pt-10 md:px-8 md:pb-16 md:pt-16"
    >
      <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-md border border-[#E4E0D8] bg-white px-3 py-1.5 text-xs font-medium text-[#52524E]">
            <span className="h-2 w-2 rounded-full bg-[#15803D]" aria-hidden="true" />
            <span>Open for Full-Stack &amp; Android engineering roles</span>
          </div>

          <h1 className="max-w-3xl text-[2.35rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#161615] sm:text-5xl lg:text-[3.75rem]">
            Building{" "}
            <span className="font-serif font-normal italic text-[#C2410C]">
              dependable
            </span>{" "}
            web platforms &amp; Android apps for real users.
          </h1>

          <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[#52524E] sm:text-lg">
            I&apos;m Muqaddas Malik, a Full Stack &amp; Mobile Developer from Meerut,
            India. I work with React, Next.js, Node.js, Firebase, and Android
            (React Native &amp; Kotlin) to ship fast, clear software.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="group inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#161615] px-5 py-3 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#C2410C]"
            >
              Browse projects
              <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg border border-[#D8D3C8] bg-white px-5 py-3 text-sm font-semibold text-[#161615] transition hover:border-[#161615]"
            >
              Download resume
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg border border-transparent px-4 py-3 text-sm font-semibold text-[#52524E] transition hover:text-[#C2410C]"
            >
              Get in touch →
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target={link.url.startsWith("mailto:") ? undefined : "_blank"}
                rel={link.url.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                className="inline-flex items-center gap-2 rounded-md border border-[#E4E0D8] bg-white px-3.5 py-2 text-xs font-semibold text-[#52524E] transition hover:border-[#161615] hover:text-[#161615]"
              >
                {link.icon}
                {link.label}
              </a>
            ))}
          </div>
        </motion.div>

        {/* Clean editorial portrait card without floating clutter */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5, ease: "easeOut" }}
          className="mx-auto w-full max-w-[390px]"
        >
          <figure className="overflow-hidden rounded-xl border border-[#E4E0D8] bg-white p-3 shadow-sm">
            <img
              src={profile.image}
              alt="Muqaddas Malik portrait"
              className="aspect-[4/4.6] w-full rounded-lg object-cover object-top"
            />
            <figcaption className="mt-3 flex items-center justify-between px-1 pb-1 text-xs">
              <div>
                <p className="font-bold text-[#161615]">{profile.name}</p>
                <p className="text-[#787772]">MCA (8.19 CGPA) · Meerut, IN</p>
              </div>
              <span className="rounded border border-[#E4E0D8] bg-[#FAF8F5] px-2.5 py-1 font-mono text-[11px] font-medium text-[#52524E]">
                Google Play Dev
              </span>
            </figcaption>
          </figure>
        </motion.div>
      </div>

      {/* Editorial hairline stats row */}
      <div className="mt-14 grid grid-cols-1 divide-y divide-[#E4E0D8] border-y border-[#E4E0D8] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {stats.map((stat) => (
          <div key={stat.label} className="py-5 sm:px-6 sm:first:pl-0 sm:last:pr-0">
            <p className="font-mono text-2xl font-bold text-[#161615] sm:text-3xl">
              {stat.value}
            </p>
            <p className="mt-1 text-sm text-[#52524E]">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
