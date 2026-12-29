import { contact } from "../../src/content";
export function ContactWindow() {
  return (
    <>
      <a href={"mailto:" + contact.email}>{contact.email}</a>
      <div className="tags">
        {contact.links.map((l) => (
          <a key={l.label} href={l.url}>
            {l.label} ↗
          </a>
        ))}
        <a href={contact.resumeUrl}>Resume.pdf ↓</a>
      </div>
    </>
  );
}
