// Downloads the files billysweeney.com loads into public/sites/billysweeney/.
// They belong to the site's owner (the Roobert font is a licensed typeface),
// so they are fetched locally on demand and kept out of git.
import { mkdir, stat, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ORIGIN = "https://billysweeney.com/assets/";
const OUT_DIR = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "sites", "billysweeney");

// source path under /assets/ -> expected content type
const ASSETS = {
  "fonts/Roobert-Medium.woff2": "font/woff2",
  "app/favicon-32x32.png": "image/png",
  "app/sharing-image-2400x2400.png": "image/png",
  "work/Billy-Sweeney-work-collage-shape.svg": "image/svg+xml",
  "work/Billy-Sweeney-work-collage-1440.jpg": "image/jpeg",
  "work/Billy-Sweeney-work-collage-2880.jpg": "image/jpeg",
  "work/Billy-Sweeney-work-collage-5760.jpg": "image/jpeg",
  "profile/Billy-Sweeney-1600x1600.jpg": "image/jpeg",
};

async function exists(path) {
  try {
    return (await stat(path)).size > 0;
  } catch {
    return false;
  }
}

let fetched = 0;
for (const [path, type] of Object.entries(ASSETS)) {
  const target = join(OUT_DIR, path);
  if (await exists(target)) continue;
  const response = await fetch(ORIGIN + path);
  const contentType = response.headers.get("content-type") ?? "";
  if (!response.ok || !contentType.startsWith(type)) {
    throw new Error(`Could not download ${ORIGIN + path}: ${response.status} ${contentType}`);
  }
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, Buffer.from(await response.arrayBuffer()));
  fetched += 1;
  console.log(`assets: ${path}`);
}
if (fetched > 0) console.log(`assets: downloaded ${fetched} file(s) to public/sites/billysweeney/`);
