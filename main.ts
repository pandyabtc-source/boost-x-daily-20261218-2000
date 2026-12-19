// Boost X entry: validate the four quote-post URLs and emit the manifest.
// The posts were published from @pandya_btc quoting @makefunai's newest
// standalone posts, each carrying the play code, originals liked.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { parseManifest, serializeManifest } from "./validate.ts";

const bot = process.env.MAKEFUN_BOT_DIR || "/bot";
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const raw = await readFile(resolve(bot, "POSTS.json"), "utf8");
const manifest = parseManifest(raw);

await mkdir(out, { recursive: true });
await writeFile(resolve(out, "POSTS.json"), serializeManifest(manifest));
console.log(`boost-x: ${manifest.posts.length} posts validated`);
for (const post of manifest.posts) console.log("  " + post);
