"use client";
import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { Desktop } from "../../components/Desktop";
import { RecruiterMode } from "../../components/RecruiterMode";

export default function ConsolePage() {
  const [reading, setReading] = useState(false);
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
