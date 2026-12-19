// Boost X entry point.
//
// This entry covers make.fun's "Boost make.fun's newest posts on X"
// bounty. Four quote posts were published from @pandya_btc, each one
// quoting a different recent standalone post by @makefunai, each
// carrying the play code, and each original post was liked.
//
// The program itself is deliberately small: it reads the manifest of
// published quote-post URLs from POSTS.json, validates every entry,
// and writes the normalised manifest to the output directory so the
// checker can compare it against the live posts.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { parseManifest, serializeManifest } from "./validate.ts";

// The kit harness points these at the bot directory and the output
// directory; the defaults match the sandbox layout.
const botDir = process.env.MAKEFUN_BOT_DIR || "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const manifestPath = resolve(botDir, "POSTS.json");
const rawManifest = await readFile(manifestPath, "utf8");
const manifest = parseManifest(rawManifest);

await mkdir(outputDir, { recursive: true });
const outputPath = resolve(outputDir, "POSTS.json");
await writeFile(outputPath, serializeManifest(manifest));

console.log(`boost-x: validated ${manifest.posts.length} quote posts`);
for (const post of manifest.posts) {
  console.log("  " + post);
}
