# Temitope Olaniyan’s portfolio

The [portfolio](https://olaniyan-temitope-portfolio.vercel.app/) uses React, Vite and React Router. Run `npm ci` to install dependencies and `npm run dev` for local editing.

## Check a release

```sh
npm run lint
npm run build
npm run check:seo
npm run preview
```

The production build renders the homepage, blog, articles and project case studies as HTML. React adds interactivity in the browser. Vercel runs `npm run build` and publishes `dist`. The intermediate rendering bundle in `dist-ssr` stays out of the deployment. Running only `vite build` skips page generation.

The SEO check reads the built files. It checks the sitemap against the generated pages, metadata, one main heading per page, structured data, local preview images, internal page links and the 404 page. Preview the production build to test direct links and inspect the initial HTML. The development server uses client rendering.

## Publish and maintain content

- Edit the portfolio title, description, profile data and production origin in [src/seo.js](src/seo.js). Keep the production origin free of a trailing slash. Use the same origin for previews so canonical links continue to point to the public site.
- Add articles to [src/content/blogPosts.js](src/content/blogPosts.js). Give each a unique ID, permanent lowercase hyphenated slug, title, descriptive excerpt, publication date in YYYY-MM-DD format, tags, reading time, image and trusted HTML content. Start article sections with `h2`. The template supplies the `h1`. Verify project claims and link to original sources for quotations and talks.
- For a case study, give the project in [projects.js](src/content/projects.js) a permanent `slug` and add a matching entry in [caseStudies.js](src/content/caseStudies.js). Include the headline, search summary, image description, engineering focus and sections. Use `articleSlug` for the related blog post and `relatedProject` for another case study. The homepage, article backlinks, project page, social preview, structured data and sitemap follow automatically. Keep claims specific to your contribution and label hypothetical examples.
- For projects without a case study, set `articleSlug` directly on the project to link to an existing post. A blog post can also link to another post through `relatedSlug`. Keep published URLs stable. If one changes, add a permanent redirect in [vercel.json](vercel.json) and update internal links.
- Every build regenerates article metadata, social previews, structured data, `robots.txt` and `sitemap.xml`. For a new standalone page, add its route to [App.jsx](src/App.jsx), metadata to [seo.js](src/seo.js), public path to [prerender.jsx](src/prerender.jsx) and expected output to [check-seo.mjs](scripts/check-seo.mjs).
- Keep the Google verification file in `public/` after verification. The blog and project pages use targeted redirects and rewrites in `vercel.json` so Google can fetch the exact `.html` filename directly. Enabling global `cleanUrls` would redirect that URL.

## After deployment

1. Check that [robots.txt](https://olaniyan-temitope-portfolio.vercel.app/robots.txt) is plain text and [sitemap.xml](https://olaniyan-temitope-portfolio.vercel.app/sitemap.xml) is XML. Open an article and a case study directly and inspect the page source for each title, canonical link and body. Verify an unknown URL returns HTTP 404.
2. In [Google Search Console](https://search.google.com/search-console), verify the URL-prefix property for `https://olaniyan-temitope-portfolio.vercel.app/`. If using HTML file verification, put Google's verification file in `public/`, deploy it and keep it there. [Submit the sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) once and check for processing errors.
3. Use [URL Inspection](https://support.google.com/webmasters/answer/9012289/) on the homepage and a representative article. Test the live URL and compare Google's selected canonical with the intended page after recrawling. Check article markup with the [Rich Results Test](https://search.google.com/test/rich-results).
4. Each month, review [search queries, impressions and clicks](https://support.google.com/webmasters/answer/10268906) by page. Check indexing exclusions, investigate unexpected duplicates and review mobile loading with [PageSpeed Insights](https://pagespeed.web.dev/). Update case studies with specific engineering decisions and measured results when available.
