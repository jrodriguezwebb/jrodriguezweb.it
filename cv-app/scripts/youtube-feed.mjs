import { XMLParser, XMLValidator } from "fast-xml-parser";

export const MAX_FEED_BYTES = 1024 * 1024;
export const MAX_VIDEOS = 15;
export const FEED_TIMEOUT_MS = 8000;
const CHANNEL_ID = /^UC[A-Za-z0-9_-]{22}$/;
const VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;
const PLAYLIST_ID = /^(?:UU|UULF|UUSH|PL)[A-Za-z0-9_-]{10,64}$/;

function feedError(code, httpStatus) {
  const error = new Error(code);
  error.code = code;
  if (Number.isInteger(httpStatus) && httpStatus >= 100 && httpStatus <= 599) error.httpStatus = httpStatus;
  return error;
}

function feedFailure(error, signal, source) {
  const name = error?.name;
  const knownCodes = ["http_error", "response_too_large", "empty_response", "invalid_feed"];
  let code;
  if (signal.aborted || name === "AbortError" || name === "TimeoutError") code = "timeout";
  else if (knownCodes.includes(error?.code)) code = error.code;
  else if (name === "TypeError") code = "network_error";
  else code = "feed_error";
  return {
    source,
    code,
    ...(Number.isInteger(error?.httpStatus) ? { httpStatus: error.httpStatus } : {}),
    ...(name === "AbortError" || name === "TimeoutError" || name === "TypeError" || name === "Error" ? { errorName: name } : {}),
  };
}

export function normalizeChannelConfig(raw) {
  if (!raw?.channelId) return null;
  if (typeof raw.channelId !== "string" || !CHANNEL_ID.test(raw.channelId)) {
    throw new Error("Invalid YouTube channel ID; use its public UC identifier.");
  }
  const channelId = raw.channelId;
  let channelUrl = `https://www.youtube.com/channel/${channelId}`;
  if (raw.channelUrl) {
    const url = new URL(raw.channelUrl);
    if (
      url.protocol !== "https:" || !["youtube.com", "www.youtube.com"].includes(url.hostname) ||
      url.username || url.password || url.port ||
      (url.pathname !== `/channel/${channelId}` && !/^\/@[^/]+\/?$/.test(url.pathname))
    ) throw new Error("Channel URL must be a public YouTube channel or verified handle URL.");
    channelUrl = `${url.origin}${url.pathname.replace(/\/$/, "")}`;
  }
  let uploadsPlaylistId = null;
  if (raw.uploadsPlaylistId) {
    if (typeof raw.uploadsPlaylistId !== "string" || !PLAYLIST_ID.test(raw.uploadsPlaylistId)) {
      throw new Error("Invalid public YouTube uploads playlist ID.");
    }
    uploadsPlaylistId = raw.uploadsPlaylistId;
  }
  return { channelId, channelUrl, uploadsPlaylistId };
}

export function classifyVideo(title, description = "") {
  const text = `${title} ${description}`.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
  if (/\bagentes?\b|\bagents?\b|\bagentic\b/.test(text)) return "agentes";
  if (/arquitectur|architectur|microservic|\bsolid\b/.test(text)) return "arquitectura";
  if (/\bia\b|\bai\b|inteligencia artificial|artificial intelligence|machine learning|\bllms?\b|\bmoe\b|chatgpt|\bmodelos? de lenguaje\b/.test(text)) return "ia";
  if (/herramient|\btools?\b|productividad|productivity|vscode|copilot|\bcursor\b/.test(text)) return "herramientas";
  if (/typescript|javascript|angular|\breact\b|node\.?js|python|programa|\bcoding\b|\bcode\b|development|desarrollo|frontend|backend|full.?stack/.test(text)) return "programacion";
  return "otros";
}

function normalizedDate(value) {
  if (typeof value !== "string") return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d{1,3})?(?:Z|[+-]\d{2}:\d{2})$/.exec(value);
  if (!match) return null;
  const [, y, m, d, h, min, sec] = match.map(Number);
  if (m < 1 || m > 12 || d < 1 || d > new Date(Date.UTC(y, m, 0)).getUTCDate() || h > 23 || min > 59 || sec > 59) return null;
  const milliseconds = Date.parse(value);
  return Number.isFinite(milliseconds) ? new Date(milliseconds).toISOString() : null;
}

function text(value) {
  return typeof value === "string" ? value.trim() : "";
}

export function parseYouTubeFeed(xml, channelId) {
  if (!CHANNEL_ID.test(channelId)) throw new Error("Invalid expected channel ID.");
  if (typeof xml !== "string" || new TextEncoder().encode(xml).byteLength > MAX_FEED_BYTES) throw new Error("Feed is too large or not text.");
  // YouTube Atom does not need a DTD. Reject entity declarations before parsing.
  if (/<!\s*(?:DOCTYPE|ENTITY)\b/i.test(xml)) throw new Error("DTD and entity declarations are not allowed.");
  if (XMLValidator.validate(xml) !== true) throw new Error("Invalid Atom XML.");
  const parser = new XMLParser({
    ignoreAttributes: true,
    removeNSPrefix: true,
    parseTagValue: false,
    trimValues: true,
    processEntities: true,
    htmlEntities: true,
  });
  const feed = parser.parse(xml)?.feed;
  // The actual public feed omits "UC" on its root channelId; entries retain it.
  const rootChannelId = text(feed?.channelId);
  if (!feed || typeof feed !== "object" || (rootChannelId !== channelId && rootChannelId !== channelId.slice(2))) {
    throw new Error("Feed does not belong to the configured channel.");
  }
  const entries = feed.entry ? (Array.isArray(feed.entry) ? feed.entry : [feed.entry]) : [];
  const seen = new Set();
  const videos = [];
  for (const entry of entries) {
    if (!entry || typeof entry !== "object" || text(entry.channelId) !== channelId) continue;
    const id = text(entry.videoId);
    const title = text(entry.title || entry.group?.title);
    const publishedAt = normalizedDate(entry.published);
    if (!VIDEO_ID.test(id) || !title || !publishedAt || seen.has(id)) continue;
    const description = text(entry.group?.description);
    seen.add(id);
    videos.push({
      id,
      title: title.slice(0, 300),
      description: description.slice(0, 5000),
      publishedAt,
      thumbnailUrl: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      category: classifyVideo(title, description),
    });
  }
  if (entries.length > 0 && videos.length === 0) throw new Error("Atom feed has no valid public video entries.");
  return videos.sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt)).slice(0, MAX_VIDEOS);
}

export function emptyContent(config = null, status = "unconfigured") {
  return {
    schemaVersion: 1,
    channelUrl: config?.channelUrl ?? null,
    channelId: config?.channelId ?? null,
    uploadsPlaylistId: config?.uploadsPlaylistId ?? null,
    videos: [],
    updatedAt: null,
    status,
  };
}

function validCache(cache, config) {
  if (
    !cache || cache.schemaVersion !== 1 || cache.channelId !== config.channelId ||
    !["ready", "unavailable"].includes(cache.status) || !normalizedDate(cache.updatedAt) ||
    !Array.isArray(cache.videos) || cache.videos.length > MAX_VIDEOS
  ) return null;
  const seen = new Set();
  const videos = [];
  for (const video of cache.videos) {
    if (
      !video || typeof video.id !== "string" || !VIDEO_ID.test(video.id) || seen.has(video.id) ||
      !text(video.title) || typeof video.description !== "string" || !normalizedDate(video.publishedAt)
    ) return null;
    seen.add(video.id);
    videos.push({
      id: video.id,
      title: video.title.slice(0, 300),
      description: video.description.slice(0, 5000),
      publishedAt: normalizedDate(video.publishedAt),
      thumbnailUrl: `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`,
      category: classifyVideo(video.title, video.description),
    });
  }
  return { videos, updatedAt: normalizedDate(cache.updatedAt) };
}

export function mergeYouTubeCaches(config, candidates = []) {
  if (!config || !Array.isArray(candidates)) return null;
  const validCandidates = candidates
    .map(candidate => ({ raw: candidate, normalized: validCache(candidate, config) }))
    .filter(candidate => candidate.normalized)
    .sort((a, b) => Date.parse(b.normalized.updatedAt) - Date.parse(a.normalized.updatedAt));
  if (validCandidates.length === 0) return null;

  const videosById = new Map();
  for (const { normalized } of validCandidates) {
    for (const video of normalized.videos) {
      if (!videosById.has(video.id)) videosById.set(video.id, video);
    }
  }
  const videos = [...videosById.values()]
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
    .slice(0, MAX_VIDEOS);
  const status = validCandidates.some(({ raw }) => raw.status === "ready") ? "ready" : "unavailable";
  return {
    ...emptyContent(config, status),
    videos,
    updatedAt: validCandidates[0].normalized.updatedAt,
  };
}

export async function readFeedResponse(response) {
  if (!response.ok) throw feedError("http_error", response.status);
  const length = Number(response.headers.get("content-length"));
  if (length > MAX_FEED_BYTES) throw feedError("response_too_large");
  if (!response.body) throw feedError("empty_response");
  const reader = response.body.getReader();
  const chunks = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_FEED_BYTES) {
        await reader.cancel();
        throw feedError("response_too_large");
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(bytes);
}

export async function synchronizeYouTube({ config, cache = null, fetchImpl = globalThis.fetch, now = new Date() }) {
  if (!config) return { content: emptyContent(), usedCache: false, warning: null };
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), FEED_TIMEOUT_MS);
  const sources = [{ name: "channel", parameter: "channel_id", id: config.channelId }];
  if (config.uploadsPlaylistId) {
    sources.push({ name: "uploads_playlist", parameter: "playlist_id", id: config.uploadsPlaylistId });
  }
  const failures = [];
  try {
    for (const source of sources) {
      try {
        const url = new URL("https://www.youtube.com/feeds/videos.xml");
        url.searchParams.set(source.parameter, source.id);
        const response = await fetchImpl(url, {
          signal: controller.signal,
          redirect: "manual",
          headers: { Accept: "application/atom+xml, application/xml;q=0.9" },
        });
        const xml = await readFeedResponse(response);
        let videos;
        try {
          videos = parseYouTubeFeed(xml, config.channelId);
        } catch {
          throw feedError("invalid_feed");
        }
        return {
          content: { ...emptyContent(config, "ready"), videos, updatedAt: now.toISOString() },
          usedCache: false,
          source: source.name,
          failures,
          warning: failures.length ? "Channel feed unavailable; uploads playlist feed succeeded." : null,
        };
      } catch (error) {
        failures.push(feedFailure(error, controller.signal, source.name));
        if (controller.signal.aborted) break;
      }
    }
    const previous = validCache(cache, config);
    return {
      content: { ...emptyContent(config, "unavailable"), ...(previous ?? {}) },
      usedCache: previous !== null,
      failures,
      warning: previous ? "Feed unavailable; keeping the last successful data for this channel." : "Feed unavailable; no cached videos are available for this channel.",
    };
  } finally {
    clearTimeout(timeout);
  }
}
