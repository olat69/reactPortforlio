import { Link } from "react-router-dom";
import { Calendar, Clock } from "lucide-react";
import { blogPosts } from "../content";

const Blog = () => {
  return (
    <section
      style={{
        paddingTop: "calc(80px + 3rem)",
        paddingBottom: "5rem",
        paddingInline: "5vw",
      }}
    >
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <header className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold">AI and software engineering blog</h1>
          <p className="text-[var(--color-text-muted)] mt-2">
            Insights from <Link to="/#about" className="underline">Temitope Olaniyan</Link> on
            building AI products, choosing backend tools and designing web and mobile apps.
            Explore the <Link to="/#work" className="underline">engineering projects</Link>.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          {blogPosts.map((post, index) => (
            <article key={post.id} className="card overflow-hidden">
              {post.hero && (
                <div className="h-40 bg-gray-100 overflow-hidden">
                  <img
                    src={post.hero}
                    loading={index < 2 ? "eager" : "lazy"}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="p-4">
                <div className="flex items-center justify-between text-sm text-[var(--color-text-muted)] mb-2">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-4 h-4" />
                    <time dateTime={post.date}>
                      {new Date(post.date).toLocaleDateString("en-US", {
                        timeZone: "UTC",
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </time>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <h2 className="text-lg font-semibold mb-2">
                  <Link
                    to={`/blog/${post.slug}`}
                    className="hover:text-[var(--color-accent)]"
                  >
                    {post.title}
                  </Link>
                </h2>

                <p className="text-sm text-[var(--color-text-muted)] mb-3 line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex gap-2 flex-wrap">
                    {post.tags.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2 py-1 border rounded text-[var(--color-text-muted)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="text-[var(--color-accent)] font-medium w-max sm:ml-4"
                  >
                    Read<span className="sr-only"> {post.title}</span> →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
