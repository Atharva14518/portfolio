import { useState } from "react";
import { projects, type Project } from "../../src/content";
import { ProjectDetail } from "./ProjectDetail";
export function ProjectsWindow() {
  const [detail, set] = useState<Project | null>(null);
  if (!projects.length) return <p>No projects listed yet.</p>;
  return detail ? (
    <>
      <button onClick={() => set(null)}>← Projects</button>
      <ProjectDetail project={detail} />
    </>
  ) : (
    <div className="cards">
      {projects.map((p) => (
        <button key={p.title} onClick={() => set(p)}>
          <strong>{p.title} ↗</strong>
          <p>{p.description}</p>
          <small>{p.tags.join(" / ")}</small>
        </button>
      ))}
    </div>
  );
}
