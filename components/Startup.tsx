"use client";
import { useEffect, useState } from "react";

export function Startup({
  start,
  muted,
  toggle,
}: {
  start: () => void;
  muted: boolean;
  toggle: () => void;
}) {
  const [transcript, setTranscript] = useState("");
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let live = true;
    const instant = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
    const poster = new Image();
    poster.src = "/workstation-wide.webp";
    const report = (p: Promise<unknown>) =>
      p.then(
        () => "ok",
        () => "fallback",
      );
    const reports = [
      report(import("./workstation/view")),
      report(poster.decode()),
      report(document.fonts.ready),
    ];
    let buffer = "";
    async function type(line: string) {
      for (let i = 0; live && i < line.length; i += 4) {
        buffer += line.slice(i, i + 4);
        if (!instant) {
          setTranscript(buffer);
          await wait(22);
        }
      }
      buffer += "\n";
      if (live) setTranscript(buffer);
    }
    async function boot() {
      await type("> power on");
      for (const [i, label] of [
        "3D display driver",
        "Recovery image",
        "Character set",
      ].entries()) {
        const status = await reports[i];
        if (!live) return;
        await type(label.padEnd(24, ".") + " " + status);
      }
      await type("> mount portfolio");
      if (live) setReady(true);
    }
    void boot();
    return () => {
      live = false;
    };
  }, []);
  return (
    <main className="firmware">
      <header>
        <img src="/authatharv-crt.svg" width="38" height="38" alt="" />
        <h1>Atharv Bacchewar</h1>
      </header>
      <pre aria-hidden="true">
        {transcript}
        <span className="beam">▌</span>
      </pre>
      <div role="status" className="sr-only">
        {ready ? "Workstation ready" : "Starting workstation"}
      </div>
      {ready && (
        <div className="firmware-actions">
          <button onClick={start} autoFocus>
            Start session ↵
          </button>
          <button aria-pressed={!muted} onClick={toggle}>
            Sound {muted ? "off" : "on"}
          </button>
        </div>
      )}
    </main>
  );
}
