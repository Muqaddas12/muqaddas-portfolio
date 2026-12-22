import { additionalProjects, featuredProjects } from "../components/portfolioData.js";

const PLAY_STORE_BASE = "https://play.google.com/store/apps/details";

function decodeHtmlEntities(str = "") {
  return str
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function extractFeaturesFromDescription(text = "") {
  const lines = text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const bulletLines = lines
    .filter((line) => /^(?:•|[-*]|\p{Extended_Pictographic})/u.test(line))
    .map((line) =>
      line
        .replace(/^(?:•|[-*]|\p{Extended_Pictographic}|\uFE0F|\u200D)+\s*/gu, "")
        .trim()
    )
    .filter(
      (line) =>
        line.length > 8 &&
        !line.endsWith(":") &&
        !line.endsWith("?") &&
        !/^(key features|features|why choose|download )/i.test(line)
    );

  return Array.from(new Set(bulletLines)).slice(0, 6);
}

/**
 * Fetches live app metadata directly from the Google Play Store page.
 * Uses Next.js fetch cache (revalidates every 5 minutes) and returns null on error
 * so callers can safely fall back to static portfolioData.
 */
export async function fetchPlayStoreApp(packageId) {
  if (!packageId) return null;

  const url = `${PLAY_STORE_BASE}?id=${encodeURIComponent(packageId)}&hl=en&gl=US`;
  const canonicalPlayUrl = `${PLAY_STORE_BASE}?id=${encodeURIComponent(packageId)}&hl=en_IN`;

  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
        "Accept-Language": "en-US,en;q=0.9",
      },
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(4500),
    });

    if (!res.ok) return null;
    const html = await res.text();

    const afMatches = [
      ...html.matchAll(
        /AF_initDataCallback\(\{key:\s*'([^']+)',[\s\S]*?data:([\s\S]*?),\s*sideChannel:/g
      ),
    ];

    let ds5 = null;
    for (const match of afMatches) {
      if (match[1] === "ds:5") {
        try {
          ds5 = JSON.parse(match[2]);
        } catch {
          ds5 = null;
        }
        break;
      }
    }

    const root = ds5?.[1]?.[2];
    if (!Array.isArray(root)) return null;

    const sparse = root.find((v) => v && typeof v === "object" && !Array.isArray(v)) || {};

    const title = root[0]?.[0] ? decodeHtmlEntities(String(root[0][0])) : null;
    const shortDesc = root[73]?.[0]?.[1] ? decodeHtmlEntities(String(root[73][0][1])) : null;
    const fullDesc = root[72]?.[0]?.[1] ? decodeHtmlEntities(String(root[72][0][1])) : null;
    const developer = root[68]?.[0] || root[37]?.[0] || null;
    const category = root[79]?.[0]?.[0]?.[0] || null;
    const contentRating = root[9]?.[0] || null;
    const releasedOn = root[10]?.[0] || null;
    const rawDownloads = root[13]?.[0] || null;
    const icon = root[95]?.[0]?.[3]?.[2] || null;
    const bannerImage = root[96]?.[0]?.[3]?.[2] || null;
    const containsAds = Boolean(root[48]?.[0]);
    const privacyPolicy = root[99]?.[0]?.[5]?.[2] || null;

    const rawScreenshots = Array.isArray(root[78]?.[0])
      ? root[78][0].map((item) => item?.[3]?.[2]).filter(Boolean)
      : [];
    const screenshots = Array.from(new Set(rawScreenshots));

    const ratingRaw = root[51]?.[0]?.[0] ? String(root[51][0][0]) : null;
    const ratingCountRaw = root[51]?.[2]?.[0] ? String(root[51][2][0]) : null;

    const rawVersion = sparse?.["141"]?.[0]?.[0]?.[0]
      ? String(sparse["141"][0][0][0]).trim()
      : null;
    const minAndroidRaw = sparse?.["141"]?.[1]?.[1]?.[0]?.[0]?.[1]
      ? String(sparse["141"][1][1][0][0][1]).trim()
      : null;
    const whatsNew = sparse?.["145"]?.[1]?.[1]
      ? decodeHtmlEntities(String(sparse["145"][1][1]))
      : null;
    const updatedOn = sparse?.["146"]?.[0]?.[0] ? String(sparse["146"][0][0]) : null;

    const extractedFeatures = fullDesc ? extractFeaturesFromDescription(fullDesc) : [];

    return {
      playStoreId: packageId,
      playStore: canonicalPlayUrl,
      live: canonicalPlayUrl,
      downloadUrl: canonicalPlayUrl,
      ...(title ? { title } : {}),
      ...(category ? { category } : {}),
      ...(rawVersion ? { version: `V ${rawVersion}` } : {}),
      ...(minAndroidRaw ? { minAndroid: `Android ${minAndroidRaw}+`, size: `Android ${minAndroidRaw}+` } : {}),
      ...(rawDownloads ? { downloads: `${rawDownloads} Downloads` } : {}),
      rating: ratingRaw,
      ratingCount: ratingCountRaw ? `${ratingCountRaw} reviews` : "On Google Play",
      ...(shortDesc ? { description: shortDesc } : {}),
      ...(fullDesc ? { fullDescription: fullDesc } : {}),
      ...(extractedFeatures.length > 0 ? { features: extractedFeatures } : {}),
      ...(icon ? { image: icon } : {}),
      ...(bannerImage ? { bannerImage } : {}),
      ...(screenshots.length > 0 ? { screenshots } : {}),
      ...(developer ? { developer } : {}),
      ...(contentRating ? { contentRating } : {}),
      ...(releasedOn ? { releasedOn } : {}),
      ...(updatedOn ? { updatedOn } : {}),
      ...(whatsNew ? { whatsNew } : {}),
      ...(privacyPolicy ? { privacyPolicy } : {}),
      containsAds,
      liveSynced: true,
    };
  } catch {
    return null;
  }
}

function mergeProjectWithLivePlayData(project, liveData) {
  if (!liveData) return project;

  const merged = {
    ...project,
    ...liveData,
    features:
      liveData.features && liveData.features.length > 0
        ? liveData.features
        : project.features,
    screenshots:
      liveData.screenshots && liveData.screenshots.length > 0
        ? liveData.screenshots
        : project.screenshots,
  };

  // Keep version history synced with the live Play Store latest release
  if (liveData.version) {
    const existingOlder = Array.isArray(project.olderVersions) ? project.olderVersions : [];
    const normalizedLiveVersion = liveData.version.toLowerCase().replace(/\s+/g, "");
    const filteredOlder = existingOlder.filter(
      (item) => item.version.toLowerCase().replace(/\s+/g, "") !== normalizedLiveVersion
    );

    merged.olderVersions = [
      {
        version: liveData.version,
        date: liveData.updatedOn || liveData.releasedOn || "Latest",
        size: liveData.minAndroid || project.size || "Google Play",
        notes: liveData.whatsNew || "Latest release on Google Play Store",
      },
      ...filteredOlder,
    ];
  }

  return merged;
}

export async function getLiveFeaturedProjects() {
  const results = await Promise.allSettled(
    featuredProjects.map(async (project) => {
      if (!project.playStoreId) return project;
      const liveData = await fetchPlayStoreApp(project.playStoreId);
      return mergeProjectWithLivePlayData(project, liveData);
    })
  );

  return results.map((res, idx) =>
    res.status === "fulfilled" ? res.value : featuredProjects[idx]
  );
}

export async function getLiveAllProjects() {
  const liveFeatured = await getLiveFeaturedProjects();
  return [...liveFeatured, ...additionalProjects];
}

export async function getLiveProjectBySlug(slug) {
  const match =
    featuredProjects.find((p) => p.slug.toLowerCase() === slug.toLowerCase()) ||
    additionalProjects.find((p) => p.slug.toLowerCase() === slug.toLowerCase()) ||
    null;

  if (!match) return null;
  if (!match.playStoreId) return match;

  const liveData = await fetchPlayStoreApp(match.playStoreId);
  return mergeProjectWithLivePlayData(match, liveData);
}
