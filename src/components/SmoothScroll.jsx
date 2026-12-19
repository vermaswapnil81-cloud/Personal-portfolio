"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll({ children }) {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let scroll;

    function syncMotion() {
      scroll?.destroy();
      scroll = undefined;
      if (reducedMotion.matches) return;

      scroll = new Lenis({
        autoRaf: true,
        smoothWheel: true,
        syncTouch: false,
        anchors: true,
        lerp: 0.1,
        prevent: (node) => node.matches?.("dialog, #donna-panel"),
      });
      syncDialog();
    }

    function syncDialog() {
      if (document.querySelector("dialog[open]")) scroll?.stop();
      else scroll?.start();
    }

    syncMotion();
    const observer = new MutationObserver(syncDialog);
    observer.observe(document.body, { subtree: true, attributeFilter: ["open"] });
    reducedMotion.addEventListener("change", syncMotion);
    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener("change", syncMotion);
      scroll?.destroy();
    };
  }, []);

  return children;
}
