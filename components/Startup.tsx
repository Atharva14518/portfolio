"use client";
import { useEffect, useState } from "react";
const checks = ["Desk renderer", "Wide-view fallback", "Typefaces"];
export function Startup({
  start,
  muted,
  toggle,
}: {
  start: () => void;
  muted: boolean;
  toggle: () => void;
}) {
  const [lines, setLines] = useState<Record<string, string>>({}),
    [prompt, setPrompt] = useState(false);
  useEffect(() => {
    let active = true;
    const poster = new Image();
    poster.src = "/workstation-wide.webp";
    const tasks = [
      import("./workstation/view"),
      poster.decode(),
      document.fonts.ready,
    ];
    const delay = (ms: number) =>
      new Promise<void>((resolve) => setTimeout(resolve, ms));
    const instant = matchMedia("(prefers-reduced-motion: reduce)").matches;
    void Promise.all(
      tasks.map(async (task, i) => {
        let result = "READY";
        try {
          await task;
        } catch {
          result = "FALLBACK";
        }
        if (!instant) await delay(220 * (i + 1));
        if (active) setLines((old) => ({ ...old, [checks[i]]: result }));
      }),
    ).then(async () => {
      if (!instant) await delay(850);
      if (active) setPrompt(true);
    });
    return () => {
      active = false;
    };
  }, []);
  return (
    <main className="startup">
      {prompt ? (
        <section className="power-panel">
          <div className="power-label">PAPERDESK / CONSOLE</div>
          <h1>Portfolio workstation</h1>
          <div className="power-actions">
            <button autoFocus onClick={start}>
              Start session ↵
            </button>
            <button aria-pressed={!muted} onClick={toggle}>
              Sound {muted ? "off" : "on"}
            </button>
          </div>
        </section>
      ) : (
        <section className="post-log" role="status">
          <div className="power-label">PAPERDESK / FIRMWARE</div>
          <h1>Power-on diagnostics</h1>
          <dl>
            {checks.map((label) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{lines[label] ?? "…"}</dd>
              </div>
            ))}
          </dl>
          <p>
            {Object.keys(lines).length} / {checks.length} checks complete
          </p>
        </section>
      )}
    </main>
  );
}
