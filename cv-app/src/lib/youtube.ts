import channel from "@/data/youtube-channel.json";
import snapshot from "@/data/youtube-videos.json";

export type YouTubeCategory =
  | "ia"
  | "programacion"
  | "agentes"
  | "arquitectura"
  | "herramientas"
  | "otros";

export interface YouTubeVideo {
  id: string;
  title: string;
  description: string;
  publishedAt: string;
  thumbnailUrl: string;
  category: YouTubeCategory;
}

export interface YouTubeContent {
  channelUrl: string | null;
  channelId: string | null;
  uploadsPlaylistId: string | null;
  videos: YouTubeVideo[];
  updatedAt: string | null;
  status: "ready" | "unconfigured" | "unavailable";
}

const CHANNEL_ID = /^UC[A-Za-z0-9_-]{22}$/;
const VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;
const PLAYLIST_ID = /^(?:UU|UULF|UUSH|PL)[A-Za-z0-9_-]{10,64}$/;
const categories: readonly string[] = [
  "ia", "programacion", "agentes", "arquitectura", "herramientas", "otros",
];

function safeChannelUrl(value: unknown, channelId: string): string {
  if (typeof value === "string") {
    try {
      const url = new URL(value);
      if (
        url.protocol === "https:" &&
        ["youtube.com", "www.youtube.com"].includes(url.hostname) &&
        !url.username && !url.password && !url.port &&
        (url.pathname === `/channel/${channelId}` || /^\/@[^/]+\/?$/.test(url.pathname))
      ) {
        return `${url.origin}${url.pathname.replace(/\/$/, "")}`;
      }
    } catch { /* Fall back to the canonical public channel URL. */ }
  }
  return `https://www.youtube.com/channel/${channelId}`;
}

/** Build-generated public data only. This module does not contact YouTube. */
export function getYouTubeContent(): YouTubeContent {
  const channelId = typeof channel.channelId === "string" && CHANNEL_ID.test(channel.channelId)
    ? channel.channelId
    : null;
  if (!channelId) {
    return {
      channelUrl: null, channelId: null, uploadsPlaylistId: null,
      videos: [], updatedAt: null, status: "unconfigured",
    };
  }

  const configured: YouTubeContent = {
    channelId,
    channelUrl: safeChannelUrl(channel.channelUrl, channelId),
    uploadsPlaylistId: typeof channel.uploadsPlaylistId === "string" && PLAYLIST_ID.test(channel.uploadsPlaylistId)
      ? channel.uploadsPlaylistId
      : null,
    videos: [], updatedAt: null, status: "unavailable",
  };

  // A changed channel must never display the previous channel's cached videos.
  if (snapshot.schemaVersion !== 1 || snapshot.channelId !== channelId) return configured;
  const rawVideos: unknown[] = Array.isArray(snapshot.videos) ? snapshot.videos : [];
  const seen = new Set<string>();
  const videos: YouTubeVideo[] = [];
  for (const raw of rawVideos) {
    if (!raw || typeof raw !== "object") continue;
    const video = raw as Record<string, unknown>;
    if (
      typeof video.id !== "string" || !VIDEO_ID.test(video.id) || seen.has(video.id) ||
      typeof video.title !== "string" || !video.title.trim() ||
      typeof video.description !== "string" ||
      typeof video.publishedAt !== "string" || !Number.isFinite(Date.parse(video.publishedAt))
    ) continue;
    seen.add(video.id);
    videos.push({
      id: video.id,
      title: video.title.slice(0, 300),
      description: video.description.slice(0, 5000),
      publishedAt: video.publishedAt,
      // Do not trust a cached URL or render a third-party host from feed markup.
      thumbnailUrl: `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`,
      category: typeof video.category === "string" && categories.includes(video.category)
        ? video.category as YouTubeCategory
        : "otros",
    });
    if (videos.length === 15) break;
  }

  return {
    ...configured,
    videos,
    updatedAt: typeof snapshot.updatedAt === "string" && Number.isFinite(Date.parse(snapshot.updatedAt))
      ? snapshot.updatedAt
      : null,
    status: snapshot.status === "ready" ? "ready" : "unavailable",
  };
}
