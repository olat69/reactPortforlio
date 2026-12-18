import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";

const read = (path) => readFileSync("dist/" + path, "utf8");
const sitemap = read("sitemap.xml");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]));
const paths = urls.map((url) => url.pathname);
const expected = ["/", "/blog"];
for (const section of ["blog", "projects"]) {
  for (const file of readdirSync("dist/" + section)) {
    if (file.endsWith(".html")) expected.push(`/${section}/${file.slice(0, -5)}`);
  }
}
assert.deepEqual([...paths].sort(), expected.sort(), "Sitemap must list each public page once");

const origin = urls[0].origin;
const verificationFile = "googlef68515f8ec5dc4d6.html";
assert.equal(read(verificationFile).trim(), `google-site-verification: ${verificationFile}`);
assert.ok(!JSON.parse(readFileSync("vercel.json", "utf8")).cleanUrls,
  "Vercel cleanUrls redirects the Google verification file away from its .html URL");
assert.ok(read("robots.txt").includes(`Sitemap: ${origin}/sitemap.xml`));
assert.match(read("404.html"), /name="robots" content="noindex"/);
assert.doesNotMatch(read("404.html"), /rel="canonical"/);

const home = read("index.html");
const articles = expected.filter((path) => path.startsWith("/blog/")).map((path) => read(path.slice(1) + ".html"));
const titles = new Set();
const descriptions = new Set();
for (const { href, pathname } of urls) {
  const html = read(pathname === "/" ? "index.html" : pathname.slice(1) + ".html");
  const [head, body] = html.split("</head>");
  assert.equal(href, origin + pathname);
  assert.equal(head.match(/rel="canonical"/g)?.length, 1, pathname);
  assert.ok(head.includes(`rel="canonical" href="${href}"`), pathname);
  assert.ok(head.includes(`property="og:url" content="${href}"`), pathname);
  assert.doesNotMatch(head, /noindex/, pathname);
  assert.equal(body.match(/<h1\b/g)?.length, 1, pathname);
  const title = head.match(/<title[^>]*>([^<]+)<\/title>/)?.[1];
  const description = head.match(/name="description" content="([^"]+)"/)?.[1];
  assert.ok(title && !titles.has(title), `Missing or duplicate title on ${pathname}`);
  assert.ok(description && !descriptions.has(description), `Missing or duplicate description on ${pathname}`);
  titles.add(title);
  descriptions.add(description);

  const schema = JSON.parse(head.match(/type="application\/ld\+json">(.+?)<\/script>/s)?.[1]);
  assert.equal(schema.url, href);
  const isProject = pathname.startsWith("/projects/");
  const indexTypes = { "/": "Person", "/blog": "Blog" };
  const type = indexTypes[pathname] ?? (isProject ? "Article" : "BlogPosting");
  assert.equal(schema["@type"], type);
  if (isProject) {
    assert.equal(schema.about["@type"], "SoftwareApplication");
    assert.ok(schema.about.name && schema.author.name);
    assert.ok(head.includes('property="og:type" content="article"'));
    assert.ok(home.includes(`href="${pathname}"`), `Project missing from home: ${pathname}`);
    assert.match(body, /href="\/blog\/[a-z0-9-]+"/, pathname);
    assert.match(body, /href="\/projects\/[a-z0-9-]+"/, pathname);
    assert.ok(articles.some((html) => html.includes(`href="${pathname}"`)), `Missing article backlink to ${pathname}`);
  }
  const image = new URL(head.match(/property="og:image" content="([^"]+)"/)?.[1]);
  if (image.origin === origin) assert.ok(existsSync("dist" + image.pathname), image.href);

  for (const [, link] of body.matchAll(/<a\b[^>]* href="(\/[^"]*)"/g)) {
    const target = new URL(link, origin);
    assert.ok(paths.includes(target.pathname), `Broken link on ${pathname} to ${link}`);
  }
}
console.log(`SEO checks passed for ${paths.length} public pages and the 404 page.`);
