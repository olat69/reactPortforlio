import { mkdir, readFile, writeFile } from "node:fs/promises";
import { renderToString } from "react-dom/server";
import { HelmetProvider } from "react-helmet-async";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import { blogPosts } from "./content";
import { siteOrigin } from "./seo";

const paths = new Set(["/", "/blog"]);
for (const { slug } of blogPosts) {
  const path = `/blog/${slug}`;
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || paths.has(path)) {
    throw new Error(`Invalid or duplicate blog slug: ${slug}`);
  }
  paths.add(path);
}

function renderPage(template, path) {
  const context = {};
  const content = renderToString(
    <HelmetProvider context={context}>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </HelmetProvider>,
  );
  const { title, meta, link, script } = context.helmet;
  return template
    .replace("<!--page-head-->", () => [title, meta, link, script].join("\n    "))
    .replace("<!--page-content-->", () => content);
}

async function prerender() {
  const template = await readFile("dist/index.html", "utf8");
  await mkdir("dist/blog", { recursive: true });
  for (const path of [...paths, "/404"]) {
    const filename = path === "/" ? "/index" : path;
    await writeFile(`dist${filename}.html`, renderPage(template, path));
  }

  const entries = [...paths].map((path) => `  <url><loc>${siteOrigin}${path}</loc></url>`);
  await writeFile("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join("\n")}
</urlset>
`);
  await writeFile("dist/robots.txt", `User-agent: *
Allow: /

Sitemap: ${siteOrigin}/sitemap.xml
`);
  console.log(`Generated ${paths.size} pages, 404.html, sitemap.xml and robots.txt`);
}

await prerender();
