import { useParams, Link } from "react-router-dom";
import { Calendar, Clock } from "lucide-react";
import NotFound from "./NotFound";
import { blogPosts, caseStudies } from "../content";

const BlogDetail = () => {
  const { slug } = useParams();
  const blogPost = blogPosts.find((post) => post.slug === slug);

  if (!blogPost) return <NotFound />;

  const relatedProjects = caseStudies.filter((project) => project.articleSlug === slug);
  const related = blogPosts.find((post) => post.slug === blogPost.relatedSlug);

  return (
    <article className="pt-28 pb-12 px-5 max-w-3xl mx-auto">
      <Link
        to="/blog"
        className="text-sm text-[var(--color-text-muted)] mb-4 inline-block"
      >
        ← Back to blog
      </Link>

      {blogPost.hero && (
        <div className="h-56 mb-6 overflow-hidden rounded-lg">
          <img
            src={blogPost.hero}
            alt={blogPost.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <h1 className="text-2xl md:text-3xl font-bold mb-2">{blogPost.title}</h1>
      <p className="mb-2">
        By <Link to="/#about" className="underline">Temitope Olaniyan</Link>
      </p>
      <div className="flex items-center gap-4 text-sm text-[var(--color-text-muted)] mb-6">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4" />
          <time dateTime={blogPost.date}>
            {new Date(blogPost.date).toLocaleDateString("en-US", {
              timeZone: "UTC", dateStyle: "long",
            })}
          </time>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4" />
          {blogPost.readTime}
        </div>
      </div>

      <div
        className="type-body article-body"
        dangerouslySetInnerHTML={{ __html: blogPost.content }}
      />

      <div className="mt-12">
        <h2 className="text-lg font-semibold mb-3">Tags</h2>
        <div className="flex gap-2 flex-wrap">
          {blogPost.tags.map((t) => (
            <span
              key={t}
              className="text-xs px-2 py-1 border rounded text-[var(--color-text-muted)]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <nav className="related-reading" aria-label="Related reading">
        <h2 className="type-label">Related reading</h2>
        {relatedProjects.map((project) => (
          <Link key={project.slug} to={`/projects/${project.slug}`}>{project.headline}</Link>
        ))}
        {related && <Link to={`/blog/${related.slug}`}>{related.title}</Link>}
        <Link to="/#work">Explore all engineering projects</Link>
      </nav>
    </article>
  );
};

export default BlogDetail;
