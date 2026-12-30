"use client";
import { useState, useEffect } from "react";
import Home from "../page";
import { MotionConfig } from "framer-motion";
import { Desktop } from "../../components/Desktop";
import { RecruiterMode } from "../../components/RecruiterMode";

export default function ConsolePage() {
  const [reading, setReading] = useState(false);
  const [embedded, setEmbedded] = useState<boolean | null>(null);
  useEffect(() => {
    const inside = window.parent !== window;
    setEmbedded(inside);
    if (!inside) return;
    function click(event: MouseEvent) {
      if (event.detail === 0)
        window.parent.postMessage("paperdesk:click", location.origin);
    }
    function press(event: PointerEvent) {
      if (event.isPrimary && event.button === 0)
        window.parent.postMessage(event.type === "pointerup" ? "paperdesk:release" : "paperdesk:click", location.origin);
    }
    function key(event: KeyboardEvent) {
      if (!event.repeat && event.target instanceof HTMLInputElement)
        window.parent.postMessage("paperdesk:key", location.origin);
    }
    document.addEventListener("pointerup", press, true);
    document.addEventListener("pointerdown", press, true);
    document.addEventListener("click", click, true);
    document.addEventListener("keydown", key, true);
    return () => {
      document.removeEventListener("pointerup", press, true);
      document.removeEventListener("pointerdown", press, true);
      document.removeEventListener("click", click, true);
      document.removeEventListener("keydown", key, true);
    };
  }, []);
  if (embedded === null)
    return (
      <main className="startup">
        <section className="post-log">Atharv Bacchewar firmware</section>
      </main>
    );
  if (!embedded) return <Home />;
  return (
    <MotionConfig reducedMotion="user">
      {reading ? (
        <RecruiterMode back={() => setReading(false)} />
      ) : (
        <Desktop
          recruiter={() => setReading(true)}
          shutdown={() => {
            if (window.parent === window) location.assign("/");
            else
              window.parent.postMessage("paperdesk:shutdown", location.origin);
          }}
        />
      )}
    </MotionConfig>
  );
}
