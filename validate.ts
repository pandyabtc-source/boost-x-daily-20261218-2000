// Validation helpers for the Boost X entry manifest.
//
// The bounty allows at most four boosted posts, so the manifest must
// hold between one and four entries. Every entry has to be an https
// status URL on x.com, and duplicates are rejected because quoting
// the same original twice would not count as separate boosts.
export interface PostManifest {
  posts: string[];
}

const STATUS_PATH = /^\/[^/]+\/status\/\d+\/?$/;

function checkPostUrl(post: unknown): string {
  if (typeof post !== "string") {
    throw new Error("post entry is not a string");
  }
  const url = new URL(post);
  const hostOk =
    url.hostname === "x.com" || url.hostname.endsWith(".x.com");
  const pathOk = STATUS_PATH.test(url.pathname);
  if (url.protocol !== "https:" || !hostOk || !pathOk) {
    throw new Error("not an X status url: " + post);
  }
  return post;
}

export function parseManifest(raw: string): PostManifest {
  const data = JSON.parse(raw);
  if (!Array.isArray(data.posts)) {
    throw new Error("POSTS.json must hold a posts array");
  }
  if (data.posts.length === 0 || data.posts.length > 4) {
    throw new Error("posts must contain between 1 and 4 entries");
  }
  const seen = new Set<string>();
  const posts: string[] = [];
  for (const entry of data.posts) {
    const post = checkPostUrl(entry);
    if (seen.has(post)) {
      throw new Error("duplicate post: " + post);
    }
    seen.add(post);
    posts.push(post);
  }
  return { posts };
}

export function serializeManifest(manifest: PostManifest): string {
  return JSON.stringify({ posts: manifest.posts }, null, 2) + "\n";
}
