import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const CHANNEL_ID =
  process.env.YOUTUBE_CHANNEL_ID?.trim() || "UCnj8dSu_iuyPJ7o3Z0pIddg";
const FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(
  CHANNEL_ID
)}`;
const MAX_VIDEOS = 5;

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const OUTPUT_PATH = resolve(__dirname, "../src/data/youtubeVideos.json");

function decodeXmlEntities(value) {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) =>
      String.fromCodePoint(Number.parseInt(hex, 16))
    )
    .replace(/&#(\d+);/g, (_, dec) =>
      String.fromCodePoint(Number.parseInt(dec, 10))
    )
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .trim();
}

function extractTag(block, tagName) {
  const escaped = tagName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = block.match(new RegExp(`<${escaped}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${escaped}>`));
  return match ? decodeXmlEntities(match[1]) : "";
}

function extractAttr(block, tagName, attrName) {
  const escapedTag = tagName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const escapedAttr = attrName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = block.match(
    new RegExp(`<${escapedTag}[^>]*\\s${escapedAttr}=["']([^"']+)["'][^>]*\\/?>`)
  );
  return match ? decodeXmlEntities(match[1]) : "";
}

function parseEntries(xmlText) {
  const entryMatches = xmlText.match(/<entry>[\s\S]*?<\/entry>/g) ?? [];
  const videos = [];

  for (const entry of entryMatches) {
    const id = extractTag(entry, "yt:videoId");
    const title = extractTag(entry, "title");
    const publishedAt = extractTag(entry, "published");
    const thumbnailAttr = extractAttr(entry, "media:thumbnail", "url");
    const linkHref = extractAttr(entry, "link", "href");

    if (!id || !title || !publishedAt) {
      continue;
    }

    videos.push({
      id,
      title,
      publishedAt,
      thumbnailUrl:
        thumbnailAttr || `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      url: linkHref || `https://www.youtube.com/watch?v=${id}`,
    });
  }

  videos.sort(
    (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt)
  );

  return videos.slice(0, MAX_VIDEOS);
}

async function main() {
  const response = await fetch(FEED_URL, {
    headers: {
      "User-Agent": "iswor-youtube-sync-bot/1.0",
      Accept: "application/atom+xml, application/xml, text/xml",
    },
    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) {
    throw new Error(
      `Failed to fetch YouTube RSS feed (${response.status} ${response.statusText})`
    );
  }

  const xmlText = await response.text();
  if (!xmlText.includes("<feed")) {
    throw new Error("Unexpected response from YouTube RSS endpoint.");
  }

  const latestVideos = parseEntries(xmlText);

  if (existsSync(OUTPUT_PATH)) {
    try {
      const existing = JSON.parse(readFileSync(OUTPUT_PATH, "utf8"));
      if (
        existing.channelId === CHANNEL_ID &&
        JSON.stringify(existing.videos) === JSON.stringify(latestVideos)
      ) {
        console.log(
          `No new uploads for ${CHANNEL_ID}; ${OUTPUT_PATH} is already up to date.`
        );
        return;
      }
    } catch {
      // Rewrite file cleanly if existing JSON is malformed
    }
  }

  const payload = {
    channelId: CHANNEL_ID,
    channelUrl: `https://www.youtube.com/channel/${CHANNEL_ID}`,
    updatedAt: new Date().toISOString(),
    videos: latestVideos,
  };

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  console.log(
    `Updated ${OUTPUT_PATH} with ${latestVideos.length} video(s) from ${CHANNEL_ID}.`
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
