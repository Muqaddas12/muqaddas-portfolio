import Link from "next/link";
import { FaArrowLeft, FaArrowRight, FaFileDownload } from "react-icons/fa";
import Achievements from "../../components/Achievements";
import Education from "../../components/Education";
import { profile } from "../../components/portfolioData";

const siteUrl = "https://muqaddas-portfolio-zeta.vercel.app";

export const metadata = {
  title: "Education & Certifications",
  description:
    "Academic credentials of Muqaddas Malik: MCA (8.19 CGPA), BCA (7.86 CGPA), TryHackMe & HackTheBox cybersecurity labs, Google UI/UX, Meta Front-End, and Duke Java.",
  alternates: {
    canonical: `${siteUrl}/education`,
  },
  openGraph: {
    title: "Education & Certifications | Muqaddas Malik",
    description:
      "MCA & BCA degrees, cybersecurity hands-on labs, and verified engineering certifications.",
    url: `${siteUrl}/education`,
    siteName: "Muqaddas Malik Portfolio",
    images: [
      {
        url: `${siteUrl}/Muqaddas%20Malik.jpg`,
        width: 1200,
        height: 630,
        alt: "Muqaddas Malik Education and Certifications",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Education & Certifications | Muqaddas Malik",
    description:
      "MCA (8.19 CGPA), BCA (7.86 CGPA), and verified software & cybersecurity credentials.",
    images: [`${siteUrl}/Muqaddas%20Malik.jpg`],
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "Education", item: `${siteUrl}/education` },
  ],
};

export default function EducationPage() {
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
          <p className="section-kicker">Qualifications</p>
          <h1 className="section-title">
            Academic foundation &amp; continuous engineering practice.
          </h1>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#52524E]">
            Completed Master of Computer Applications (MCA) with 8.19 CGPA alongside
            certifications in UI/UX, Front-End Engineering, Java, and security labs.
          </p>
        </div>
      </div>

      <Education />
      <Achievements />

      <div className="mx-auto mt-16 max-w-[76rem] px-5 md:px-8">
        <div className="flex flex-col items-start justify-between gap-5 rounded-xl border border-[#E4E0D8] bg-white p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-xl font-bold text-[#161615] sm:text-2xl">
              Ready to schedule an interview?
            </h2>
            <p className="mt-1 text-sm text-[#52524E]">
              Download my latest PDF resume or reach out directly via the contact page.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#D8D3C8] bg-[#FAF8F5] px-5 py-2.5 text-sm font-semibold text-[#161615] transition hover:border-[#161615]"
            >
              <FaFileDownload className="text-xs text-[#C2410C]" />
              Download Resume
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[#161615] px-5 py-2.5 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#C2410C]"
            >
              Contact Me
              <FaArrowRight className="text-xs" />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
