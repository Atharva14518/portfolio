import { profile, sections } from "../../src/content";
import { useWindows } from "../WindowManager";

export function PortfolioWindow() {
  const { open } = useWindows();
  return (
    <div className="folio-home">
      <div className="folio-address">
        <img src="/authatharv-crt.svg" alt="" width="24" height="24" />
        authatharv.tech / index
      </div>
      <h1>{profile.name}</h1>
      <nav aria-label="Portfolio sections">
        {sections.map((name) => (
          <button key={name} onClick={() => open(name)}>
            {name} ↗
          </button>
        ))}
      </nav>
    </div>
  );
}
