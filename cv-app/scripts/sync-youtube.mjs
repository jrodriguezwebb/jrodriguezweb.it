import { readFile, writeFile, rename } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { emptyContent, normalizeChannelConfig, synchronizeYouTube } from "./youtube-feed.mjs";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const configPath = resolve(projectRoot, "src/data/youtube-channel.json");
const snapshotPath = resolve(projectRoot, "src/data/youtube-videos.json");

async function readJson(path) {
  try { return JSON.parse(await readFile(path, "utf8")); }
  catch { return null; }
}

let content;
try {
  const config = normalizeChannelConfig(await readJson(configPath));
  const result = await synchronizeYouTube({ config, cache: await readJson(snapshotPath) });
  content = result.content;
  if (result.warning) console.warn(`[YouTube] ${result.warning}`);
  else if (!config) console.info("[YouTube] No channel configured; exporting an empty video section.");
  else console.info(`[YouTube] Synced ${content.videos.length} public video${content.videos.length === 1 ? "" : "s"}.`);
} catch {
  console.warn("[YouTube] Invalid public channel configuration; exporting without channel videos.");
  content = emptyContent();
}

// Atomic write prevents a concurrent dev/build reader from seeing partial JSON.
const temporaryPath = `${snapshotPath}.${process.pid}.tmp`;
await writeFile(temporaryPath, `${JSON.stringify(content, null, 2)}\n`, "utf8");
await rename(temporaryPath, snapshotPath);
