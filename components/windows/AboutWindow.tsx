import { about, contact, profile } from "../../src/content";
export function AboutWindow() {
  const [portrait, event] = about.photos;
  return (
    <div className="bio-page">
      <div className="bio-intro">
        <figure>
          <img
            src={portrait.src}
            alt={portrait.alt}
            width="1000"
            height="750"
          />
        </figure>
        <div>
          <small>{profile.location}</small>
          <h2>{profile.name}</h2>
          <p>{about.paragraphs[0]}</p>
        </div>
      </div>
      <p>{about.paragraphs[1]}</p>
      <figure className="event-photo">
        <img src={event.src} alt={event.alt} width="1206" height="654" />
        <figcaption>{event.caption}</figcaption>
      </figure>
      <p>{about.paragraphs[2]}</p>
      <p>{profile.tagline}</p>
      <a href={contact.resumeUrl} download="Atharv-Bacchewar-Resume.pdf">
        Download my résumé ↓
      </a>
      <div className="tags">
        {about.skills.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
    </div>
  );
}
