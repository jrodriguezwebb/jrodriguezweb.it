import { mergeYouTubeCaches, normalizeChannelConfig, synchronizeYouTube } from "../scripts/youtube-feed.mjs";
import channel from "../src/data/youtube-channel.json";
import snapshot from "../src/data/youtube-videos.json";

const config = normalizeChannelConfig(channel);
const freshForMs = 120_000;
const cacheLifetimeSeconds = 86_400;

function jsonResponse(content) {
  return new Response(JSON.stringify(content), {
    headers: {
      "Cache-Control": "no-store",
      "Content-Type": "application/json; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

function isCachePayload(value) {
  return Boolean(
    value &&
    typeof value === "object" &&
    Number.isFinite(Date.parse(value.checkedAt)) &&
    value.content &&
    value.content.schemaVersion === 1 &&
    value.content.channelId === config?.channelId &&
    Array.isArray(value.content.videos),
  );
}

async function getYouTubeContent(request) {
  const cache = caches.default;
  const requestUrl = new URL(request.url);
  const cacheKey = new Request(new URL("/__internal/youtube-videos-v2", requestUrl.origin));
  let previous = null;

  try {
    const stored = await cache.match(cacheKey);
    if (stored) {
      const payload = await stored.json();
      if (isCachePayload(payload)) {
        previous = payload;
        const age = Date.now() - Date.parse(payload.checkedAt);
        if (age >= 0 && age < freshForMs) return jsonResponse(payload.content);
      }
    }
  } catch {
    // A cache miss or malformed entry falls through to the validated feed path.
  }

  const result = await synchronizeYouTube({
    config,
    cache: mergeYouTubeCaches(config, [previous?.content, snapshot]),
  });
  if (result.failures?.length) {
    console.warn(JSON.stringify({
      event: result.content.status === "ready" ? "youtube_feed_fallback" : "youtube_feed_unavailable",
      channelId: config?.channelId ?? null,
      status: result.content.status,
      usedCache: result.usedCache,
      videoCount: result.content.videos.length,
      source: result.source ?? null,
      failures: result.failures,
    }));
  }
  const payload = {
    checkedAt: new Date().toISOString(),
    content: result.content,
  };

  try {
    await cache.put(
      cacheKey,
      new Response(JSON.stringify(payload), {
        headers: {
          "Cache-Control": `public, max-age=${cacheLifetimeSeconds}`,
          "Content-Type": "application/json; charset=utf-8",
        },
      }),
    );
  } catch {
    // The response remains available even when this data center cannot cache it.
  }

  return jsonResponse(result.content);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/youtube-videos") {
      if (request.method !== "GET") {
        return new Response("Method not allowed", {
          status: 405,
          headers: { Allow: "GET", "Cache-Control": "no-store" },
        });
      }
      return getYouTubeContent(request);
    }

    return env.ASSETS.fetch(request);
  },
};
