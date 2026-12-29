import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { apps, profile, stickers } from "../src/content";
import { WindowManager, useWindows } from "./WindowManager";
import { Window } from "./Window";
import { StartMenu } from "./StartMenu";
import { Taskbar } from "./Taskbar";
type Actions = { recruiter: () => void; shutdown: () => void };
const glyphs = ["☻", "▤", "▰", "▥", "✉", "▧", "⑂", ">_"];
function Workspace({ recruiter, shutdown }: Actions) {
  const { windows, focused, open, close } = useWindows(),
    [menu, setMenu] = useState(false),
    [banner, setBanner] = useState(true);
  const bounds = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        if (menu) setMenu(false);
        else if (focused) close(focused);
      }
    }
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [menu, focused, close]);
  return (
    <main className="desktop">
      <div
        className="desktop-area"
        ref={bounds}
        onPointerDown={() => menu && setMenu(false)}
      >
        <div className="watermark" aria-hidden="true">
          {profile.name}
        </div>
        <div className="stickers">
          {stickers.map((s) => (
            <b key={s}>{s}</b>
          ))}
        </div>
        <div className="icon-grid">
          {apps.map((app, i) => (
            <button
              key={app}
              onDoubleClick={() => {
                if (!matchMedia("(pointer: coarse), (max-width:767px)").matches)
                  open(app);
              }}
              onClick={(e) => {
                if (
                  e.detail === 0 ||
                  matchMedia("(pointer: coarse), (max-width:767px)").matches
                )
                  open(app);
              }}
            >
              <strong>{glyphs[i]}</strong>
              {app}
            </button>
          ))}
        </div>
        {banner && (
          <aside className="mobile-banner">
            <button onClick={recruiter}>Read in recruiter mode ↗</button>
            <button
              aria-label="Dismiss suggestion"
              onClick={() => setBanner(false)}
            >
              ×
            </button>
          </aside>
        )}
        <AnimatePresence>
          {windows.map((w, i) => (
            <Window
              key={w.name}
              name={w.name}
              order={i}
              hidden={w.minimized}
              bounds={bounds}
            />
          ))}
        </AnimatePresence>
      </div>
      {menu && (
        <StartMenu
          dismiss={() => setMenu(false)}
          recruiter={recruiter}
          shutdown={shutdown}
        />
      )}
      <Taskbar menu={menu} toggle={() => setMenu(!menu)} />
    </main>
  );
}
export function Desktop(props: Actions) {
  return (
    <WindowManager>
      <Workspace {...props} />
    </WindowManager>
  );
}
