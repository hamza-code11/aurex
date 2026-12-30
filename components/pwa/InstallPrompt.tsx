"use client";

import { useEffect, useState } from "react";
import styles from "./InstallPrompt.module.css";

type InstallEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

declare global {
  interface Window { __installEvent?: InstallEvent | null }
}

const KEY = "aurex-install-dismissed";
const WEEK = 7 * 24 * 60 * 60 * 1000;

export default function InstallPrompt() {
  const [mode, setMode] = useState<"hidden" | "button" | "ios">("hidden");

  useEffect(() => {
    const installed =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;
    if (installed) return;

    try {
      if (Date.now() - Number(localStorage.getItem(KEY)) < WEEK) return;
    } catch {}

    const ios =
      /iphone|ipad|ipod/i.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

    const ready = () => window.__installEvent && setMode("button");
    const done = () => setMode("hidden");

    if (ios) setMode("ios");
    else ready();

    window.addEventListener("install-ready", ready);
    window.addEventListener("appinstalled", done);
    return () => {
      window.removeEventListener("install-ready", ready);
      window.removeEventListener("appinstalled", done);
    };
  }, []);

  if (mode === "hidden") return null;

  const dismiss = () => {
    try { localStorage.setItem(KEY, String(Date.now())); } catch {}
    setMode("hidden");
  };

  const install = async () => {
    const event = window.__installEvent;
    if (!event) return;
    await event.prompt();
    const { outcome } = await event.userChoice;
    window.__installEvent = null;
    if (outcome === "accepted") setMode("hidden");
    else dismiss();
  };

  return (
    <aside className={styles.bar} aria-label="Install app">
      <p className={styles.text}>
        <strong>Install AUREX</strong>
        <span>
          {mode === "ios"
            ? "Tap Share, then “Add to Home Screen”."
            : "Book and browse from your home screen."}
        </span>
      </p>
      {mode === "button" && (
        <button type="button" className={styles.install} onClick={install}>
          Install
        </button>
      )}
      <button type="button" className={styles.close} onClick={dismiss} aria-label="Close">
        ✕
      </button>
    </aside>
  );
}
