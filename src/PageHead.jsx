import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { pageMetadata } from "./seo";

export default function PageHead() {
  const { pathname } = useLocation();
  const page = pageMetadata(pathname);
  if (!page) {
    return (
      <Helmet>
        <title>Page not found | Temitope Olaniyan</title>
        <meta name="robots" content="noindex" />
      </Helmet>
    );
  }

  const { title, description, url, image, schema } = page;
  const isArticle = ["BlogPosting", "Article"].includes(schema["@type"]);
  const imageAlt = page.imageAlt ?? (isArticle ? title : "Temitope Olaniyan");
  const jsonLd = JSON.stringify({ "@context": "https://schema.org", ...schema });

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="author" content="Temitope Adedayo Olaniyan" />
      <link rel="canonical" href={url} />
      {schema["@type"] === "Person" && <link rel="preload" as="image" href="/hero.jpeg" />}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={isArticle ? "article" : "website"} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:alt" content={imageAlt} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={imageAlt} />
      <script type="application/ld+json">{jsonLd.replaceAll("<", "\\u003c")}</script>
    </Helmet>
  );
}
