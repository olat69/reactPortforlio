import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { blogPosts, caseStudies } from "../content";
import NotFound from "./NotFound";
import "../styles/project.css";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = caseStudies.find((item) => item.slug === slug);
  if (!project) return <NotFound />;

  const related = caseStudies.find((item) => item.slug === project.relatedProject);
  const article = blogPosts.find((post) => post.slug === project.articleSlug);
  return (
    <article className="project-page content-wrap">
      <Link to="/#work" className="project-back type-mono">
        <ArrowLeft size={16} aria-hidden="true" /> Selected work
      </Link>

      <header className="project-header">
        <div>
          <p className="type-label">{project.focusArea}</p>
          <h1 className="type-section">{project.headline}</h1>
          <p className="type-subtitle">{project.description}</p>
          <p className="project-byline">
            A case study by <Link to="/#about">Temitope Olaniyan</Link>
          </p>
        </div>
        <div className="project-visual" style={{ background: project.imageBackground }}>
          <img src={project.image} alt={project.imageAlt} />
        </div>
      </header>

      <div className="project-columns">
        <aside>
          <h2 className="type-label">Technology</h2>
          <ul className="project-tools type-mono">
            {project.technologies.map((tool) => <li key={tool}>{tool}</li>)}
          </ul>
          {project.url && (
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="project-visit">
              Visit {project.title} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
        </aside>
        <div>
          {project.sections.map(({ heading, text }) => (
            <section key={heading} className="project-section">
              <h2 className="type-section">{heading}</h2>
              <p className="type-body">{text}</p>
            </section>
          ))}
          <nav className="related-reading" aria-label="Related reading">
            <h2 className="type-label">Related reading</h2>
            {article && <Link to={`/blog/${article.slug}`}>{article.title} <ArrowRight size={18} /></Link>}
            {related && <Link to={`/projects/${related.slug}`}>{related.headline} <ArrowRight size={18} /></Link>}
          </nav>
          <Link to="/#contact" className="project-visit">Get in touch <ArrowRight size={16} /></Link>
        </div>
      </div>
    </article>
  );
}
