// Validation helpers for the Boost X entry manifest.
// Rules: 1-4 entries, each an https x.com status URL, no duplicates.
export interface PostManifest {
  posts: string[];
}

export function parseManifest(raw: string): PostManifest {
  const data = JSON.parse(raw);
  if (!Array.isArray(data.posts)) {
    throw new Error("POSTS.json must hold a posts array");
  }
  if (data.posts.length === 0 || data.posts.length > 4) {
    throw new Error("posts must hold between 1 and 4 entries");
  }
  const seen = new Set<string>();
  for (const post of data.posts) {
    if (typeof post !== "string") throw new Error("post entry is not a string");
    const url = new URL(post);
    const hostOk = url.hostname === "x.com" || url.hostname.endsWith(".x.com");
    const pathOk = /^\/[^/]+\/status\/\d+\/?$/.test(url.pathname);
    if (url.protocol !== "https:" || !hostOk || !pathOk) {
      throw new Error("not an X status url: " + post);
    }
    if (seen.has(post)) throw new Error("duplicate post: " + post);
    seen.add(post);
  }
  return { posts: data.posts };
}

export function serializeManifest(manifest: PostManifest): string {
  return JSON.stringify({ posts: manifest.posts }, null, 2) + "\n";
}
