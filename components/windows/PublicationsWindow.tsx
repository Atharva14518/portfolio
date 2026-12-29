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
            <a href={p.link}>{p.title} ↗</a>
          </h3>
        </article>
      ))}
    </>
  );
}
