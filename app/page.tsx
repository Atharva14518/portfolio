"use client";
import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { BootScreen } from "../components/BootScreen";
import { DeskScene } from "../components/DeskScene";
import { Desktop } from "../components/Desktop";
import { RecruiterMode } from "../components/RecruiterMode";
export default function Home() {
  const [screen, set] = useState<"boot" | "desk" | "os" | "recruiter">("boot");
  return (
    <MotionConfig reducedMotion="user">
      {screen === "boot" ? (
        <BootScreen start={() => set("desk")} />
      ) : screen === "desk" ? (
        <DeskScene enter={() => set("os")} />
      ) : screen === "recruiter" ? (
        <RecruiterMode back={() => set("os")} />
      ) : (
        <Desktop
          recruiter={() => set("recruiter")}
          shutdown={() => set("boot")}
        />
      )}
    </MotionConfig>
  );
}
