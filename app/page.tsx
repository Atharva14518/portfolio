"use client";
import { useState } from "react";
import { DeskScene } from "../components/DeskScene";
import { RecruiterMode } from "../components/RecruiterMode";

export default function Home() {
  const [read, setRead] = useState(false);
  return read ? (
    <RecruiterMode back={() => location.assign("/console/")} />
  ) : (
    <DeskScene read={() => setRead(true)} />
  );
}
