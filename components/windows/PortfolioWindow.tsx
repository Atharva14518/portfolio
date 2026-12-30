import { useState } from "react";
import { profile, sections, type Section } from "../../src/content";
import { sectionViews } from "../SectionsIndex";

export function PortfolioWindow() {
  const [page, setPage] = useState<Section | null>(null);
  const View = page ? sectionViews[page] : null;
  return (
    <div className="explorer">
      <nav className="explorer-tools" aria-label="Showcase navigation">
        <button
          disabled={!page}
          onClick={() => setPage(null)}
          aria-label="Return to portfolio index"
        >
          ⌂ Index
        </button>
        <span className="explorer-location">
          authatharv.tech / {page?.toLowerCase() ?? "home"}
        </span>
      </nav>
      <div className="explorer-page" key={page ?? "home"}>
        {View ? (
          <div className="explorer-section">
            <nav className="section-tabs" aria-label="Sections">
              {sections.map((s) => (
                <button
                  key={s}
                  aria-current={page === s ? "page" : undefined}
                  onClick={() => setPage(s)}
                >
                  {s}
                </button>
              ))}
            </nav>
            <article>
              <h2>{page}</h2>
              <View />
            </article>
          </div>
        ) : (
          <div className="explorer-cover">
            <img src="/authatharv-crt.svg" width="62" height="62" alt="" />
            <h1>{profile.name}</h1>
            <p>
              {profile.role} · {profile.location}
            </p>
            <nav aria-label="Portfolio sections">
              {sections.map((s) => (
                <button key={s} onClick={() => setPage(s)}>
                  {s}
                </button>
              ))}
            </nav>
          </div>
        )}
      </div>
      <footer className="explorer-status">
        <span className="status-led" /> {page ?? "Portfolio index"}
        <span>Local disk</span>
      </footer>
    </div>
  );
}
