// Boost-X entry runner.
//
// The scored artefact is POSTS.json: four public X posts, each quoting a
// different @makefunai post from this bounty's pool. This program's only job
// is to validate that list strictly and copy it, byte for byte, into the
// output directory the grader provides. It runs twice and must produce
// identical bytes both times, so it reads no clock, no randomness and no
// environment beyond the output path argument.

import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const postsPath = join(here, "POSTS.json");
const outDir = resolve(process.argv[2] ?? "/output");

function fail(message: string): never {
  console.error(`boost-x: ${message}`);
  process.exit(1);
}

if (!existsSync(postsPath)) fail("POSTS.json is missing from the repository root");

let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(postsPath, "utf8"));
} catch {
  fail("POSTS.json is not valid JSON");
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) fail("POSTS.json must hold a \"posts\" list");
if (posts.length < 1 || posts.length > 4) fail(`expected 1 to 4 posts, found ${posts.length}`);

const seen = new Set<string>();
let handle: string | null = null;
for (const post of posts) {
  if (typeof post !== "string") fail("every post entry must be a string URL");
  const match = /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d+)$/.exec(post);
  if (!match) fail(`not a canonical X post URL: ${post}`);
  // The bounty requires every post to come from one public X account.
  if (handle === null) handle = match[1].toLowerCase();
  else if (match[1].toLowerCase() !== handle) fail(`posts must share one handle, saw ${match[1]}`);
  if (seen.has(match[2])) fail(`duplicate post id: ${match[2]}`);
  seen.add(match[2]);
}

// Clear only the contents of the output directory; the directory itself is a
// mount point in the grading sandbox and must never be removed.
mkdirSync(outDir, { recursive: true });
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}

copyFileSync(postsPath, join(outDir, "POSTS.json"));
console.log(`boost-x: copied ${posts.length} post URLs to ${join(outDir, "POSTS.json")}`);
