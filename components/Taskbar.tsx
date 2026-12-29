import { useEffect, useState } from "react";
import { useWindows } from "./WindowManager";
export function Taskbar({
  menu,
  toggle,
}: {
  menu: boolean;
  toggle: () => void;
}) {
  const { windows, focused, open } = useWindows(),
    [now, set] = useState<Date | null>(null);
  useEffect(() => {
    set(new Date());
    const id = setInterval(() => set(new Date()), 15000);
    return () => clearInterval(id);
  }, []);
  return (
    <footer className="taskbar">
      <button className="start" aria-expanded={menu} onClick={toggle}>
        ▦ Start
      </button>
      <div className="tasks">
        {windows.map((w) => (
          <button
            aria-pressed={focused === w.name}
            key={w.name}
            onClick={() => open(w.name)}
          >
            {w.name}
          </button>
        ))}
      </div>
      <time>
        {now?.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        })}
        <small>
          {now?.toLocaleDateString([], { month: "short", day: "numeric" })}
        </small>
      </time>
    </footer>
  );
}
