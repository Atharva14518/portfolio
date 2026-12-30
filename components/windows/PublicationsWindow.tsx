import { publications } from "../../src/content";
export function PublicationsWindow() {
  return (
    <>
      {publications.map((p) => (
        <article key={p.title}>
          <small>
            {p.year} / {p.venue}
          </small>
          <h3>
            <a target="_blank" rel="noopener noreferrer" href={p.link}>
              {p.title} ↗
            </a>
          </h3>
          <p>{p.description}</p>
        </article>
      ))}
    </>
  );
}
