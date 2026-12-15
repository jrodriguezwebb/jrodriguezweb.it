import test from "node:test";
import assert from "node:assert/strict";
import {
  MAX_FEED_BYTES, MAX_VIDEOS, classifyVideo, emptyContent,
  mergeYouTubeCaches, normalizeChannelConfig, parseYouTubeFeed, readFeedResponse, synchronizeYouTube,
} from "../scripts/youtube-feed.mjs";

const CHANNEL = `UC${"A".repeat(22)}`;
const OTHER_CHANNEL = `UC${"B".repeat(22)}`;
const VIDEO = "a1234567890";
const SECOND_VIDEO = "b1234567890";
const DATE = "2026-01-02T10:00:00Z";
const config = normalizeChannelConfig({ channelId: CHANNEL });
const entry = ({ id = VIDEO, channelId = CHANNEL, title = "Inteligencia Artificial", date = DATE, description = "Un ejemplo de IA." } = {}) => `
  <entry><yt:videoId>${id}</yt:videoId><yt:channelId>${channelId}</yt:channelId>
  <title>${title}</title><published>${date}</published>
  <media:group><media:description>${description}</media:description>
  <media:thumbnail url="https://untrusted.example/tracker"/></media:group></entry>`;
const feed = (entries = entry(), channelId = CHANNEL) => `<?xml version="1.0"?>
  <feed xmlns="http://www.w3.org/2005/Atom" xmlns:yt="http://www.youtube.com/xml/schemas/2015" xmlns:media="http://search.yahoo.com/mrss/">
  <yt:channelId>${channelId}</yt:channelId>${entries}</feed>`;
const lastGood = () => ({ ...emptyContent(config, "ready"), videos: parseYouTubeFeed(feed(), CHANNEL), updatedAt: "2026-01-03T00:00:00.000Z" });

test("parses namespaces, XML entities and CDATA without trusting feed URLs", () => {
  const [video] = parseYouTubeFeed(feed(entry({
    title: "IA &amp; herramientas &#x1F680;",
    description: "<![CDATA[Use <code> & examples]]>",
  })), CHANNEL);
  assert.equal(video.title, "IA & herramientas 🚀");
  assert.equal(video.description, "Use <code> & examples");
  assert.equal(video.publishedAt, "2026-01-02T10:00:00.000Z");
  assert.equal(video.thumbnailUrl, `https://i.ytimg.com/vi/${VIDEO}/hqdefault.jpg`);
  assert.equal(video.category, "ia");
});

test("deduplicates, ignores invalid entries and sorts newest first", () => {
  const videos = parseYouTubeFeed(feed([
    entry(), entry(), entry({ id: "bad/id" }), entry({ id: "c1234567890", date: "2026-02-30T00:00:00Z" }),
    entry({ id: "d1234567890", channelId: OTHER_CHANNEL }),
    entry({ id: SECOND_VIDEO, title: "Agentes de IA", date: "2026-01-04T10:00:00+02:00" }),
  ].join("")), CHANNEL);
  assert.deepEqual(videos.map(video => video.id), [SECOND_VIDEO, VIDEO]);
  assert.equal(videos[0].publishedAt, "2026-01-04T08:00:00.000Z");
});

test("limits the exported feed to the latest fifteen videos", () => {
  const entries = Array.from({ length: 20 }, (_, i) => entry({
    id: `v${String(i).padStart(10, "0")}`, date: `2026-01-${String(i + 1).padStart(2, "0")}T10:00:00Z`,
  })).join("");
  const videos = parseYouTubeFeed(feed(entries), CHANNEL);
  assert.equal(videos.length, MAX_VIDEOS);
  assert.equal(videos[0].id, "v0000000019");
});

test("rejects malformed, oversized, foreign-channel and DTD/entity feeds", () => {
  for (const xml of [
    "<feed><entry></feed>",
    feed(entry(), OTHER_CHANNEL),
    `<!DOCTYPE feed [<!ENTITY xxe SYSTEM "file:///etc/passwd">]>${feed()}`,
    `<!ENTITY expanded "unsafe">${feed()}`,
    "x".repeat(MAX_FEED_BYTES + 1),
  ]) assert.throws(() => parseYouTubeFeed(xml, CHANNEL));
  assert.throws(() => parseYouTubeFeed(feed(entry({ date: "yesterday" })), CHANNEL));
});

test("a valid channel with no uploads stays empty instead of receiving placeholder videos", () => {
  assert.deepEqual(parseYouTubeFeed(feed(""), CHANNEL), []);
});

test("accepts YouTube's bare root channel key while requiring canonical entry ownership", () => {
  const actualShape = feed(entry(), CHANNEL.slice(2));
  assert.equal(parseYouTubeFeed(actualShape, CHANNEL)[0].id, VIDEO);
  assert.throws(() => parseYouTubeFeed(feed(entry(), OTHER_CHANNEL.slice(2)), CHANNEL));
});

test("configuration accepts only channel IDs and public YouTube channel URLs", () => {
  assert.equal(normalizeChannelConfig({}), null);
  assert.equal(config.channelUrl, `https://www.youtube.com/channel/${CHANNEL}`);
  assert.equal(normalizeChannelConfig({ channelId: CHANNEL, channelUrl: "https://www.youtube.com/@verifiedhandle" }).channelUrl, "https://www.youtube.com/@verifiedhandle");
  for (const raw of [
    { channelId: "not-a-channel" },
    { channelId: CHANNEL, channelUrl: "http://127.0.0.1/private" },
    { channelId: CHANNEL, channelUrl: "https://youtube.com.evil.example/@person" },
    { channelId: CHANNEL, channelUrl: "https://user:password@www.youtube.com/@person" },
    { channelId: CHANNEL, channelUrl: `https://www.youtube.com/channel/${OTHER_CHANNEL}` },
    { channelId: CHANNEL, uploadsPlaylistId: "../../private" },
  ]) assert.throws(() => normalizeChannelConfig(raw));
});

test("uses the fixed public feed endpoint and produces a dated successful snapshot", async () => {
  let request;
  const result = await synchronizeYouTube({
    config, now: new Date("2026-01-05T00:00:00Z"),
    fetchImpl: async (url, options) => {
      request = { url: url.toString(), options };
      return new Response(feed(), { headers: { "content-type": "application/atom+xml" } });
    },
  });
  assert.equal(request.url, `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL}`);
  assert.equal(request.options.redirect, "manual");
  assert.equal(result.content.status, "ready");
  assert.equal(result.content.updatedAt, "2026-01-05T00:00:00.000Z");
  assert.equal(result.content.videos.length, 1);
});

test("rejects redirects without following them", async () => {
  let requests = 0;
  const result = await synchronizeYouTube({
    config,
    fetchImpl: async (_url, options) => {
      requests++;
      assert.equal(options.redirect, "manual");
      return new Response(null, { status: 302, headers: { Location: "https://example.com/redirect" } });
    },
  });
  assert.equal(requests, 1);
  assert.equal(result.content.status, "unavailable");
  assert.deepEqual(result.failures, [{ source: "channel", code: "http_error", httpStatus: 302, errorName: "Error" }]);
});

test("network failure retains only the same channel's last successful cache", async () => {
  const cache = lastGood();
  cache.videos[0].thumbnailUrl = "https://untrusted.example/image";
  const failedFetch = async () => { throw new Error("offline"); };
  const result = await synchronizeYouTube({ config, cache, fetchImpl: failedFetch });
  assert.equal(result.content.status, "unavailable");
  assert.equal(result.usedCache, true);
  assert.equal(result.content.updatedAt, cache.updatedAt);
  assert.equal(result.content.videos[0].thumbnailUrl, `https://i.ytimg.com/vi/${VIDEO}/hqdefault.jpg`);
  const changedChannel = normalizeChannelConfig({ channelId: OTHER_CHANNEL });
  const changed = await synchronizeYouTube({ config: changedChannel, cache, fetchImpl: failedFetch });
  assert.equal(changed.usedCache, false);
  assert.deepEqual(changed.content.videos, []);
  assert.equal(changed.content.channelId, OTHER_CHANNEL);
});

test("merges validated cache and snapshot before fallback, deduplicating and retaining the newest videos", async () => {
  const cached = lastGood();
  const snapshot = {
    ...emptyContent(config, "ready"),
    videos: [
      ...parseYouTubeFeed(feed(entry({ id: SECOND_VIDEO, title: "Nuevo vídeo", date: "2026-01-04T10:00:00Z" })), CHANNEL),
      ...parseYouTubeFeed(feed(entry({ id: VIDEO, title: "Título actualizado", date: "2026-01-02T10:00:00Z" })), CHANNEL),
    ],
    updatedAt: "2026-01-05T00:00:00.000Z",
  };
  const merged = mergeYouTubeCaches(config, [cached, snapshot]);
  assert.deepEqual(merged.videos.map(video => video.id), [SECOND_VIDEO, VIDEO]);
  assert.equal(merged.videos[1].title, "Título actualizado");
  assert.equal(merged.updatedAt, snapshot.updatedAt);

  const failed = await synchronizeYouTube({ config, cache: merged, fetchImpl: async () => { throw new Error("offline"); } });
  assert.equal(failed.usedCache, true);
  assert.deepEqual(failed.content.videos.map(video => video.id), [SECOND_VIDEO, VIDEO]);
});

test("cache merge rejects foreign channels and keeps only the newest fifteen videos", () => {
  const makeVideo = (id, day) => ({
    id,
    title: `Video ${id}`,
    description: "",
    publishedAt: `2026-02-${String(day).padStart(2, "0")}T10:00:00.000Z`,
  });
  const older = {
    ...emptyContent(config, "ready"),
    videos: Array.from({ length: 10 }, (_, index) => makeVideo(`a${String(index).padStart(10, "0")}`, index + 1)),
    updatedAt: "2026-02-20T00:00:00.000Z",
  };
  const newer = {
    ...emptyContent(config, "ready"),
    videos: Array.from({ length: 10 }, (_, index) => makeVideo(`b${String(index).padStart(10, "0")}`, index + 11)),
    updatedAt: "2026-02-21T00:00:00.000Z",
  };
  const foreign = { ...newer, channelId: OTHER_CHANNEL };
  const merged = mergeYouTubeCaches(config, [older, foreign, newer]);
  assert.equal(merged.videos.length, MAX_VIDEOS);
  assert.equal(merged.videos[0].id, "b0000000009");
  assert.equal(merged.videos.at(-1).id, "a0000000005");
  assert.equal(mergeYouTubeCaches(config, [foreign]), null);
});

test("falls back to the configured uploads playlist and reports the failed channel feed safely", async () => {
  const playlistConfig = normalizeChannelConfig({ channelId: CHANNEL, uploadsPlaylistId: `UU${"A".repeat(22)}` });
  const requests = [];
  const result = await synchronizeYouTube({
    config: playlistConfig,
    fetchImpl: async (url) => {
      requests.push(url.toString());
      if (url.searchParams.has("channel_id")) return new Response("error", { status: 503 });
      return new Response(feed());
    },
  });
  assert.equal(requests.length, 2);
  assert.match(requests[0], /channel_id=/);
  assert.match(requests[1], /playlist_id=/);
  assert.equal(result.content.status, "ready");
  assert.equal(result.source, "uploads_playlist");
  assert.deepEqual(result.failures, [{ source: "channel", code: "http_error", httpStatus: 503, errorName: "Error" }]);
});

test("reports bounded failure codes while keeping the prior snapshot if all feed sources fail", async () => {
  const playlistConfig = normalizeChannelConfig({ channelId: CHANNEL, uploadsPlaylistId: `UU${"A".repeat(22)}` });
  const result = await synchronizeYouTube({
    config: playlistConfig,
    cache: lastGood(),
    fetchImpl: async () => { throw new TypeError("network unavailable; raw detail is not logged"); },
  });
  assert.equal(result.content.status, "unavailable");
  assert.equal(result.usedCache, true);
  assert.deepEqual(result.failures.map(({ source, code }) => ({ source, code })), [
    { source: "channel", code: "network_error" },
    { source: "uploads_playlist", code: "network_error" },
  ]);
  assert.equal(JSON.stringify(result.failures).includes("network unavailable"), false);
});

test("corrupted cache and a foreign feed never replace videos with invalid media", async () => {
  const cache = lastGood();
  cache.videos.push(cache.videos[0]);
  const corrupt = await synchronizeYouTube({ config, cache, fetchImpl: async () => new Response("error", { status: 503 }) });
  assert.equal(corrupt.usedCache, false);
  assert.deepEqual(corrupt.content.videos, []);
  const foreign = await synchronizeYouTube({ config, cache: lastGood(), fetchImpl: async () => new Response(feed(entry(), OTHER_CHANNEL)) });
  assert.equal(foreign.usedCache, true);
  assert.equal(foreign.content.videos[0].id, VIDEO);
});

test("unconfigured integration performs no network request", async () => {
  const result = await synchronizeYouTube({ config: null, fetchImpl: () => { throw new Error("must not run"); } });
  assert.equal(result.content.status, "unconfigured");
  assert.deepEqual(result.content.videos, []);
});

test("bounds both advertised and streamed response sizes", async () => {
  await assert.rejects(readFeedResponse(new Response("small", { headers: { "content-length": String(MAX_FEED_BYTES + 1) } })));
  await assert.rejects(readFeedResponse(new Response("x".repeat(MAX_FEED_BYTES + 1))));
});

test("category classification is conservative and gives specific topics precedence", () => {
  assert.equal(classifyVideo("Agentes de IA con TypeScript"), "agentes");
  assert.equal(classifyVideo("Arquitectura de microservicios con IA"), "arquitectura");
  assert.equal(classifyVideo("Modelos MoE"), "ia");
  assert.equal(classifyVideo("Herramientas para productividad"), "herramientas");
  assert.equal(classifyVideo("TypeScript sin rodeos"), "programacion");
  assert.equal(classifyVideo("Bienvenidos al canal"), "otros");
});
