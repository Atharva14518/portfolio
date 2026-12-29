import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { profile } from "../src/content";

export function DeskScene({ enter, read }: { enter: () => void; read: () => void }) {
  const [zoom, setZoom] = useState(false);
  const reduced = useReducedMotion();
  return (
    <main className="studio" onPointerMove={event => {
      if (reduced || zoom || event.pointerType !== "mouse") return;
      event.currentTarget.style.setProperty("--dx", (event.clientX / window.innerWidth - .5) * 14 + "px");
      event.currentTarget.style.setProperty("--dy", (event.clientY / window.innerHeight - .5) * 8 + "px");
    }}>
      <motion.div className="camera" animate={{scale: zoom ? 4.8 : 1}} transition={{duration: reduced ? 0 : 1.05, ease:[.55,.04,.3,1]}} onAnimationComplete={()=>{if(zoom) enter()}}>
        <div className="plate">
          <img src="/workstation.webp" width="1536" height="1024" alt="A beige CRT and mechanical keyboard on a walnut desk at dusk" fetchPriority="high" />
          <button className="crt-login" aria-label="Enter the desktop" onClick={()=>reduced ? enter() : setZoom(true)}>
            <span className="phosphor"><span className="crt-label">PERSONAL WORKSTATION</span><strong>{profile.name}.exe</strong><span className="crt-enter">{zoom ? "Starting session…" : "› Start session"}<i aria-hidden="true"/></span></span>
          </button>
        </div>
      </motion.div>
      <button className="reader-link" onClick={read}>Open text portfolio ↗</button>
    </main>
  );
}
