"use client";

import { useState, useSyncExternalStore } from "react";
import Confetti from "react-confetti";

function subscribe(onChange: () => void) {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}

const getWidth = () => document.documentElement.clientWidth;
const getHeight = () => window.innerHeight;
const getServerSize = () => 0;

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function ConfettiRain() {
  const [done, setDone] = useState(false);

  // Unmounting the canvas also drops the resize listeners
  return done ? null : <ConfettiCanvas onComplete={() => setDone(true)} />;
}

function ConfettiCanvas({ onComplete }: Readonly<{ onComplete: () => void }>) {
  const width = useSyncExternalStore(subscribe, getWidth, getServerSize);
  const height = useSyncExternalStore(subscribe, getHeight, getServerSize);

  // width is 0 on the server, so window is only read in the browser
  if (width === 0 || prefersReducedMotion()) return null;

  return (
    <Confetti
      aria-hidden="true"
      width={width}
      height={height}
      numberOfPieces={400}
      tweenDuration={1500}
      recycle={false}
      onConfettiComplete={onComplete}
      style={{ position: "fixed" }}
    />
  );
}
