import { existsSync, readFileSync } from "node:fs";

const source = readFileSync("src/constants/assets.ts", "utf8");
const paths = [...source.matchAll(/"(\/assets\/[^"?]+)"/g)].map(
  ([, path]) => path,
);
const missing = paths.filter((path) => !existsSync(`public${path}`));

// Full-size project screenshots are served from AVIF twins of the WebP
// masters (see getProjectPreviewPath in src/constants/assets.ts), and
// gallery tiles from AVIF thumbs derived from the same masters.
for (const path of paths) {
  if (path.endsWith(".webp") && path.includes("/omnora-authoring/")) {
    const twin = path.replace(/\.webp$/, ".avif");
    if (!existsSync(`public${twin}`)) {
      missing.push(`${twin} (AVIF twin of ${path})`);
    }

    const filename = path.split("/").at(-1);
    const thumb = `/assets/images/projects/omnora-authoring/thumbs/${filename.replace(/\.webp$/, ".avif")}`;
    if (!existsSync(`public${thumb}`)) {
      missing.push(`${thumb} (thumbnail of ${path})`);
    }
  }
}

if (missing.length > 0) {
  console.error(`Missing public assets:\n${missing.join("\n")}`);
  process.exitCode = 1;
} else {
  console.log(`Verified ${paths.length} referenced public assets.`);
}
