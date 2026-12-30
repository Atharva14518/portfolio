"use client";
import { useEffect, useRef, useState } from "react";
import { DeskScene } from "../components/DeskScene";
import { RecruiterMode } from "../components/RecruiterMode";
import { Startup } from "../components/Startup";
import { workstationSound } from "../components/workstation/sound";

export default function Home() {
  const [started, setStarted] = useState(false),
    [read, setRead] = useState(false),
    [muted, setMuted] = useState(false);
  const audio = useRef<ReturnType<typeof workstationSound> | null>(null);
  useEffect(() => {
    const graph = workstationSound();
    audio.current = graph;
    let saved = false;
    try {
      saved = localStorage.getItem("paperdesk-muted") === "true";
    } catch {}
    setMuted(saved);
    graph.mute(saved);
    function click(event: MouseEvent) {
      if (event.target instanceof Element && event.target.closest("button,a"))
        graph.tick();
    }
    function receive(event: MessageEvent) {
      if (
        event.origin !== location.origin ||
        event.source !== document.querySelector("iframe")?.contentWindow
      )
        return;
      if (event.data === "paperdesk:release") graph.tick(false, true);
      if (event.data === "paperdesk:click" || event.data === "paperdesk:key")
        graph.tick(event.data === "paperdesk:key");
    }
    document.addEventListener("click", click, true);
    window.addEventListener("message", receive);
    document.addEventListener("visibilitychange", graph.gain);
    return () => {
      document.removeEventListener("click", click, true);
      window.removeEventListener("message", receive);
      document.removeEventListener("visibilitychange", graph.gain);
      graph.close();
      audio.current = null;
    };
  }, []);
  function toggle() {
    const value = !muted;
    setMuted(value);
    audio.current?.mute(value);
    try {
      localStorage.setItem("paperdesk-muted", String(value));
    } catch {}
  }
  if (!started)
    return (
      <Startup
        muted={muted}
        toggle={toggle}
        start={() => {
          audio.current?.start();
          audio.current?.tick();
          setStarted(true);
        }}
      />
    );
  return (
    <>
      <div hidden={read}>
        <DeskScene read={() => setRead(true)} />
      </div>
      {read && <RecruiterMode back={() => setRead(false)} />}
      <button className="sound-toggle" onClick={toggle} aria-pressed={!muted}>
        Sound {muted ? "off" : "on"}
      </button>
    </>
  );
}
