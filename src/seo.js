import { blogPosts, CONTACT, HERO_ROLE } from "./content";

export const siteOrigin = "https://olaniyan-temitope-portfolio.vercel.app";
const author = {
  "@type": "Person",
  name: "Temitope Adedayo Olaniyan",
  url: siteOrigin + "/",
};
const portrait = siteOrigin + "/hero.jpeg";
const blogTitle = "AI & Software Engineering Blog | Temitope Olaniyan";
const blogDescription =
  "Temitope Olaniyan writes about building AI products, designing APIs, and shipping web and mobile apps, with examples from his projects.";

export function pageMetadata(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  const url = siteOrigin + path;

  if (path === "/") {
    return {
      url,
      title: `Temitope Olaniyan | ${HERO_ROLE} in Lagos, Nigeria`,
      description: "Temitope Olaniyan is an AI engineer in Lagos, Nigeria. Explore his work in retrieval-augmented generation, real-time voice, and AI-powered software.",
      image: portrait,
      schema: {
        ...author,
        image: portrait,
        jobTitle: HERO_ROLE,
        email: "mailto:" + CONTACT.email,
        telephone: CONTACT.phoneNo.replaceAll(" ", ""),
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lagos",
          addressCountry: "NG",
        },
        sameAs: [
          "https://github.com/olat69",
          "https://www.linkedin.com/in/temitope-olaniyan",
        ],
        knowsAbout: [
          "Full-stack engineering", "Artificial intelligence", "AI product engineering",
          "Retrieval-augmented generation", "LLM orchestration", "React", "React Native",
          "FastAPI", "NestJS", "OpenAI", "Anthropic", "LangChain",
        ],
      },
    };
  }

  if (path === "/blog") {
    return {
      url,
      title: blogTitle,
      description: blogDescription,
      image: portrait,
      schema: {
        "@type": "Blog",
        name: blogTitle,
        description: blogDescription,
        url,
        author,
        blogPost: blogPosts.map((post) => ({
          "@type": "BlogPosting",
          headline: post.title,
          url: `${url}/${post.slug}`,
        })),
      },
    };
  }

  const post = blogPosts.find(({ slug }) => path === `/blog/${slug}`);
  if (!post) return null;

  const image = post.hero ? new URL(post.hero, siteOrigin).href : portrait;
  return {
    url,
    title: post.title,
    description: post.excerpt,
    image,
    schema: {
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      author,
      image,
      url,
      mainEntityOfPage: url,
    },
  };
}
