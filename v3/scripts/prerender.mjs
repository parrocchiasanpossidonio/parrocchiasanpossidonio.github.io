import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const v3Root = path.resolve(__dirname, "..");
const distDir = path.join(v3Root, "dist");
const ssrDir = path.join(v3Root, ".ssr-dist");
const ssrEntryPath = path.join(ssrDir, "entry-server.js");

function escapeAttr(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function escapeText(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function applySeoAndApp(template, seo, appHtml, jsonLd) {
  const canonicalUrl = `${seo.siteUrl}${seo.canonicalPath}`;
  const titleText = escapeText(seo.title);
  const titleAttr = escapeAttr(seo.title);
  const descAttr = escapeAttr(seo.description);
  const robotsAttr = escapeAttr(seo.robots);
  const canonicalAttr = escapeAttr(canonicalUrl);
  const jsonLdScript = `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>`;

  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${titleText}</title>`);
  html = html.replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/, `<meta name="description" content="${descAttr}" />`);
  html = html.replace(/<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/, `<meta name="robots" content="${robotsAttr}" />`);
  html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${canonicalAttr}" />`);
  html = html.replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${titleAttr}" />`);
  html = html.replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${descAttr}" />`);
  html = html.replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${canonicalAttr}" />`);
  html = html.replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${titleAttr}" />`);
  html = html.replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${descAttr}" />`);
  html = html.replace("<!--SEO_JSON_LD-->", jsonLdScript);
  html = html.replace('<div id="root"></div>', () => `<div id="root">${appHtml}</div>`);
  return html;
}

async function main() {
  const template = readFileSync(path.join(distDir, "index.html"), "utf-8");
  const ssr = await import(pathToFileURL(ssrEntryPath).href);
  const todayIso = process.env.BUILD_DATE || new Date().toISOString().slice(0, 10);

  for (const route of ssr.ROUTES_SEO) {
    const appHtml = ssr.renderRoute(route.path);
    const jsonLd = ssr.buildJsonLd(route.path, todayIso);
    const html = applySeoAndApp(template, { ...route, siteUrl: ssr.SITE_URL }, appHtml, jsonLd);

    const outPath =
      route.path === "/"
        ? path.join(distDir, "index.html")
        : path.join(distDir, route.path.replace(/^\/+/, ""), "index.html");
    mkdirSync(path.dirname(outPath), { recursive: true });
    writeFileSync(outPath, html, "utf-8");
  }

  // Pagina 404 dedicata per GitHub Pages
  const notFoundAppHtml = ssr.renderRoute("/404");
  const notFoundJsonLd = ssr.buildJsonLd("/404", todayIso);
  const notFoundHtml = applySeoAndApp(
    template,
    { ...ssr.NOT_FOUND_SEO, siteUrl: ssr.SITE_URL },
    notFoundAppHtml,
    notFoundJsonLd
  );
  writeFileSync(path.join(distDir, "404.html"), notFoundHtml, "utf-8");

  // Sitemap XML delle rotte canoniche
  const sitemapEntries = ssr.ROUTES_SEO.filter((r) => r.inSitemap)
    .map(
      (r) =>
        `  <url>\n    <loc>${escapeText(`${ssr.SITE_URL}${r.canonicalPath}`)}</loc>\n    <lastmod>${todayIso}</lastmod>\n  </url>`
    )
    .join("\n");
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>\n`;
  writeFileSync(path.join(distDir, "sitemap.xml"), sitemapXml, "utf-8");

  rmSync(ssrDir, { recursive: true, force: true });
  console.log(`Pre-renderizzate ${ssr.ROUTES_SEO.length} rotte + 404.html + sitemap.xml in ${distDir}`);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
