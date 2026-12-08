import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

// JS/CSS budgets are measured after gzip: transfer size is what users pay
// for, and gzip bytes are stable across minifier implementations. The
// limits are ceilings with headroom over the 2026-12-08 baseline
// (≈121 kB gzip for the largest JS bundle, ≈13 kB for CSS); tightening or
// loosening them is a reviewed product decision (AC-016).
const limits = {
  jsGzip: 180_000,
  cssGzip: 20_000,
  image: 1_700_000,
  illustrationSvg: 1_700_000,
};
const failures = [];

function visit(directory) {
  for (const name of readdirSync(directory)) {
    const path = join(directory, name);
    const stat = statSync(path);
    if (stat.isDirectory()) {
      visit(path);
      continue;
    }

    const extension = name.split(".").at(-1);

    if (extension === "js" || extension === "css") {
      const limit = extension === "js" ? limits.jsGzip : limits.cssGzip;
      const size = gzipSync(readFileSync(path)).length;
      if (size > limit) {
        failures.push(`${path}: gzip ${size} > ${limit}`);
      }
      continue;
    }

    const limit =
      extension === "svg"
        ? limits.illustrationSvg
        : ["avif", "webp", "png", "jpg", "jpeg"].includes(extension)
          ? limits.image
          : undefined;
    if (limit && stat.size > limit)
      failures.push(`${path}: ${stat.size} > ${limit}`);
  }
}

visit("dist");
if (failures.length > 0) {
  console.error(`Asset budgets exceeded:\n${failures.join("\n")}`);
  process.exitCode = 1;
} else {
  console.log("All production assets are within their size budgets.");
}
