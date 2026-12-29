"use client";
import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { DeskScene } from "../components/DeskScene";
import { Desktop } from "../components/Desktop";
import { RecruiterMode } from "../components/RecruiterMode";

export default function Home() {
  const [screen, set] = useState<"desk" | "os" | "recruiter">("desk");
  return (
    <MotionConfig reducedMotion="user">
      {screen === "desk" ? (
        <DeskScene enter={() => set("os")} read={() => set("recruiter")} />
      ) : screen === "recruiter" ? (
        <RecruiterMode back={() => set("os")} />
      ) : (
        <Desktop recruiter={() => set("recruiter")} shutdown={() => set("desk")} />
      )}
    </MotionConfig>
  );
}
