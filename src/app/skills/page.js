import Link from "next/link";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import Skills from "../../components/Skills";

const siteUrl = "https://muqaddas-portfolio-zeta.vercel.app";

export const metadata = {
  title: "Skills & Tech Stack",
  description:
    "Explore Muqaddas Malik's technical skills: React, Next.js, TypeScript, Tailwind CSS, Node.js, Firebase, MySQL, React Native, Kotlin, Android & Cybersecurity labs.",
  alternates: {
    canonical: `${siteUrl}/skills`,
  },
  openGraph: {
    title: "Skills & Tech Stack | Muqaddas Malik",
    description:
      "Frontend, Backend, Mobile App Development (Android/React Native/Kotlin), and Security testing capabilities.",
    url: `${siteUrl}/skills`,
    siteName: "Muqaddas Malik Portfolio",
    images: [
      {
        url: `${siteUrl}/Muqaddas%20Malik.jpg`,
        width: 1200,
        height: 630,
        alt: "Muqaddas Malik Technical Skills",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Skills & Tech Stack | Muqaddas Malik",
    description:
      "React, Next.js, Node.js, Firebase, Kotlin, React Native, and production deployment workflows.",
    images: [`${siteUrl}/Muqaddas%20Malik.jpg`],
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "Skills", item: `${siteUrl}/skills` },
  ],
};

const engineeringPillars = [
  {
    title: "Web & SEO Architecture",
    detail: "Next.js App Router, SSR/ISR caching, semantic HTML, JSON-LD structured data, and responsive Tailwind CSS layouts.",
  },
  {
    title: "Android & Mobile Publishing",
    detail: "End-to-end Play Console & Uptodown shipping with React Native, Kotlin, camera/PDF APIs, and offline state handling.",
  },
  {
    title: "Backend & Data Integration",
    detail: "RESTful API design with Node.js/Express, Firebase authentication & realtime storage, MySQL schemas, and admin dashboards.",
  },
];

export default function SkillsPage() {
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

        <div className="mt-8">
          <p className="section-kicker">Technical Capabilities</p>
          <h1 className="section-title">
            Practical tech stack built for shipping.
          </h1>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#52524E]">
            Every technology below has been used in live websites, admin systems, or
            published Android apps available to real users.
          </p>
        </div>
      </div>

      <Skills />

      <section className="mx-auto mt-14 max-w-[76rem] px-5 md:px-8">
        <p className="section-kicker">How It Applies</p>
        <h2 className="text-2xl font-bold tracking-tight text-[#161615] sm:text-3xl">
          Production readiness across the stack
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {engineeringPillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-xl border border-[#E4E0D8] bg-white p-6"
            >
              <h3 className="text-base font-bold text-[#161615]">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52524E]">{pillar.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-xl border border-[#E4E0D8] bg-white p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-xl font-bold text-[#161615] sm:text-2xl">
              See these skills in action
            </h2>
            <p className="mt-1 text-sm text-[#52524E]">
              Browse live Play Store apps, web platforms, and open-source repositories.
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-lg bg-[#161615] px-5 py-2.5 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#C2410C]"
          >
            Browse All Projects
            <FaArrowRight className="text-xs" />
          </Link>
        </div>
      </section>
    </main>
  );
}
