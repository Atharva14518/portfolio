import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { shortcuts, profile } from "../src/content";
import { WindowManager, useWindows } from "./WindowManager";
import { Window } from "./Window";
import { StartMenu } from "./StartMenu";
import { Taskbar } from "./Taskbar";
type Actions = { recruiter: () => void; shutdown: () => void };
const iconPaths = [
  "M2 4h28v21H2z M2 9h28 M10 29h12 M16 25v4",
  "M4 21l13-13 5 5L9 26z M21 10l5-6 M23 22h5v5h-5z",
  "M3 5h26v22H3z M16 5v22 M3 11h6v10H3 M29 11h-6v10h6",
  "M7 3h12l7 7v19H7z M19 3v8h7 M11 16h11 M11 21h8",
  "M8 6v18 M8 18c12 0 15-2 15-9 M5 4h6v5H5z M20 4h6v5h-6z M5 23h6v5H5z",
  "M2 5h28v22H2z M6 11l5 5-5 5 M15 21h7",
];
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
        <div className="icon-grid">
          {shortcuts.map((app, i) => (
            <button
              aria-label={app}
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
              <svg
                className="file-symbol"
                data-icon={app}
                viewBox="0 0 32 32"
                aria-hidden="true"
              >
                <path
                  d={iconPaths[i] ?? "M2 5h28v21H2z M2 10h28 M8 15h14 M8 20h10"}
                />
              </svg>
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
