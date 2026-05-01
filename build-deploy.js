/**
 * Builds ./deploy/ with CSS + JS inlined into each page HTML.
 * Upload the *contents* of deploy/ to Cloudflare Pages (all files together).
 */
const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const root = __dirname;
const outDir = path.join(root, "deploy");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
const js = fs.readFileSync(path.join(root, "script.js"), "utf8");

/** Keep root HTML inline bundles in sync with styles.css + script.js before copying to deploy. */
function syncSourceHtmlBundles(rootDir, cssText, jsText) {
  const pages = ["index.html", "shop.html", "about.html", "contact.html"];
  pages.forEach(function (name) {
    const p = path.join(rootDir, name);
    if (!fs.existsSync(p)) return;
    let html = fs.readFileSync(p, "utf8");
    const s0 = html.indexOf("<style>");
    const s1 = html.indexOf("</style>");
    if (s0 !== -1 && s1 !== -1) {
      html = html.slice(0, s0 + "<style>".length) + "\n" + cssText + "\n" + html.slice(s1);
    }
    const marker = "EURO PERFORMANCE HAUS — script.js";
    const jIdx = html.indexOf(marker);
    if (jIdx === -1) {
      console.warn("script.js banner not found in:", name);
    } else {
      const j0 = html.lastIndexOf("<script>", jIdx);
      let j1 = html.indexOf("</script>\n</body>", jIdx);
      if (j1 === -1) j1 = html.indexOf("</script>\r\n</body>", jIdx);
      if (j0 !== -1 && j1 !== -1) {
        html = html.slice(0, j0) + "<script>\n" + jsText + "\n" + html.slice(j1);
      } else {
        console.warn("script block end not found:", name);
      }
    }
    fs.writeFileSync(p, html);
    console.log("Synced styles+script into", name);
  });
}

syncSourceHtmlBundles(root, css, js);

function inlinePage(name) {
  const srcPath = path.join(root, name);
  if (!fs.existsSync(srcPath)) return;
  let html = fs.readFileSync(srcPath, "utf8");
  if (!html.includes('href="styles.css"') || !html.includes('<script src="script.js"></script>')) {
    console.warn("Skip (no assets to inline):", name);
    fs.copyFileSync(srcPath, path.join(outDir, name));
    return;
  }
  html = html.replace(
    '<link rel="stylesheet" href="styles.css">',
    "<style>\n" + css + "\n</style>"
  );
  html = html.replace(
    '<script src="script.js"></script>',
    "<script>\n" + js + "\n</script>"
  );
  fs.writeFileSync(path.join(outDir, name), html);
  console.log("Built:", name);
}

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

["index.html", "shop.html", "about.html", "contact.html"].forEach(inlinePage);

["velox-steer.html", "velox-steer-cloudflare.html"].forEach(function (f) {
  const p = path.join(root, f);
  if (fs.existsSync(p)) fs.copyFileSync(p, path.join(outDir, f));
});

function copyDirIfExists(rel) {
  const src = path.join(root, rel);
  const dest = path.join(outDir, rel);
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.cpSync(src, dest, { recursive: true });
  console.log("Copied:", rel);
}

["styles.css", "script.js", "config.js"].forEach(function (f) {
  const p = path.join(root, f);
  if (fs.existsSync(p)) fs.copyFileSync(p, path.join(outDir, f));
});
copyDirIfExists("images");

const catalogSrc = path.join(root, "cloudflare-worker", "stripe-catalog.json");
const catalogOut = path.join(outDir, "stripe-catalog.json");
if (fs.existsSync(catalogSrc)) {
  fs.copyFileSync(catalogSrc, catalogOut);
  console.log("Copied: stripe-catalog.json (Gus catalog brain — ship with site)");
} else {
  console.error("");
  console.error("BUILD FAILED: cloudflare-worker/stripe-catalog.json missing (required for Gus).");
  process.exit(1);
}

const BRAND_LOGO_REL = path.join("images", "euro-performance-haus-brand-logo.png");
const brandLogoOut = path.join(outDir, BRAND_LOGO_REL);
if (!fs.existsSync(brandLogoOut)) {
  console.error("");
  console.error("BUILD FAILED: Brand logo PNG is missing from the bundle.");
  console.error("Expected:", brandLogoOut);
  console.error("Put the file at:", path.join(root, BRAND_LOGO_REL));
  process.exit(1);
}
const brandLogoBytes = fs.statSync(brandLogoOut).size;
console.log("OK: Brand logo in bundle:", BRAND_LOGO_REL, "(" + brandLogoBytes + " bytes)");

/** Single Cloudflare upload artifact — dated + distinctive so it’s obvious in Finder / Downloads. */
const stamp = new Date().toISOString().slice(0, 10);
const zipName =
  "Euro-Performance-Haus---CLOUDFLARE-UPLOAD---" +
  stamp +
  "---FULL-SITE-plus-LOGO-plus-GUS.zip";
const zipPath = path.join(root, zipName);
const legacyZipNames = [
  "Euro-Performance-Haus-Cloudflare-FULL-SITE.zip",
  "Euro-Performance-Haus-CLOUDFLARE-ONE-ZIP-DEPLOY-includes-BRAND-LOGO.zip",
  "Euro-Performance-Haus---DRAG-THIS-TO-CLOUDFLARE---one-ZIP-full-site-plus-LOGO.zip"
];

fs.writeFileSync(
  path.join(outDir, "CLOUDFLARE-MUST-UPLOAD-WITH-INDEX.txt"),
  [
    "================================================================",
    "  EURO PERFORMANCE HAUS — read this before uploading",
    "================================================================",
    "",
    "HEADER + FOOTER LOGO FILE (required or logos show broken):",
    "",
    "   " + BRAND_LOGO_REL.replace(/\\/g, "/"),
    "",
    "Expected size: roughly 200–250 KB. If you deploy without this file, you will not see the logo.",
    "",
    "HOW TO UPLOAD (pick one):",
    "",
    "  1) Drag THIS ONE ZIP from the project folder into Cloudflare Pages:",
    "       " + zipName,
    "     (Cloudflare accepts the zip as-is — you do not need to unzip first.)",
    "",
    "  2) OR upload the ENTIRE contents of the deploy/ folder:",
    "     index.html, shop.html, about.html, contact.html, config.js, stripe-catalog.json,",
    "     AND the whole images/ folder (all files inside it).",
    "     Do NOT upload only index.html.",
    "",
    "AFTER DEPLOY — test the logo URL in your browser (replace with your real domain):",
    "",
    "   https://YOUR-PROJECT.pages.dev/" + BRAND_LOGO_REL.replace(/\\/g, "/"),
    "",
    "You should see the PNG image. If you see 404, the images folder did not upload.",
    "",
    "If you use Git-connected Pages: commit and push:",
    "   " + BRAND_LOGO_REL.replace(/\\/g, "/"),
    "",
    "================================================================",
    "",
  ].join("\n")
);

fs.writeFileSync(
  path.join(outDir, "READ-FIRST.txt"),
  [
    "EURO PERFORMANCE HAUS — Cloudflare Pages (full site bundle)",
    "",
    ">>> OPEN: CLOUDFLARE-MUST-UPLOAD-WITH-INDEX.txt (logo + upload checklist)",
    "",
    "UPLOAD: use this ONE zip in the parent folder (same folder as deploy/):",
    "   " + zipName,
    "   OR upload every file and folder from THIS directory together (not only index.html).",
    "",
    "Cloudflare: Workers & Pages → Create → Pages → Upload assets.",
    "Build command: (empty)    Output directory: /",
    "",
    "YOUR PUBLIC LINK (you choose the name when creating the project):",
    "   https://YOUR-PROJECT-NAME.pages.dev/",
    "Example project name euro-performance-haus-eu → https://euro-performance-haus-eu.pages.dev/",
    "",
    "Photos: https://images.unsplash.com (needs internet).",
    "Fonts: Google Fonts (needs internet).",
    "",
    "Entry pages: index.html  |  velox-steer.html (redirects to home)",
    "",
  ].join("\n")
);

legacyZipNames.forEach(function (name) {
  try {
    fs.unlinkSync(path.join(root, name));
  } catch (e) {}
});
try {
  fs.unlinkSync(zipPath);
} catch (e) {}
execSync(`cd "${outDir}" && zip -q -r "${zipPath}" .`);
console.log("Zip (upload this ONE file to Cloudflare):", zipPath);

const pastePath = path.join(root, "DEPLOY-COPY-PASTE.txt");
fs.writeFileSync(
  pastePath,
  [
    "EURO PERFORMANCE HAUS — copy/paste for Cloudflare",
    "",
    "1) ZIP TO UPLOAD (single file — drag into Cloudflare Pages → Upload assets):",
    zipPath,
    "",
    "   Filename: " + zipName,
    "",
    "   After unzipping locally you MUST see: images/euro-performance-haus-brand-logo.png",
    "",
    "2) FOLDER ALTERNATIVE (upload all files inside this folder, same level as index.html):",
    outDir + path.sep,
    "",
    "3) YOUR LIVE SITE URL — Cloudflare creates this after deploy.",
    "   When you create the Pages project, pick a unique project name.",
    "   Then your default link is exactly:",
    "   https://<that-project-name>.pages.dev/",
    "",
    "   Examples (replace with the name YOU typed in Cloudflare):",
    "   https://euro-performance-haus-eu.pages.dev/",
    "   https://euro-performance-haus-store.pages.dev/",
    "",
    "4) Custom domain (optional): Cloudflare Pages → your project → Custom domains.",
    "",
  ].join("\n")
);
console.log("Copy/paste helper:", pastePath);
console.log("Done. Output:", outDir);
