import { contact } from "../../src/content";
export function ContactWindow() {
  return (
    <>
      <a href={"mailto:" + contact.email}>{contact.email}</a>
      <div className="tags">
        {contact.links.map((l) => (
          <a
            key={l.label}
            href={l.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {l.label} ↗
          </a>
        ))}
        <a href={contact.resumeUrl} download="Atharv-Bacchewar-Resume.pdf">
          Resume.pdf ↓
        </a>
      </div>
    </>
  );
}
