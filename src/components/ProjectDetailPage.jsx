"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  FaAndroid,
  FaArrowLeft,
  FaArrowRight,
  FaCamera,
  FaDesktop,
  FaDownload,
  FaExternalLinkAlt,
  FaGithub,
  FaGlobe,
  FaHistory,
  FaMobileAlt,
  FaRedo,
  FaStar,
  FaTimes,
} from "react-icons/fa";
import { additionalProjects, featuredProjects } from "./portfolioData";

export default function ProjectDetailPage({ project, otherApps: propOtherApps }) {
  const [showOlderVersions, setShowOlderVersions] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewDevice, setPreviewDevice] = useState("desktop");
  const [previewMode, setPreviewMode] = useState("live");
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [iframeKey, setIframeKey] = useState(0);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedImage) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedImage]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      setSelectedImage(null);
    };
    dialog.addEventListener("close", handleClose);

    // Light-dismiss fallback when closedby="any" is unsupported (e.g. Safari)
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      const onDown = (e) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e) => {
        if (pressedOutside && isOutside(e)) dialog.close();
      };
      dialog.addEventListener("pointerdown", onDown);
      dialog.addEventListener("pointerup", onUp);
      return () => {
        dialog.removeEventListener("close", handleClose);
        dialog.removeEventListener("pointerdown", onDown);
        dialog.removeEventListener("pointerup", onUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
    };
  }, []);

  if (!project) {
    return (
      <main className="flex min-h-[70vh] flex-col items-center justify-center bg-[#FAF8F5] px-6 py-16 text-center text-[#161615]">
        <h1 className="text-3xl font-bold">Project Not Found</h1>
        <p className="mt-2 text-sm text-[#52524E]">
          The project you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/projects"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#161615] px-5 py-2.5 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#C2410C]"
        >
          <FaArrowLeft className="text-xs" /> Back to all projects
        </Link>
      </main>
    );
  }

  const otherApps = propOtherApps || featuredProjects.filter((p) => p.slug !== project.slug);
  const otherProjects = additionalProjects.filter((p) => p.slug !== project.slug);
  const isLiveWebsite = project.type === "web" && Boolean(project.live);
  const captureUrl = isLiveWebsite
    ? `https://s.wordpress.com/mshots/v1/${encodeURIComponent(project.live)}?w=1280`
    : null;

  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#161615]">
      <div className="mx-auto max-w-5xl px-5 pb-20 pt-8 sm:pt-12">
        {/* Breadcrumb bar */}
        <div className="flex items-center justify-between gap-4 pb-6">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#52524E] transition hover:text-[#161615]"
          >
            <FaArrowLeft className="text-xs" />
            <span>All Projects</span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md border border-[#E4E0D8] bg-white px-3 py-1.5 text-xs font-semibold text-[#52524E] transition hover:border-[#161615] hover:text-[#161615]"
          >
            Home
          </Link>
        </div>

        {/* ── 1. TOP SUMMARY CARD ── */}
        <section className="rounded-xl border border-[#E4E0D8] bg-white p-5 sm:p-7">
          <div className="flex flex-row items-center justify-between gap-4">
            {/* Left Side: App Icon & Title */}
            <div className="flex min-w-0 flex-row items-center gap-4 sm:gap-5">
              <div className="flex h-16 w-16 sm:h-22 sm:w-22 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#E4E0D8] bg-[#FAF8F5] p-2">
                <img
                  src={project.image || "/app-placeholder.svg"}
                  alt={project.title}
                  className="h-full w-full rounded-lg object-contain"
                />
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#C2410C]">
                    {project.category}
                  </span>
                  {project.type === "app" ? (
                    <span className="inline-flex items-center gap-1 rounded bg-[#ECFDF5] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#15803D]">
                      <FaAndroid className="text-[10px]" /> Android
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded bg-[#F2EFE9] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#52524E]">
                      <FaGlobe className="text-[10px]" /> Web
                    </span>
                  )}
                </div>

                <h1 className="mt-1 truncate text-xl font-extrabold tracking-tight text-[#161615] sm:text-3xl">
                  {project.title}
                </h1>
                <p className="mt-0.5 text-xs sm:text-sm text-[#52524E]">
                  By <span className="font-semibold text-[#161615]">{project.developer || "Muqaddas Malik"}</span>
                  {project.updatedOn && (
                    <span className="hidden sm:inline text-[#787772]">
                      {" "}· Updated {project.updatedOn}
                    </span>
                  )}
                </p>
              </div>
            </div>

            {/* Right Side: Banner / Preview */}
            <div className="shrink-0">
              <div
                className={`relative overflow-hidden rounded-xl border border-[#E4E0D8] bg-[#FAF8F5] ${
                  project.bannerImage && project.bannerImage !== project.image
                    ? "h-16 w-24 sm:h-22 sm:w-40"
                    : "flex h-16 w-16 items-center justify-center p-2 sm:h-22 sm:w-22"
                }`}
              >
                <img
                  src={project.bannerImage || project.image || "/app-placeholder.svg"}
                  alt={`${project.title} preview`}
                  className={
                    project.bannerImage && project.bannerImage !== project.image
                      ? "h-full w-full object-cover"
                      : "h-full w-full rounded-lg object-contain"
                  }
                />
                {project.liveSynced && (
                  <span className="absolute bottom-1 right-1 rounded bg-[#161615]/85 px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase text-[#FAF8F5]">
                    Live
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* ── 2. METRICS BAR: RATING, DOWNLOADS, VERSION ── */}
          <div className="mt-6 grid grid-cols-3 divide-x divide-[#E4E0D8] border-y border-[#E4E0D8] py-4 text-center">
            <div className="px-2">
              <div className="flex items-center justify-center gap-1 font-mono text-sm font-bold text-[#161615] sm:text-base">
                {project.rating ? (
                  <>
                    <span>{project.rating}</span>
                    <FaStar className="text-xs text-[#C2410C]" />
                  </>
                ) : (
                  <span>{project.contentRating || "Everyone"}</span>
                )}
              </div>
              <p className="mt-0.5 truncate text-[11px] text-[#787772]">
                {project.ratingCount || "Verified"}
              </p>
            </div>

            <div className="px-2">
              <span className="block font-mono text-sm font-bold text-[#161615] sm:text-base">
                {project.downloads || "100+ Downloads"}
              </span>
              <p className="mt-0.5 text-[11px] text-[#787772]">
                {project.type === "app" ? "Installs" : "Status"}
              </p>
            </div>

            <div className="px-2">
              <span className="block font-mono text-sm font-bold text-[#C2410C] sm:text-base">
                {project.version || "V 1.0.0"}
              </span>
              <p className="mt-0.5 truncate text-[11px] text-[#787772]">
                {project.updatedOn ? `Updated ${project.updatedOn}` : project.size || "Release"}
              </p>
            </div>
          </div>

          {/* ── 3. ACTIONS: DOWNLOAD (LEFT) & OLDER VERSIONS (RIGHT) ── */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-1 flex-wrap items-center gap-2">
              <a
                href={project.downloadUrl || project.playStore || project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 sm:flex-none items-center justify-center gap-2 rounded-lg bg-[#161615] px-5 py-2.5 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#C2410C]"
              >
                <FaDownload className="text-xs" />
                <span>
                  {project.type === "app"
                    ? project.playStoreId
                      ? "Get on Google Play"
                      : "Download APK / Install"
                    : "Open Live Website"}
                </span>
              </a>

              {project.playStore && (
                <a
                  href={project.playStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[#E4E0D8] bg-[#FAF8F5] px-4 py-2.5 text-xs font-semibold text-[#161615] transition hover:border-[#161615]"
                >
                  <FaAndroid className="text-[#15803D]" />
                  Google Play
                </a>
              )}

              {project.uptodown && (
                <a
                  href={project.uptodown}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[#E4E0D8] bg-[#FAF8F5] px-4 py-2.5 text-xs font-semibold text-[#161615] transition hover:border-[#161615]"
                >
                  <FaExternalLinkAlt className="text-[11px] text-[#52524E]" />
                  Uptodown
                </a>
              )}
            </div>

            <button
              type="button"
              aria-expanded={showOlderVersions}
              onClick={() => setShowOlderVersions((v) => !v)}
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-semibold transition ${
                showOlderVersions
                  ? "border-[#161615] bg-[#161615] text-[#FAF8F5]"
                  : "border-[#E4E0D8] bg-white text-[#52524E] hover:border-[#161615] hover:text-[#161615]"
              }`}
            >
              <FaHistory className="text-xs" />
              <span>Older Versions</span>
            </button>
          </div>

          {showOlderVersions && (
            <div className="mt-4 rounded-lg border border-[#E4E0D8] bg-[#FAF8F5] p-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#161615]">
                  Version History
                </p>
                <span className="text-[11px] text-[#787772]">Verified builds</span>
              </div>
              <div className="space-y-2">
                {(project.olderVersions && project.olderVersions.length > 0
                  ? project.olderVersions
                  : [
                      {
                        version: project.version || "V 1.0.0",
                        date: "2026",
                        size: project.size || "Package",
                        notes: "Current release",
                      },
                    ]
                ).map((v, i) => (
                  <div
                    key={i}
                    className="flex flex-row items-center justify-between gap-3 rounded-md border border-[#E4E0D8] bg-white p-3 text-xs"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono font-bold text-[#161615]">{v.version}</span>
                        <span className="text-[#787772]">· {v.date}</span>
                        <span className="rounded bg-[#F2EFE9] px-1.5 py-0.5 font-mono text-[10px] text-[#52524E]">
                          {v.size}
                        </span>
                      </div>
                      <p className="mt-1 text-[#52524E]">{v.notes}</p>
                    </div>
                    <a
                      href={project.downloadUrl || project.playStore || project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 rounded border border-[#D8D3C8] bg-[#FAF8F5] px-3 py-1.5 font-semibold text-[#161615] transition hover:border-[#161615]"
                    >
                      <FaDownload className="text-[10px]" /> Get
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* ── 4. VISUAL PREVIEW (LIVE WEBSITE OR APP SCREENSHOTS) ── */}
        <section className="mt-10">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-kicker">
                {isLiveWebsite ? "Live Running Website" : "Screenshots"}
              </p>
              <h2 className="text-xl font-bold text-[#161615] sm:text-2xl">Visual Preview</h2>
            </div>

            {isLiveWebsite ? (
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex rounded-lg border border-[#E4E0D8] bg-white p-0.5">
                  <button
                    type="button"
                    onClick={() => setPreviewMode("live")}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                      previewMode === "live"
                        ? "bg-[#161615] text-[#FAF8F5]"
                        : "text-[#52524E] hover:text-[#161615]"
                    }`}
                  >
                    <FaGlobe className="text-[10px]" />
                    Live Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewMode("capture")}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                      previewMode === "capture"
                        ? "bg-[#161615] text-[#FAF8F5]"
                        : "text-[#52524E] hover:text-[#161615]"
                    }`}
                  >
                    <FaCamera className="text-[10px]" />
                    Capture
                  </button>
                </div>

                {previewMode === "live" && (
                  <div className="hidden sm:inline-flex rounded-lg border border-[#E4E0D8] bg-white p-0.5">
                    <button
                      type="button"
                      onClick={() => setPreviewDevice("desktop")}
                      aria-label="Desktop preview width"
                      className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-semibold transition ${
                        previewDevice === "desktop"
                          ? "bg-[#EFECE6] text-[#161615]"
                          : "text-[#787772] hover:text-[#161615]"
                      }`}
                    >
                      <FaDesktop className="text-xs" />
                      Desktop
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewDevice("mobile")}
                      aria-label="Mobile preview width"
                      className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-semibold transition ${
                        previewDevice === "mobile"
                          ? "bg-[#EFECE6] text-[#161615]"
                          : "text-[#787772] hover:text-[#161615]"
                      }`}
                    >
                      <FaMobileAlt className="text-xs" />
                      Mobile
                    </button>
                  </div>
                )}

                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8D3C8] bg-white px-3 py-1.5 text-xs font-semibold text-[#161615] transition hover:border-[#161615]"
                >
                  Open Site
                  <FaExternalLinkAlt className="text-[10px]" />
                </a>
              </div>
            ) : (
              <span className="text-xs text-[#787772]">Click any image to enlarge</span>
            )}
          </div>

          {isLiveWebsite ? (
            <div className="overflow-hidden rounded-xl border border-[#E4E0D8] bg-white shadow-sm">
              {/* Browser Window Chrome */}
              <div className="flex items-center justify-between gap-3 border-b border-[#E4E0D8] bg-[#F4F1EA] px-4 py-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#D8D3C8]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#D8D3C8]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#D8D3C8]" />
                </div>

                <div className="flex min-w-0 flex-1 items-center gap-2 rounded-md border border-[#E4E0D8] bg-white px-3 py-1">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#15803D]" aria-hidden="true" />
                  <span className="truncate font-mono text-xs text-[#52524E]">
                    {project.live}
                  </span>
                </div>

                {previewMode === "live" && (
                  <button
                    type="button"
                    onClick={() => {
                      setIframeLoaded(false);
                      setIframeKey((k) => k + 1);
                    }}
                    aria-label="Reload live website preview"
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#E4E0D8] bg-white text-[#52524E] transition hover:border-[#161615] hover:text-[#161615]"
                  >
                    <FaRedo className="text-[10px]" />
                  </button>
                )}
              </div>

              {/* Preview Body */}
              {previewMode === "live" ? (
                <div className="relative bg-[#FAF8F5]">
                  {!iframeLoaded && (
                    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-[#FAF8F5]/90 p-6 text-center">
                      <span className="font-mono text-xs font-semibold text-[#C2410C]">
                        Loading live preview…
                      </span>
                      <span className="text-xs text-[#787772]">{project.live}</span>
                    </div>
                  )}

                  <div
                    className={`mx-auto transition-all duration-300 ${
                      previewDevice === "mobile"
                        ? "max-w-[390px] border-x border-[#E4E0D8] bg-white shadow-sm"
                        : "w-full bg-white"
                    }`}
                  >
                    <iframe
                      key={iframeKey}
                      src={project.live}
                      title={`${project.title} live website preview`}
                      loading="lazy"
                      onLoad={() => setIframeLoaded(true)}
                      className="block h-[500px] w-full border-0 bg-white sm:h-[580px]"
                      sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                    />
                  </div>
                </div>
              ) : (
                <div className="bg-[#FAF8F5] p-4">
                  <button
                    type="button"
                    onClick={() => setSelectedImage(captureUrl)}
                    className="block w-full overflow-hidden rounded-lg border border-[#E4E0D8] bg-white transition hover:border-[#161615]"
                  >
                    <img
                      src={captureUrl}
                      alt={`${project.title} captured preview`}
                      className="h-auto max-h-[560px] w-full object-cover object-top"
                      onError={(e) => {
                        e.currentTarget.src = project.bannerImage || project.image || "/app-placeholder.svg";
                      }}
                    />
                  </button>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E4E0D8] bg-[#FAF8F5] px-4 py-2 text-[11px] text-[#787772]">
                <span>
                  {previewMode === "live"
                    ? "Interactive live site preview — scroll or browse directly inside the frame."
                    : "Captured full-page snapshot — click image to inspect."}
                </span>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#C2410C] hover:underline"
                >
                  Launch full screen ↗
                </a>
              </div>
            </div>
          ) : (
            <div className="flex snap-x gap-4 overflow-x-auto pb-3 pt-1">
              {(project.screenshots && project.screenshots.length > 0
                ? project.screenshots
                : [project.image || "/app-placeholder.svg"]
              ).map((src, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImage(src)}
                  aria-label={`View ${project.title} screenshot ${idx + 1}`}
                  className="shrink-0 snap-start overflow-hidden rounded-xl border border-[#E4E0D8] bg-white p-1.5 transition hover:border-[#161615]"
                >
                  <img
                    src={src}
                    alt={`${project.title} screenshot ${idx + 1}`}
                    className="h-64 w-auto rounded-lg object-cover sm:h-80"
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Accessible Native <dialog> Lightbox */}
        <dialog
          ref={dialogRef}
          closedby="any"
          aria-labelledby="lightbox-title"
          className="m-auto max-w-4xl rounded-xl border border-[#E4E0D8] bg-white p-3 shadow-2xl"
        >
          <div className="mb-2 flex items-center justify-between gap-4 px-1">
            <h1 id="lightbox-title" className="text-xs font-semibold text-[#52524E]">
              {project.title} — Screenshot Preview
            </h1>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close screenshot preview"
              className="inline-flex items-center gap-1 rounded-md border border-[#E4E0D8] bg-[#FAF8F5] px-2.5 py-1 text-xs font-semibold text-[#161615] hover:border-[#161615]"
            >
              <FaTimes className="text-[10px]" />
              Close
            </button>
          </div>
          {selectedImage && (
            <img
              src={selectedImage}
              alt={`${project.title} enlarged screenshot`}
              className="max-h-[80vh] w-auto rounded-lg object-contain"
            />
          )}
        </dialog>

        {/* ── 5. DESCRIPTION & FEATURES ── */}
        <section className="mt-10 rounded-xl border border-[#E4E0D8] bg-white p-6 sm:p-8">
          <p className="section-kicker">About this release</p>
          <h2 className="text-2xl font-bold text-[#161615]">Description &amp; Features</h2>

          <div className="mt-4 max-w-[68ch] space-y-4 text-sm leading-7 text-[#52524E] sm:text-base">
            {(project.fullDescription || project.description)
              .split(/\n\n+/)
              .map((paragraph, idx) => (
                <p key={idx} className="whitespace-pre-line">
                  {paragraph}
                </p>
              ))}
          </div>

          {project.whatsNew && (
            <div className="mt-6 rounded-lg border border-[#E4E0D8] bg-[#FAF8F5] p-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#C2410C]">
                What&apos;s New ({project.version})
              </p>
              <p className="mt-1.5 whitespace-pre-line text-sm leading-6 text-[#161615]">
                {project.whatsNew}
              </p>
            </div>
          )}

          {(project.releasedOn || project.updatedOn || project.minAndroid || project.contentRating) && (
            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[#EFECE6] pt-5 text-xs sm:grid-cols-4">
              {project.releasedOn && (
                <div className="rounded-lg border border-[#E4E0D8] bg-[#FAF8F5] p-3">
                  <p className="font-mono text-[10px] font-semibold uppercase text-[#787772]">Released</p>
                  <p className="mt-1 font-semibold text-[#161615]">{project.releasedOn}</p>
                </div>
              )}
              {project.updatedOn && (
                <div className="rounded-lg border border-[#E4E0D8] bg-[#FAF8F5] p-3">
                  <p className="font-mono text-[10px] font-semibold uppercase text-[#787772]">Updated</p>
                  <p className="mt-1 font-semibold text-[#161615]">{project.updatedOn}</p>
                </div>
              )}
              {project.minAndroid && (
                <div className="rounded-lg border border-[#E4E0D8] bg-[#FAF8F5] p-3">
                  <p className="font-mono text-[10px] font-semibold uppercase text-[#787772]">Requires</p>
                  <p className="mt-1 font-semibold text-[#161615]">{project.minAndroid}</p>
                </div>
              )}
              {project.contentRating && (
                <div className="rounded-lg border border-[#E4E0D8] bg-[#FAF8F5] p-3">
                  <p className="font-mono text-[10px] font-semibold uppercase text-[#787772]">Rated</p>
                  <p className="mt-1 font-semibold text-[#161615]">
                    {project.contentRating}
                    {project.containsAds ? " · Ads" : ""}
                  </p>
                </div>
              )}
            </div>
          )}

          {project.features && project.features.length > 0 && (
            <div className="mt-6 border-t border-[#EFECE6] pt-6">
              <h3 className="mb-3 text-base font-bold text-[#161615]">Key Highlights</h3>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {project.features.map((feat, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-lg border border-[#EFECE6] bg-[#FAF8F5] p-3 text-sm text-[#52524E]"
                  >
                    <span className="font-mono font-bold text-[#C2410C]">✓</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-6 border-t border-[#EFECE6] pt-6">
            <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#787772]">
              Technologies &amp; Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-[#E4E0D8] bg-[#FAF8F5] px-3 py-1 font-mono text-xs text-[#161615]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {project.repo && (
            <div className="mt-6 flex items-center justify-between border-t border-[#EFECE6] pt-5">
              <span className="text-xs text-[#787772]">Source code repository</span>
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#D8D3C8] bg-[#FAF8F5] px-4 py-2 text-xs font-semibold text-[#161615] transition hover:border-[#161615]"
              >
                <FaGithub /> View on GitHub
              </a>
            </div>
          )}
        </section>

        {/* ── 6. OTHER APPS BY THIS DEVELOPER ── */}
        <section className="mt-14">
          <div className="mb-5 flex items-end justify-between">
            <div>
              <p className="section-kicker">Developer Portfolio</p>
              <h2 className="text-xl font-bold text-[#161615] sm:text-2xl">
                Other Apps by This Developer
              </h2>
            </div>
            <Link
              href="/projects"
              className="text-xs font-semibold text-[#C2410C] hover:underline"
            >
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {otherApps.map((item) => (
              <Link
                key={item.slug}
                href={`/projects/${item.slug}`}
                className="group flex items-center gap-3.5 rounded-xl border border-[#E4E0D8] bg-white p-3.5 transition hover:border-[#161615]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#E4E0D8] bg-[#FAF8F5] p-1.5">
                  <img
                    src={item.image || "/app-placeholder.svg"}
                    alt={item.title}
                    className="h-full w-full rounded object-contain"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-bold text-[#161615]">{item.title}</h3>
                  <p className="font-mono text-xs text-[#787772]">{item.version || "V 1.0.0"}</p>
                </div>
                <FaArrowRight className="shrink-0 text-xs text-[#787772] transition group-hover:translate-x-0.5 group-hover:text-[#C2410C]" />
              </Link>
            ))}
          </div>
        </section>

        {/* ── 7. OTHER PROJECTS & WEBSITES ── */}
        <section className="mt-14">
          <div className="mb-5">
            <p className="section-kicker">Websites &amp; Systems</p>
            <h2 className="text-xl font-bold text-[#161615] sm:text-2xl">
              Other Projects &amp; Websites
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {otherProjects.map((item) => (
              <Link
                key={item.slug}
                href={`/projects/${item.slug}`}
                className="group flex items-center gap-3 rounded-xl border border-[#E4E0D8] bg-white p-3.5 transition hover:border-[#161615]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#E4E0D8] bg-[#FAF8F5] p-1">
                  <img
                    src={item.image || "/app-placeholder.svg"}
                    alt={item.title}
                    className="h-full w-full rounded object-contain"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-xs font-bold text-[#161615] sm:text-sm">
                    {item.title}
                  </h3>
                  <p className="truncate font-mono text-[10px] uppercase text-[#787772]">
                    {item.category}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
