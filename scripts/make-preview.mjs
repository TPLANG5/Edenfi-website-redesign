// Builds the static export and rewrites root-absolute asset URLs to document-relative
// ones, so the exported site also works when served from a subpath.
import { execSync } from "node:child_process";
import { readFileSync, writeFileSync, rmSync, renameSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

execSync("npm run build", { stdio: "inherit" });

const OUT = "out";
const walk = (d) => readdirSync(d).flatMap((f) => {
  const p = join(d, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});

const depth = (p) => p.split("/").length - 2; // folders below out/
let changed = 0;
for (const f of walk(OUT)) {
  if (!/\.(html|js|css)$/.test(f)) continue;
  const up = f.endsWith(".css") ? "../".repeat(depth(f)) || "./" : "./";
  const before = readFileSync(f, "utf8");
  const after = before
    .replace(/url\(\/(?!\/)/g, `url(${up}`)
    .replace(/(["'])\/((?:logos|ill|cases)\/|[\w-]+\.(?:webp|svg|ico))/g, `$1./$2`)
    .replace(/href="\/"/g, 'href="#top"');
  if (after !== before) { writeFileSync(f, after); changed++; }
}

// The artifact host reserves the "_" prefix, so the asset folder is renamed.
renameSync(join(OUT, "_next"), join(OUT, "assets"));
for (const f of walk(OUT)) {
  if (!/\.(html|js|css)$/.test(f)) continue;
  const before = readFileSync(f, "utf8");
  const after = before
    .replace(/_next\/static/g, "assets/static")
    .replace(/_(buildManifest|ssgManifest|clientMiddlewareManifest)\.js/g, "$1.js");
  if (after !== before) writeFileSync(f, after);
}
for (const f of walk(OUT)) {
  const base = f.split("/").pop();
  if (/^_(buildManifest|ssgManifest|clientMiddlewareManifest)\.js$/.test(base)) {
    renameSync(f, f.replace(/\/_/, "/"));
  }
}

// Route payloads and the 404 page are not used by this single-page site.
for (const junk of readdirSync(OUT).filter((f) => f.endsWith(".txt") || f === "404.html" || f.startsWith("_not-found"))) {
  rmSync(join(OUT, junk), { recursive: true, force: true });
}
console.log(`rewrote ${changed} files`);
