import Link from "next/link";
import { FaArrowLeft, FaCheckCircle, FaFileDownload } from "react-icons/fa";
import Contact from "../../components/Contact";
import { profile } from "../../components/portfolioData";

const siteUrl = "https://muqaddas-portfolio-zeta.vercel.app";

export const metadata = {
  title: "Contact & Hire",
  description:
    "Contact Muqaddas Malik for Full Stack Developer, React/Next.js, or Android Engineer roles and freelance projects. Email, LinkedIn, GitHub, and resume.",
  alternates: {
    canonical: `${siteUrl}/contact`,
  },
  openGraph: {
    title: "Contact & Hire Muqaddas Malik | Full Stack & Android Developer",
    description:
      "Reach out to Muqaddas Malik directly via email, LinkedIn, GitHub, or the contact form.",
    url: `${siteUrl}/contact`,
    siteName: "Muqaddas Malik Portfolio",
    images: [
      {
        url: `${siteUrl}/Muqaddas%20Malik.jpg`,
        width: 1200,
        height: 630,
        alt: "Contact Muqaddas Malik",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact & Hire Muqaddas Malik",
    description:
      "Open to full-time SDE, Full Stack, and Android engineering roles.",
    images: [`${siteUrl}/Muqaddas%20Malik.jpg`],
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "Contact", item: `${siteUrl}/contact` },
  ],
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#161615]">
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

        <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="section-kicker">Hiring &amp; Inquiries</p>
            <h1 className="section-title">
              Let&apos;s build something together.
            </h1>
            <div className="mt-4 inline-flex items-center gap-2 rounded-md border border-[#BBF7D0] bg-[#ECFDF5] px-3.5 py-1.5 text-xs font-semibold text-[#166534]">
              <FaCheckCircle className="text-[#15803D]" />
              Available for full-time roles, freelance builds, and technical interviews
            </div>
          </div>

          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-[#D8D3C8] bg-white px-5 py-2.5 text-sm font-semibold text-[#161615] transition hover:border-[#161615]"
          >
            <FaFileDownload className="text-xs text-[#C2410C]" />
            Download Resume (PDF)
          </a>
        </div>
      </div>

      <Contact />
    </main>
  );
}
