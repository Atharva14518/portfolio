"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { mountWorkstation, Shot } from "./workstation/view";

export function DeskScene({ read }: { read: () => void }) {
  const host = useRef<HTMLDivElement>(null);
  const controller = useRef<ReturnType<typeof mountWorkstation> | null>(null);
  const frame = useRef<HTMLIFrameElement | null>(null);
  const [shot, setShot] = useState<Shot>("wide"),
    [busy, setBusy] = useState(false);
  const [fallback, setFallback] = useState(false),
    [ready, setReady] = useState(false);
  const move = useCallback((next: Shot) => {
    setShot(next);
    if (controller.current) {
      setBusy(true);
      controller.current.move(next);
    }
  }, []);
  useEffect(() => {
    let active = true;
    const element = document.createElement("iframe");
    element.src = "/console/";
    element.title = "Portfolio desktop";
    element.tabIndex = -1;
    frame.current = element;
    function fail() {
      if (!active) return;
      controller.current?.destroy();
      controller.current = null;
      setFallback(true);
      setReady(true);
      setBusy(false);
    }
    import("./workstation/view")
      .then(({ mountWorkstation }) => {
        if (!active || !host.current) return;
        controller.current = mountWorkstation(
          host.current,
          element,
          () => setBusy(false),
          fail,
          () => move("screen"),
          () => move("desk"),
        );
        setReady(true);
      })
      .catch(fail);
    return () => {
      active = false;
      controller.current?.destroy();
      controller.current = null;
      element.remove();
    };
  }, [move]);
  useEffect(() => {
    if (fallback && host.current && frame.current)
      host.current.append(frame.current);
    if (frame.current) {
      frame.current.tabIndex = shot === "screen" && !busy ? 0 : -1;
      frame.current.inert = shot !== "screen" || busy;
    }
  }, [fallback, shot, busy, ready]);
  useEffect(() => {
    function receive(event: MessageEvent) {
      if (
        event.origin !== location.origin ||
        event.source !== frame.current?.contentWindow
      )
        return;
      if (event.data === "paperdesk:shutdown") {
        move("wide");
        if (frame.current) frame.current.src = "/console/";
      }
    }
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, [move]);
  return (
    <main
      className="atelier"
      data-shot={shot}
      data-ready={ready}
      data-flat={fallback}
      data-engaged={shot === "screen" && !busy}
    >
      <div className="world-viewport" ref={host} />
      {shot !== "screen" && (
        <button
          className={shot === "wide" ? "approach-control" : "monitor-control"}
          disabled={!ready || busy}
          onClick={() => move(shot === "wide" ? "desk" : "screen")}
        >
          <span>
            {!ready
              ? "Preparing workstation…"
              : shot === "wide"
                ? "Approach workstation"
                : "Use the computer"}{" "}
            <i aria-hidden="true">↗</i>
          </span>
        </button>
      )}
      {shot !== "wide" && (
        <button
          className="step-out"
          disabled={busy}
          onClick={() => move(shot === "screen" ? "desk" : "wide")}
        >
          ← {shot === "screen" ? "Back to desk" : "Wide view"}
        </button>
      )}
      {shot !== "screen" && !fallback && (
        <small className="orbit-guide">
          Drag to orbit · Scroll or pinch to zoom
        </small>
      )}
      {shot !== "screen" && (
        <button className="text-entry" onClick={read}>
          Text portfolio
        </button>
      )}
    </main>
  );
}
