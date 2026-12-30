import { createContext, useContext, useState } from "react";
import { contact, type AppName } from "../src/content";
export type WindowName = Exclude<AppName, "Resume.pdf" | "GitHub">;
type Entry = { name: WindowName; minimized: boolean };
function useManager() {
  const [windows, set] = useState<Entry[]>([
    { name: "Showcase", minimized: false },
  ]);
  function close(name: WindowName) {
    set((prev) => prev.filter((w) => w.name !== name));
  }
  function minimize(name: WindowName) {
    set((prev) =>
      prev.map((w) => (w.name === name ? { ...w, minimized: true } : w)),
    );
  }
  function open(name: AppName) {
    if (name === "Resume.pdf") {
      const link = document.createElement("a");
      link.href = contact.resumeUrl;
      link.download = "Atharv-Bacchewar-Resume.pdf";
      document.body.append(link);
      link.click();
      link.remove();
      return;
    }
    if (name === "GitHub") {
      window.open(contact.links[0].url, "_blank", "noopener,noreferrer");
      return;
    }
    set((prev) => [
      ...prev.filter((w) => w.name !== name),
      { name, minimized: false },
    ]);
  }
  return {
    windows,
    focused: windows.filter((w) => !w.minimized).at(-1)?.name,
    open,
    close,
    minimize,
  };
}
const Context = createContext<ReturnType<typeof useManager> | null>(null);
export function WindowManager({ children }: { children: React.ReactNode }) {
  return <Context.Provider value={useManager()}>{children}</Context.Provider>;
}
export function useWindows() {
  const manager = useContext(Context);
  if (!manager) throw Error("Missing window manager");
  return manager;
}
