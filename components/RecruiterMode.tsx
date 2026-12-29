import { sections, profile } from "../src/content";
import { views } from "./Sections";
export function RecruiterMode({ back }: { back: () => void }) {
  return (
    <main className="recruiter">
      <nav>
        <button onClick={back}>← Desktop</button>
        {sections.map((s) => (
          <a key={s} href={"#" + s}>
            {s}
          </a>
        ))}
      </nav>
      <header>
        <small>PORTFOLIO</small>
        <h1>{profile.name}</h1>
        <p>
          {profile.role} / {profile.location}
        </p>
      </header>
      {sections.map((s) => {
        const View = views[s];
        return (
          <section id={s} key={s}>
            <h2>{s}</h2>
            <View />
          </section>
        );
      })}
    </main>
  );
}
