import type { Project } from "../../src/content";
export function ProjectDetail({ project: p }: { project: Project }) {
  return (
    <article>
      <div className="preview" aria-label="Project image placeholder">
        ▧
      </div>
      <h3>{p.title}</h3>
      <p>{p.description}</p>
      <div className="tags">
        {p.tags.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
      <p>
        <a href={p.liveUrl}>Live ↗</a> · <a href={p.githubUrl}>GitHub ↗</a>
      </p>
    </article>
  );
}
