import Link from "next/link";
import { FaHome, FaThList } from "react-icons/fa";
import { featuredProjects } from "../components/portfolioData";

export const metadata = {
  title: "404 - Page Not Found | Muqaddas Malik Portfolio",
  description:
    "The page you are looking for does not exist. Explore Muqaddas Malik's portfolio, Android apps, and web projects.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[75vh] max-w-2xl flex-col items-center justify-center px-5 py-16 text-center text-[#161615]">
      <span className="rounded border border-[#E4E0D8] bg-white px-3 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-[#C2410C]">
        404 Error
      </span>

      <h1 className="mt-4 font-mono text-6xl font-bold tracking-tight text-[#161615] sm:text-8xl">
        404
      </h1>

      <h2 className="mt-2 text-2xl font-bold text-[#161615] sm:text-3xl">
        Page Not Found
      </h2>

      <p className="mt-3 max-w-md text-sm leading-relaxed text-[#52524E] sm:text-base">
        The page or project link you were looking for doesn&apos;t exist, has been relocated, or is unavailable.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-[#161615] px-5 py-2.5 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#C2410C]"
        >
          <FaHome className="text-sm" />
          Back to Home
        </Link>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-lg border border-[#D8D3C8] bg-white px-5 py-2.5 text-sm font-semibold text-[#161615] transition hover:border-[#161615]"
        >
          <FaThList className="text-xs" />
          Explore All Apps
        </Link>
      </div>

      <div className="mt-12 w-full border-t border-[#E4E0D8] pt-8">
        <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-wider text-[#787772]">
          Popular Apps by Muqaddas Malik
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {featuredProjects.slice(0, 5).map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-2 rounded-lg border border-[#E4E0D8] bg-white px-3.5 py-1.5 text-xs font-medium text-[#161615] transition hover:border-[#161615]"
            >
              <img
                src={project.image}
                alt={project.title}
                className="h-4 w-4 rounded object-contain"
              />
              <span>{project.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
