import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
export function DeskScene({ enter }: { enter: () => void }) {
  const [zoom, setZoom] = useState(false);
  const reduced = useReducedMotion();
  return (
    <main
      className="desk"
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== "mouse") return;
        e.currentTarget.style.setProperty(
          "--pan",
          (e.clientX / window.innerWidth - 0.5) * 9 + "px",
        );
      }}
    >
      <motion.div
        className="room"
        animate={{ scale: zoom ? 4 : 1, opacity: zoom ? 0 : 1 }}
        transition={{ duration: reduced ? 0 : 0.65 }}
        onAnimationComplete={() => {
          if (zoom) enter();
        }}
      >
        <div className="sunlight" />
        <div className="desk-top" />
        <div className="workstation">
          <div className="monitor-base" />
          <button
            aria-label="Enter the desktop"
            className="monitor"
            onClick={() => (reduced ? enter() : setZoom(true))}
          >
            <span className="glass">
              <b>▦</b>Paperdesk<span className="prompt">Click to enter ↗</span>
            </span>
            <small>
              PD–01 <i>●</i>
            </small>
          </button>
          <div className="keyboard" aria-hidden="true">
            {Array.from({ length: 38 }, (_, i) => (
              <i key={i} />
            ))}
          </div>
          <div className="cup" aria-hidden="true">
            ✳
          </div>
          <div className="note" aria-hidden="true">
            ✎
          </div>
        </div>
      </motion.div>
    </main>
  );
}
