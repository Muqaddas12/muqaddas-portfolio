"use client";

import Link from "next/link";
import { FaArrowUp, FaGithub, FaLinkedinIn } from "react-icons/fa";
import { profile } from "./portfolioData";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },
  { label: "Education", href: "/education" },
  { label: "Contact", href: "/contact" },
];

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="border-t border-[#E4E0D8] bg-[#F4F1EA] px-5 py-12 text-[#52524E] md:px-8">
      <div className="mx-auto flex max-w-[76rem] flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <p className="text-base font-bold text-[#161615]">Muqaddas Malik</p>
          <p className="mt-1 max-w-md text-sm text-[#52524E]">
            Full Stack &amp; Android Developer based in Meerut, India. Building React, Next.js, Node.js, and Google Play apps.
          </p>
          <nav aria-label="Footer navigation" className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[#52524E] transition hover:text-[#C2410C]"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C2410C] transition hover:underline"
            >
              Resume ↗
            </a>
          </nav>
        </div>

        <div className="flex items-center gap-2.5 self-start md:self-end">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="grid h-10 w-10 place-items-center rounded-md border border-[#D8D3C8] bg-white text-[#161615] transition hover:border-[#161615]"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="grid h-10 w-10 place-items-center rounded-md border border-[#D8D3C8] bg-white text-[#161615] transition hover:border-[#161615]"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn />
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="grid h-10 w-10 place-items-center rounded-md bg-[#161615] text-[#FAF8F5] transition hover:bg-[#C2410C]"
            aria-label="Back to top"
          >
            <FaArrowUp />
          </button>
        </div>
      </div>

      <div className="mx-auto mt-8 flex max-w-[76rem] flex-col justify-between gap-2 border-t border-[#E4E0D8] pt-6 text-xs text-[#787772] sm:flex-row">
        <p>© {new Date().getFullYear()} Muqaddas Malik. Handcrafted portfolio.</p>
        <p className="font-mono">Meerut, India · {profile.email}</p>
      </div>
    </footer>
  );
};

export default Footer;
