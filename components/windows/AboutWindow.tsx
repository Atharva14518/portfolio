import { about, profile } from "../../src/content";
export function AboutWindow() {
  return (
    <>
      <h2>{profile.name}</h2>
      <p>
        {profile.role} · {profile.location}
      </p>
      <h3>{profile.tagline}</h3>
      {about.paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
      <div className="tags">
        {about.skills.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
    </>
  );
}
