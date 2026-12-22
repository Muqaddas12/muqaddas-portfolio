import { allProjects } from "../../../components/portfolioData";
import ProjectDetailPage from "../../../components/ProjectDetailPage";
import { getLiveFeaturedProjects, getLiveProjectBySlug } from "../../../lib/playStore";

export const revalidate = 300;

export function generateStaticParams() {
  return allProjects.map((p) => ({
    slug: p.slug,
  }));
}

function toAbsoluteUrl(url, siteUrl) {
  if (!url) return `${siteUrl}/app-placeholder.svg`;
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  return `${siteUrl}${url.startsWith("/") ? "" : "/"}${url}`;
}

export async function generateMetadata({ params }) {
  const project = await getLiveProjectBySlug(params.slug);

  if (!project) {
    return {
      title: "Project Not Found | Muqaddas Malik",
    };
  }

  const siteUrl = "https://muqaddas-portfolio-zeta.vercel.app";
  const title = `${project.title} (${project.version}) – Download on Android & Live Web | Muqaddas Malik`;
  const description = `${project.title}: ${project.description} Developed by Muqaddas Malik. Ratings, downloads, and older versions.`;
  const imageUrl = toAbsoluteUrl(project.image, siteUrl);

  return {
    title,
    description,
    keywords: [
      project.title,
      `${project.title} app`,
      `${project.title} download`,
      `${project.title} apk`,
      `${project.title} Android`,
      `${project.title} play store`,
      `${project.title} uptodown`,
      `${project.title} Muqaddas`,
      `${project.title} Muqaddas Malik`,
      "Muqaddas Malik",
      "Muqaddas",
      "muqaddasmalik",
      "Muqaddas12",
      "Muqaddas Malik apps",
      "Muqaddas Malik developer",
    ],
    alternates: {
      canonical: `${siteUrl}/projects/${project.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/projects/${project.slug}`,
      siteName: "Muqaddas Malik Portfolio",
      images: [
        {
          url: imageUrl,
          width: 512,
          height: 512,
          alt: `${project.title} by Muqaddas Malik`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export default async function Page({ params }) {
  const [project, liveFeatured] = await Promise.all([
    getLiveProjectBySlug(params.slug),
    getLiveFeaturedProjects(),
  ]);

  if (!project) {
    return <ProjectDetailPage project={null} />;
  }

  const siteUrl = "https://muqaddas-portfolio-zeta.vercel.app";
  const numericRating = project.rating && !Number.isNaN(Number(project.rating)) ? String(project.rating) : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": project.type === "app" ? "SoftwareApplication" : "WebApplication",
    name: project.title,
    applicationCategory: project.category,
    operatingSystem: project.type === "app" ? "Android" : "All (Web)",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    ...(numericRating
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: numericRating,
            ratingCount: project.ratingCount ? parseInt(project.ratingCount, 10) || 120 : 120,
          },
        }
      : {}),
    author: {
      "@type": "Person",
      name: project.developer || "Muqaddas Malik",
      alternateName: ["Muqaddas", "muqaddasmalik", "Muqaddas12"],
      url: siteUrl,
    },
    creator: {
      "@type": "Person",
      name: "Muqaddas Malik",
      url: siteUrl,
    },
    softwareVersion: project.version,
    description: project.description,
    image: toAbsoluteUrl(project.image, siteUrl),
    downloadUrl: project.downloadUrl || project.playStore || project.live,
    screenshot: (project.screenshots || []).map((s) => toAbsoluteUrl(s, siteUrl)),
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Projects",
        item: `${siteUrl}/projects`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: `${siteUrl}/projects/${project.slug}`,
      },
    ],
  };

  const otherApps = liveFeatured.filter((p) => p.slug !== project.slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, breadcrumbLd]) }}
      />
      <ProjectDetailPage project={project} otherApps={otherApps} />
    </>
  );
}

