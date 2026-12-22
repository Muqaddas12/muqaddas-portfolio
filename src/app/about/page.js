import Link from "next/link";
import { FaArrowLeft, FaArrowRight, FaFileDownload } from "react-icons/fa";
import About from "../../components/About";
import { profile } from "../../components/portfolioData";

const siteUrl = "https://muqaddas-portfolio-zeta.vercel.app";

export const metadata = {
  title: "About Me",
  description:
    "Learn about Muqaddas Malik — MCA graduate (8.19 CGPA), Full Stack & Android Developer from Meerut, India building React, Next.js, Node.js, and Google Play Store apps.",
  alternates: {
    canonical: `${siteUrl}/about`,
  },
  openGraph: {
    title: "About Muqaddas Malik | Full Stack & Android Developer",
    description:
      "Background, product philosophy, and engineering approach of Muqaddas Malik (Muqaddas12).",
    url: `${siteUrl}/about`,
    siteName: "Muqaddas Malik Portfolio",
    images: [
      {
        url: `${siteUrl}/Muqaddas%20Malik.jpg`,
        width: 1200,
        height: 630,
        alt: "About Muqaddas Malik",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Muqaddas Malik | Full Stack & Android Developer",
    description:
      "MCA graduate (8.19 CGPA) building React, Next.js, Node.js, and published Android apps.",
    images: [`${siteUrl}/Muqaddas%20Malik.jpg`],
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "About", item: `${siteUrl}/about` },
  ],
};

const hrFacts = [
  { label: "Location", value: profile.location },
  { label: "Degree", value: "MCA (8.19 CGPA)" },
  { label: "GitHub", value: "26 Public Repos" },
  { label: "Availability", value: "Open to Full-Time / Freelance" },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#FAF8F5] pb-20 text-[#161615]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="mx-auto max-w-[76rem] px-5 pt-10 md:px-8 md:pt-14">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#52524E] transition hover:text-[#161615]"
        >
          <FaArrowLeft className="text-xs" />
          Back to Home
        </Link>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="section-kicker">Candidate Profile</p>
            <h1 className="section-title">
              Full-Stack &amp; Android Engineer focused on real products.
            </h1>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#52524E]">
              I design, build, and ship production web platforms and Android apps
              from scratch — combining clear interfaces with dependable backend workflows.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#161615] px-5 py-2.5 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#C2410C]"
              >
                <FaFileDownload className="text-xs" />
                Download Resume
              </a>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-lg border border-[#D8D3C8] bg-white px-5 py-2.5 text-sm font-semibold text-[#161615] transition hover:border-[#161615]"
              >
                Explore Shipped Apps
                <FaArrowRight className="text-xs" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {hrFacts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-xl border border-[#E4E0D8] bg-white p-4"
              >
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#C2410C]">
                  {fact.label}
                </p>
                <p className="mt-1.5 text-sm font-bold text-[#161615] sm:text-base">
                  {fact.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <About />

      <div className="mx-auto mt-16 max-w-[76rem] px-5 md:px-8">
        <div className="flex flex-col items-start justify-between gap-5 rounded-xl border border-[#E4E0D8] bg-white p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-xl font-bold text-[#161615] sm:text-2xl">
              Next step in your review?
            </h2>
            <p className="mt-1 text-sm text-[#52524E]">
              Inspect my technical stack or view my MCA education and certifications.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/skills"
              className="inline-flex items-center gap-2 rounded-lg bg-[#161615] px-5 py-2.5 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#C2410C]"
            >
              View Skills <FaArrowRight className="text-xs" />
            </Link>
            <Link
              href="/education"
              className="inline-flex items-center gap-2 rounded-lg border border-[#D8D3C8] bg-[#FAF8F5] px-5 py-2.5 text-sm font-semibold text-[#161615] transition hover:border-[#161615]"
            >
              Education &amp; Certs
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
