import type { Project } from "../../src/content";
export function ProjectDetail({ project: p }: { project: Project }) {
  return (
    <article>
      <h3>{p.title}</h3>
      <p>{p.description}</p>
      <div className="tags">
        {p.tags.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
    </article>
  );
}
