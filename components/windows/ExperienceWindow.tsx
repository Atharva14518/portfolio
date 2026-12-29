import { experience } from "../../src/content";
export function ExperienceWindow() {
  return (
    <>
      {experience.map((e) => (
        <article key={e.title}>
          <small>{e.period}</small>
          <h3>{e.title}</h3>
          <p>{e.org}</p>
          <ul>
            {e.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </article>
      ))}
    </>
  );
}
