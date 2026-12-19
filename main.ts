import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
const bot = process.env.MAKEFUN_BOT_DIR || "/bot";
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const raw = await readFile(resolve(bot, "POSTS.json"), "utf8");
const data = JSON.parse(raw);
if (!Array.isArray(data.posts) || data.posts.length === 0 || data.posts.length > 4) throw new Error("posts must be 1-4");
for (const p of data.posts) {
  const u = new URL(p);
  if (u.protocol !== "https:" || !/(^|\.)x\.com$/.test(u.hostname) || !/^\/[^/]+\/status\/\d+\/?$/.test(u.pathname)) throw new Error("bad post url " + p);
}
await mkdir(out, { recursive: true });
await writeFile(resolve(out, "POSTS.json"), JSON.stringify({ posts: data.posts }, null, 2) + "\n");
