import Hero from "../components/Hero";
import InterviewFlow from "../components/InterviewFlow";
import Projects from "../components/Projects";
import Link from "next/link";
import { FaArrowRight, FaEnvelope, FaFileDownload } from "react-icons/fa";
import { profile } from "../components/portfolioData";
import { getLiveAllProjects } from "../lib/playStore";

export const revalidate = 300;

const Homepage = async () => {
  const liveAllProjects = await getLiveAllProjects();

  return (
    <main className="min-h-screen bg-[#FAF8F5] pb-20 text-[#161615]">
      <Hero />
      <InterviewFlow />
      <Projects projects={liveAllProjects} />

      {/* HR Quick Navigation Banner */}
      <section className="section-shell">
        <div className="flex flex-col justify-between gap-6 rounded-xl border border-[#E4E0D8] bg-white p-6 sm:p-8 md:flex-row md:items-center">
          <div>
            <p className="section-kicker">Hiring &amp; Interviews</p>
            <h2 className="text-2xl font-bold tracking-tight text-[#161615] sm:text-3xl">
              Want the full picture for your team?
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#52524E]">
              Review my engineering background, technical stack, MCA academic record, or reach out directly.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/about"
              className="inline-flex items-center rounded-lg border border-[#E4E0D8] bg-[#FAF8F5] px-4 py-2.5 text-sm font-semibold text-[#161615] transition hover:border-[#161615]"
            >
              About
            </Link>
            <Link
              href="/skills"
              className="inline-flex items-center rounded-lg border border-[#E4E0D8] bg-[#FAF8F5] px-4 py-2.5 text-sm font-semibold text-[#161615] transition hover:border-[#161615]"
            >
              Skills
            </Link>
            <Link
              href="/education"
              className="inline-flex items-center rounded-lg border border-[#E4E0D8] bg-[#FAF8F5] px-4 py-2.5 text-sm font-semibold text-[#161615] transition hover:border-[#161615]"
            >
              Education
            </Link>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#D8D3C8] bg-white px-4 py-2.5 text-sm font-semibold text-[#161615] transition hover:border-[#161615]"
            >
              <FaFileDownload className="text-xs text-[#C2410C]" />
              Resume
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[#161615] px-5 py-2.5 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#C2410C]"
            >
              <FaEnvelope className="text-xs" />
              Contact Me
              <FaArrowRight className="text-xs" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Homepage;
