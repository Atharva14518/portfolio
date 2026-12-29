import { motion, useDragControls } from "framer-motion";
import { useRef, useState } from "react";
import { useWindows, type WindowName } from "./WindowManager";
import { views } from "./Sections";
export function Window({
  name,
  order,
  hidden,
  bounds,
}: {
  name: WindowName;
  order: number;
  hidden: boolean;
  bounds: React.RefObject<HTMLDivElement | null>;
}) {
  const { open, close, minimize, focused } = useWindows(),
    controls = useDragControls(),
    initial = useRef(order);
  const [maximized, setMaximized] = useState(false);
  const View = views[name];
  return (
    <motion.section
      aria-label={name}
      inert={hidden}
      data-app={name}
      data-maximized={maximized}
      className={"window " + (focused === name ? "focused" : "")}
      drag
      dragListener={false}
      dragControls={controls}
      dragConstraints={bounds}
      dragElastic={0}
      dragMomentum={false}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: hidden ? 0 : 1, scale: hidden ? 0.92 : 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      style={{
        zIndex: order + 1,
        pointerEvents: hidden ? "none" : "auto",
        marginLeft: (initial.current % 4) * 15,
        marginTop: (initial.current % 4) * 12,
      }}
      onFocusCapture={() => {
        if (focused !== name) open(name);
      }}
      onPointerDownCapture={() => {
        if (focused !== name) open(name);
      }}
    >
      <header
        onPointerDown={(e) => {
          if (
            !maximized &&
            e.target === e.currentTarget &&
            window.innerWidth >= 768
          )
            controls.start(e);
        }}
      >
        <img
          className="window-icon"
          src="/authatharv-crt.svg"
          alt=""
          width="17"
          height="17"
        />
        {name === "Portfolio" ? "authatharv — Portfolio Explorer" : name}
        <span />
        <button aria-label={"Minimize " + name} onClick={() => minimize(name)}>
          −
        </button>
        <button
          aria-label={(maximized ? "Restore " : "Maximize ") + name}
          onClick={() => setMaximized(!maximized)}
        >
          {maximized ? "❐" : "□"}
        </button>
        <button aria-label={"Close " + name} onClick={() => close(name)}>
          ×
        </button>
      </header>
      <div className="window-body">
        <View />
      </div>
    </motion.section>
  );
}
